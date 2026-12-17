import { useState } from 'react';
import {
  Compass,
  Plus,
  CheckCircle2,
  Edit3,
  Trash2,
  RotateCcw,
  BookOpen,
  Layers,
  ArrowRight,
  X,
  FileUp,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Save
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { generateUniqueId, parseBulkSyllabusText } from '../data/syllabi';

const ACCENT_STYLES = {
  violet: {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    ring: 'border-violet-500/50 shadow-[0_0_25px_rgba(139,92,246,0.12)]',
    bar: 'from-violet-600 to-indigo-500',
    iconBg: 'bg-violet-500/15 text-violet-400 border-violet-500/25'
  },
  cyan: {
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    ring: 'border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.12)]',
    bar: 'from-cyan-500 to-blue-500',
    iconBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25'
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    ring: 'border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.12)]',
    bar: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25'
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    ring: 'border-amber-500/50 shadow-[0_0_25px_rgba(245,158,11,0.12)]',
    bar: 'from-amber-500 to-orange-500',
    iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25'
  }
};

const deepCloneSyllabus = (syllabus) =>
  (syllabus || []).map((subj) => ({
    ...subj,
    chapters: (subj.chapters || []).map((chap) => ({
      ...chap,
      topics: (chap.topics || []).map((top) => ({ ...top }))
    }))
  }));

const BranchView = ({ setCurrentView }) => {
  const {
    branches,
    activeBranchId,
    selectBranch,
    createCustomBranch,
    updateBranchDetails,
    deleteCustomBranch,
    setBranchSyllabus,
    resetBuiltInBranch,
    getBranchStats
  } = useSyllabus();

  // Create Goal Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalCode, setGoalCode] = useState('');
  const [goalShortName, setGoalShortName] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalAccent, setGoalAccent] = useState('emerald');
  const [templateSource, setTemplateSource] = useState('blank'); // 'blank' | 'bulk' | branchId
  const [bulkCreateText, setBulkCreateText] = useState('');
  const [createError, setCreateError] = useState('');

  // Syllabus Editor Modal state
  const [editingBranch, setEditingBranch] = useState(null);
  const [draftSyllabus, setDraftSyllabus] = useState([]);
  const [editorMode, setEditorMode] = useState('visual'); // 'visual' | 'bulk'
  const [bulkEditorText, setBulkEditorText] = useState('');
  const [bulkMergeMode, setBulkMergeMode] = useState('append'); // 'append' | 'replace'
  const [expandedDraftSubj, setExpandedDraftSubj] = useState({});
  const [newSubjectName, setNewSubjectName] = useState('');
  const [chapterInputs, setChapterInputs] = useState({});
  const [topicInputs, setTopicInputs] = useState({});

  const openCreateModal = () => {
    setGoalName('');
    setGoalCode('');
    setGoalShortName('');
    setGoalDesc('');
    setGoalAccent('emerald');
    setTemplateSource('blank');
    setBulkCreateText('');
    setCreateError('');
    setCreateModalOpen(true);
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!goalName.trim()) {
      setCreateError('Please enter a branch or goal name.');
      return;
    }

    const code = (goalCode.trim() || goalName.trim().slice(0, 4)).toUpperCase();
    let initialSyllabus = [];

    if (templateSource === 'bulk') {
      initialSyllabus = parseBulkSyllabusText(bulkCreateText, code.toLowerCase());
    } else if (templateSource !== 'blank') {
      const sourceBranch = branches.find((b) => b.id === templateSource);
      if (sourceBranch) {
        // Clone with fresh unique IDs so custom goal progress stays independent
        initialSyllabus = (sourceBranch.syllabus || []).map((subj) => ({
          id: generateUniqueId(`${code}-subj-${subj.name}`),
          name: subj.name,
          chapters: (subj.chapters || []).map((chap) => ({
            id: generateUniqueId(`${code}-chap-${chap.name}`),
            name: chap.name,
            topics: (chap.topics || []).map((top) => ({
              id: generateUniqueId(`${code}-top-${top.name}`),
              name: top.name,
              status: 'Not Started',
              pyqSolved: false,
              notes: ''
            }))
          }))
        }));
      }
    }

    const created = createCustomBranch({
      name: goalName.trim(),
      code,
      shortName: goalShortName.trim() || code,
      description: goalDesc.trim() || `Custom syllabus & preparation tracker for ${goalName.trim()}.`,
      accent: goalAccent,
      syllabus: initialSyllabus
    });

    setCreateModalOpen(false);
    // Open syllabus editor immediately if created blank so the user can add subjects/topics
    if (templateSource === 'blank') {
      openSyllabusEditor(created);
    }
  };

  const openSyllabusEditor = (branch) => {
    const cloned = deepCloneSyllabus(branch.syllabus);
    setEditingBranch(branch);
    setDraftSyllabus(cloned);
    setEditorMode('visual');
    setBulkEditorText('');
    setNewSubjectName('');
    setChapterInputs({});
    setTopicInputs({});
    const initialExpanded = {};
    if (cloned[0]) initialExpanded[cloned[0].id] = true;
    setExpandedDraftSubj(initialExpanded);
  };

  const handleAddSubject = () => {
    const name = newSubjectName.trim();
    if (!name || !editingBranch) return;
    const newSubj = {
      id: generateUniqueId(`${editingBranch.id}-subj-${name}`),
      name,
      chapters: []
    };
    setDraftSyllabus((prev) => [...prev, newSubj]);
    setExpandedDraftSubj((prev) => ({ ...prev, [newSubj.id]: true }));
    setNewSubjectName('');
  };

  const handleDeleteSubject = (subjectId) => {
    setDraftSyllabus((prev) => prev.filter((s) => s.id !== subjectId));
  };

  const handleAddChapter = (subjectId) => {
    const name = (chapterInputs[subjectId] || '').trim();
    if (!name || !editingBranch) return;
    const newChap = {
      id: generateUniqueId(`${editingBranch.id}-chap-${name}`),
      name,
      topics: []
    };
    setDraftSyllabus((prev) =>
      prev.map((s) => (s.id === subjectId ? { ...s, chapters: [...s.chapters, newChap] } : s))
    );
    setChapterInputs((prev) => ({ ...prev, [subjectId]: '' }));
  };

  const handleDeleteChapter = (subjectId, chapterId) => {
    setDraftSyllabus((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, chapters: s.chapters.filter((c) => c.id !== chapterId) } : s
      )
    );
  };

  const handleAddTopics = (subjectId, chapterId) => {
    const raw = (topicInputs[chapterId] || '').trim();
    if (!raw || !editingBranch) return;
    const names = raw
      .split(/[,\n]/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (names.length === 0) return;

    const newTopics = names.map((tName) => ({
      id: generateUniqueId(`${editingBranch.id}-top-${tName}`),
      name: tName,
      status: 'Not Started',
      pyqSolved: false,
      notes: ''
    }));

    setDraftSyllabus((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId ? { ...c, topics: [...c.topics, ...newTopics] } : c
              )
            }
          : s
      )
    );
    setTopicInputs((prev) => ({ ...prev, [chapterId]: '' }));
  };

  const handleDeleteTopic = (subjectId, chapterId, topicId) => {
    setDraftSyllabus((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId ? { ...c, topics: c.topics.filter((t) => t.id !== topicId) } : c
              )
            }
          : s
      )
    );
  };

  const handleApplyBulkToDraft = () => {
    if (!bulkEditorText.trim() || !editingBranch) return;
    const parsed = parseBulkSyllabusText(bulkEditorText, editingBranch.id);
    if (parsed.length === 0) return;

    if (bulkMergeMode === 'replace') {
      setDraftSyllabus(parsed);
    } else {
      setDraftSyllabus((prev) => [...prev, ...parsed]);
    }
    setBulkEditorText('');
    setEditorMode('visual');
  };

  const handleSaveSyllabusDraft = () => {
    if (!editingBranch) return;
    setBranchSyllabus(editingBranch.id, draftSyllabus);
    if (editingBranch.isCustom) {
      updateBranchDetails(editingBranch.id, {
        name: editingBranch.name,
        shortName: editingBranch.shortName,
        code: editingBranch.code
      });
    }
    setEditingBranch(null);
  };

  const handleSelectAndOpen = (branchId, targetView) => {
    selectBranch(branchId);
    if (targetView) {
      setCurrentView(targetView);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-[11px] font-semibold text-violet-300 mb-2">
            <Compass className="h-3.5 w-3.5" />
            <span>Multi-Branch & Custom Goal Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Choose Your Branch or Goal</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Switch between official GATE branches (CSE, DA) or build and track your own custom syllabus.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Create Branch / Goal</span>
        </button>
      </div>

      {/* Branch / Goal Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {branches.map((branch) => {
          const isActive = branch.id === activeBranchId;
          const bStats = getBranchStats(branch);
          const style = ACCENT_STYLES[branch.accent] || ACCENT_STYLES.violet;

          return (
            <div
              key={branch.id}
              className={`relative rounded-2xl border bg-zinc-950 p-6 transition-all duration-200 flex flex-col justify-between ${
                isActive ? style.ring : 'border-zinc-850 hover:border-zinc-700'
              }`}
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border font-black text-sm tracking-wider ${style.iconBg}`}>
                      {branch.code}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${style.badge}`}>
                          {branch.shortName}
                        </span>
                        {branch.isCustom ? (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400">
                            Custom Goal
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400">
                            Official Syllabus
                          </span>
                        )}
                        {branch.isCustomized && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300">
                            Edited
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-white mt-1.5 leading-snug">{branch.name}</h2>
                    </div>
                  </div>

                  {isActive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-bold text-emerald-400 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Active
                    </span>
                  )}
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-5">{branch.description}</p>

                {/* Metrics & Progress */}
                <div className="rounded-xl border border-zinc-900 bg-zinc-900/30 p-4 mb-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4 text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-zinc-500" />
                        <strong className="text-zinc-200">{branch.syllabus?.length || 0}</strong> Subjects
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-zinc-500" />
                        <strong className="text-zinc-200">{bStats.totalTopics}</strong> Topics
                      </span>
                    </div>
                    <span className="font-mono font-bold text-zinc-200">{bStats.overallProgress}%</span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${style.bar} transition-all duration-500`}
                      style={{ width: `${bStats.overallProgress}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[11px] text-zinc-500">
                    <span>{bStats.completedTopics} completed</span>
                    <span>{bStats.totalPyqSolved} PYQs solved</span>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-900">
                <div className="flex flex-wrap items-center gap-2">
                  {isActive ? (
                    <button
                      onClick={() => setCurrentView('syllabus')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      <span>Open Syllabus Matrix</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSelectAndOpen(branch.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer shadow-md shadow-violet-500/15"
                    >
                      <span>Select & Track</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    onClick={() => openSyllabusEditor(branch)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-700 px-3 py-2 text-xs font-semibold text-zinc-300 transition-all cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-violet-400" />
                    <span>Set / Edit Syllabus</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {branch.isCustomized && (
                    <button
                      onClick={() => resetBuiltInBranch(branch.id)}
                      title="Reset to official default syllabus"
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  )}
                  {branch.isCustom && (
                    <button
                      onClick={() => deleteCustomBranch(branch.id)}
                      title="Delete custom branch/goal"
                      className="inline-flex items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 p-2 text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create New Branch / Goal Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="fixed inset-0" onClick={() => setCreateModalOpen(false)} />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">New Preparation Track</span>
                <h3 className="text-xl font-bold text-white mt-1">Create Branch or Goal</h3>
              </div>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="space-y-4">
              {createError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                  {createError}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Branch / Goal Name *</label>
                  <input
                    type="text"
                    value={goalName}
                    onChange={(e) => setGoalName(e.target.value)}
                    placeholder="e.g., Electronics & Communication (ECE)"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Short Code</label>
                  <input
                    type="text"
                    value={goalCode}
                    onChange={(e) => setGoalCode(e.target.value.slice(0, 6))}
                    placeholder="e.g., ECE"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white uppercase placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Display Label</label>
                  <input
                    type="text"
                    value={goalShortName}
                    onChange={(e) => setGoalShortName(e.target.value)}
                    placeholder="e.g., GATE ECE"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Theme Accent</label>
                  <select
                    value={goalAccent}
                    onChange={(e) => setGoalAccent(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    <option value="emerald">Emerald</option>
                    <option value="cyan">Cyan</option>
                    <option value="violet">Violet</option>
                    <option value="amber">Amber</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Description</label>
                <input
                  type="text"
                  value={goalDesc}
                  onChange={(e) => setGoalDesc(e.target.value)}
                  placeholder="Optional goal summary or target exam notes..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Initial Syllabus Setup</label>
                <select
                  value={templateSource}
                  onChange={(e) => setTemplateSource(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                >
                  <option value="blank">Start Blank (open visual builder after creation)</option>
                  <option value="bulk">Paste Syllabus Text (bulk import sections & topics)</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      Clone & Customize from {b.shortName} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              {templateSource === 'bulk' && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
                    Paste Syllabus Outline
                  </label>
                  <textarea
                    value={bulkCreateText}
                    onChange={(e) => setBulkCreateText(e.target.value)}
                    rows={6}
                    placeholder={`Section 1: Signals & Systems\n## Continuous Signals\nFourier Series, Fourier Transform, Laplace Transform\n\nSection 2: Control Systems\nRoot Locus, Bode Plot, Nyquist Stability`}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-xs text-zinc-200 placeholder-zinc-600 focus:border-violet-500 focus:outline-none font-mono"
                  />
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Use <code className="text-zinc-300">Section 1: Name</code> or <code className="text-zinc-300"># Name</code> for subjects, <code className="text-zinc-300">## Chapter</code> for chapters, and comma- or line-separated topics.
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Create & Activate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Set / Edit Syllabus Modal */}
      {editingBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="fixed inset-0" onClick={() => setEditingBranch(null)} />
          <div className="relative z-10 w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl max-h-[92vh] flex flex-col">
            <div className="flex items-start justify-between mb-4 pb-4 border-b border-zinc-900">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
                  Syllabus Configuration • {editingBranch.code}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{editingBranch.name}</h3>
              </div>
              <button
                onClick={() => setEditingBranch(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex rounded-xl bg-zinc-900 p-1 border border-zinc-800">
                <button
                  type="button"
                  onClick={() => setEditorMode('visual')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    editorMode === 'visual' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Visual Builder ({draftSyllabus.length} Subjects)
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('bulk')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    editorMode === 'bulk' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <FileUp className="h-3.5 w-3.5" />
                  Bulk Paste Syllabus
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4">
              {editorMode === 'bulk' ? (
                <div className="space-y-4 rounded-xl border border-zinc-850 bg-zinc-900/30 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-zinc-300 font-semibold">Paste Syllabus Text</p>
                    <select
                      value={bulkMergeMode}
                      onChange={(e) => setBulkMergeMode(e.target.value)}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      <option value="append">Append to existing subjects</option>
                      <option value="replace">Replace entire syllabus</option>
                    </select>
                  </div>
                  <textarea
                    value={bulkEditorText}
                    onChange={(e) => setBulkEditorText(e.target.value)}
                    rows={8}
                    placeholder={`Section 1: Probability and Statistics\nCounting, Bayes Theorem, Random Variables\n\nSection 2: Linear Algebra\n## Matrix Theory\nVector spaces, Eigenvalues, SVD`}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-200 placeholder-zinc-600 focus:border-violet-500 focus:outline-none font-mono"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-zinc-500">
                      Supports <code className="text-zinc-300">Section N:</code>, <code className="text-zinc-300"># Subject</code>, <code className="text-zinc-300">## Chapter</code>, and comma-separated topics.
                    </span>
                    <button
                      type="button"
                      onClick={handleApplyBulkToDraft}
                      className="rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      Parse & Add to Draft
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Add Subject Bar */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubject())}
                      placeholder="Add new subject (e.g., Signal Processing)..."
                      className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-sm text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddSubject}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Subject</span>
                    </button>
                  </div>

                  {draftSyllabus.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-xs text-zinc-500">
                      No subjects yet. Add a subject above or switch to <strong>Bulk Paste Syllabus</strong>.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {draftSyllabus.map((subj) => {
                        const isOpen = !!expandedDraftSubj[subj.id];
                        return (
                          <div key={subj.id} className="rounded-xl border border-zinc-850 bg-zinc-900/20 overflow-hidden">
                            <div
                              onClick={() => setExpandedDraftSubj((p) => ({ ...p, [subj.id]: !p[subj.id] }))}
                              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-zinc-900/40"
                            >
                              <div className="flex items-center gap-2">
                                {isOpen ? (
                                  <ChevronDown className="h-4 w-4 text-violet-400" />
                                ) : (
                                  <ChevronRight className="h-4 w-4 text-zinc-500" />
                                )}
                                <span className="text-sm font-bold text-zinc-200">{subj.name}</span>
                                <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                                  {subj.chapters.length} chapters
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteSubject(subj.id);
                                }}
                                className="rounded-lg p-1 text-zinc-500 hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                                title="Remove subject"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {isOpen && (
                              <div className="px-4 pb-4 pt-2 border-t border-zinc-900 space-y-3">
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={chapterInputs[subj.id] || ''}
                                    onChange={(e) =>
                                      setChapterInputs((prev) => ({ ...prev, [subj.id]: e.target.value }))
                                    }
                                    onKeyDown={(e) =>
                                      e.key === 'Enter' && (e.preventDefault(), handleAddChapter(subj.id))
                                    }
                                    placeholder="Add chapter under this subject..."
                                    className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleAddChapter(subj.id)}
                                    className="rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-200 cursor-pointer"
                                  >
                                    + Chapter
                                  </button>
                                </div>

                                {subj.chapters.map((chap) => (
                                  <div key={chap.id} className="rounded-lg border border-zinc-850 bg-zinc-950/70 p-3 space-y-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-semibold text-zinc-300">
                                        {chap.name}{' '}
                                        <span className="text-zinc-500 font-normal">({chap.topics.length} topics)</span>
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteChapter(subj.id, chap.id)}
                                        className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                      {chap.topics.map((top) => (
                                        <span
                                          key={top.id}
                                          className="inline-flex items-center gap-1 rounded-md bg-zinc-900 border border-zinc-800 px-2 py-1 text-[11px] text-zinc-300"
                                        >
                                          {top.name}
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteTopic(subj.id, chap.id, top.id)}
                                            className="text-zinc-500 hover:text-red-400 cursor-pointer"
                                          >
                                            <X className="h-3 w-3" />
                                          </button>
                                        </span>
                                      ))}
                                    </div>

                                    <div className="flex gap-2 pt-1">
                                      <input
                                        type="text"
                                        value={topicInputs[chap.id] || ''}
                                        onChange={(e) =>
                                          setTopicInputs((prev) => ({ ...prev, [chap.id]: e.target.value }))
                                        }
                                        onKeyDown={(e) =>
                                          e.key === 'Enter' && (e.preventDefault(), handleAddTopics(subj.id, chap.id))
                                        }
                                        placeholder="Add topic(s), comma-separated..."
                                        className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/50 px-2.5 py-1.5 text-xs text-white placeholder-zinc-600 focus:border-violet-500 focus:outline-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleAddTopics(subj.id, chap.id)}
                                        className="rounded-lg bg-violet-600/20 border border-violet-500/30 hover:bg-violet-600/30 px-2.5 py-1 text-[11px] font-semibold text-violet-300 cursor-pointer"
                                      >
                                        + Add
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 pt-4 mt-4 border-t border-zinc-900">
              <button
                type="button"
                onClick={() => setEditingBranch(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSyllabusDraft}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Syllabus</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchView;
