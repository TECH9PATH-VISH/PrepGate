import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import {
  BUILT_IN_BRANCHES,
  computeDynamicWeightage,
  generateUniqueId
} from '../data/syllabi';

const SyllabusContext = createContext();

const API_BASE = 'http://localhost:3001/api';

const STORAGE_KEYS = {
  TOKEN: 'prepgate_token',
  USER: 'prepgate_user',
  LEGACY_SYLLABUS: 'prepgate_syllabus_progress',
  PROGRESS_MAP: 'prepgate_progress_map',
  ACTIVE_BRANCH: 'prepgate_active_branch',
  CUSTOM_BRANCHES: 'prepgate_custom_branches',
  BRANCH_OVERRIDES: 'prepgate_branch_overrides'
};

// Helper to calculate progress weight of a single topic
const getTopicWeight = (status) => {
  switch (status) {
    case 'Completed':
      return 1.0;
    case 'In Progress':
    case 'Revision Needed':
      return 0.5;
    case 'Not Started':
    default:
      return 0.0;
  }
};

const safeParseJSON = (raw, fallback) => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse JSON from localStorage:', e);
    return fallback;
  }
};

// Extract progress entries from either legacy syllabus tree or flat array
const extractProgressFromLegacy = (parsed) => {
  const map = {};
  if (!Array.isArray(parsed)) return map;

  if (parsed.length > 0 && parsed[0].chapters) {
    parsed.forEach((subj) => {
      (subj.chapters || []).forEach((chap) => {
        (chap.topics || []).forEach((topic) => {
          if (
            topic.status !== 'Not Started' ||
            topic.pyqSolved ||
            (topic.notes && topic.notes.trim() !== '')
          ) {
            map[topic.id] = {
              status: topic.status || 'Not Started',
              pyqSolved: !!topic.pyqSolved,
              notes: topic.notes || ''
            };
          }
        });
      });
    });
  } else {
    parsed.forEach((item) => {
      if (item && item.topicId) {
        map[item.topicId] = {
          status: item.status || 'Not Started',
          pyqSolved: !!item.pyqSolved,
          notes: item.notes || ''
        };
      }
    });
  }

  return map;
};

const mergeProgress = (staticSyllabus, progressMap) =>
  (staticSyllabus || []).map((subject) => ({
    ...subject,
    chapters: (subject.chapters || []).map((chapter) => ({
      ...chapter,
      topics: (chapter.topics || []).map((topic) => {
        const prog = progressMap[topic.id];
        return prog
          ? {
              ...topic,
              status: prog.status || 'Not Started',
              pyqSolved: !!prog.pyqSolved,
              notes: prog.notes || ''
            }
          : {
              ...topic,
              status: topic.status || 'Not Started',
              pyqSolved: !!topic.pyqSolved,
              notes: topic.notes || ''
            };
      })
    }))
  }));

const calculateSyllabusStats = (syllabusList) => {
  let totalTopics = 0;
  let completedTopics = 0;
  let inProgressTopics = 0;
  let revisionNeededTopics = 0;
  let totalWeightedScore = 0;
  let totalPyqSolved = 0;

  const subjectStats = {};

  (syllabusList || []).forEach((subject) => {
    let subjTotal = 0;
    let subjWeighted = 0;
    let subjCompleted = 0;

    (subject.chapters || []).forEach((chapter) => {
      (chapter.topics || []).forEach((topic) => {
        totalTopics++;
        subjTotal++;

        const weight = getTopicWeight(topic.status);
        totalWeightedScore += weight;
        subjWeighted += weight;

        if (topic.status === 'Completed') {
          completedTopics++;
          subjCompleted++;
        } else if (topic.status === 'In Progress') {
          inProgressTopics++;
        } else if (topic.status === 'Revision Needed') {
          revisionNeededTopics++;
        }

        if (topic.pyqSolved) {
          totalPyqSolved++;
        }
      });
    });

    subjectStats[subject.id] = {
      name: subject.name,
      total: subjTotal,
      completed: subjCompleted,
      progress: subjTotal > 0 ? Math.round((subjWeighted / subjTotal) * 100) : 0,
      completedProgress: subjTotal > 0 ? Math.round((subjCompleted / subjTotal) * 100) : 0
    };
  });

  const overallProgress = totalTopics > 0 ? Math.round((totalWeightedScore / totalTopics) * 100) : 0;
  const overallCompletedPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return {
    totalTopics,
    completedTopics,
    inProgressTopics,
    revisionNeededTopics,
    overallProgress,
    overallCompletedPercent,
    totalPyqSolved,
    subjectStats
  };
};

export const SyllabusProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN) || null);
  const [user, setUser] = useState(() => safeParseJSON(localStorage.getItem(STORAGE_KEYS.USER), null));
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(() => !!localStorage.getItem(STORAGE_KEYS.TOKEN));

  // Branch & Goal state
  const [activeBranchId, setActiveBranchId] = useState(
    () => localStorage.getItem(STORAGE_KEYS.ACTIVE_BRANCH) || 'cs'
  );
  const [customBranches, setCustomBranches] = useState(() =>
    safeParseJSON(localStorage.getItem(STORAGE_KEYS.CUSTOM_BRANCHES), [])
  );
  const [branchOverrides, setBranchOverrides] = useState(() =>
    safeParseJSON(localStorage.getItem(STORAGE_KEYS.BRANCH_OVERRIDES), {})
  );

  // Unified progress map keyed by topicId
  const [progressMap, setProgressMap] = useState(() => {
    const storedMap = safeParseJSON(localStorage.getItem(STORAGE_KEYS.PROGRESS_MAP), null);
    if (storedMap && typeof storedMap === 'object' && !Array.isArray(storedMap)) {
      return storedMap;
    }
    const legacy = safeParseJSON(localStorage.getItem(STORAGE_KEYS.LEGACY_SYLLABUS), null);
    return legacy ? extractProgressFromLegacy(legacy) : {};
  });

  // Persist branch configuration and progress map locally
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_BRANCH, activeBranchId);
  }, [activeBranchId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_BRANCHES, JSON.stringify(customBranches));
  }, [customBranches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BRANCH_OVERRIDES, JSON.stringify(branchOverrides));
  }, [branchOverrides]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS_MAP, JSON.stringify(progressMap));
  }, [progressMap]);

  // Combined branches list (built-in with any overrides + user-created custom branches)
  const branches = useMemo(() => {
    const builtInWithOverrides = BUILT_IN_BRANCHES.map((branch) => {
      const overrideSyllabus = branchOverrides[branch.id];
      if (overrideSyllabus) {
        return {
          ...branch,
          syllabus: overrideSyllabus,
          isCustomized: true
        };
      }
      return {
        ...branch,
        isCustomized: false
      };
    });

    const normalizedCustom = (customBranches || []).map((branch) => ({
      ...branch,
      isBuiltIn: false,
      isCustom: true,
      isCustomized: false
    }));

    return [...builtInWithOverrides, ...normalizedCustom];
  }, [customBranches, branchOverrides]);

  // Resolve active branch safely
  const activeBranch = useMemo(() => {
    return branches.find((b) => b.id === activeBranchId) || branches[0];
  }, [branches, activeBranchId]);

  // Merged syllabus for the active branch
  const syllabus = useMemo(() => {
    return mergeProgress(activeBranch?.syllabus || [], progressMap);
  }, [activeBranch, progressMap]);

  // Dynamic weightage data for Orbital Data Core
  const activeWeightage = useMemo(() => {
    return computeDynamicWeightage(activeBranch);
  }, [activeBranch]);

  // Helper to log out
  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.LEGACY_SYLLABUS);
    localStorage.removeItem(STORAGE_KEYS.PROGRESS_MAP);
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setProgressMap({});
  };

  // Fetch progress from backend upon authentication
  useEffect(() => {
    const hydrateState = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(`${API_BASE}/progress/get`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.ok) {
          const progressList = await response.json();
          const serverMap = {};
          progressList.forEach((item) => {
            serverMap[item.topicId] = {
              status: item.status,
              pyqSolved: item.pyqSolved,
              notes: item.notes
            };
          });
          setProgressMap((prev) => ({ ...prev, ...serverMap }));
        } else if (response.status === 401) {
          logout();
        }
      } catch (err) {
        console.error('Failed to fetch progress from backend:', err);
      } finally {
        setIsLoading(false);
      }
    };

    hydrateState();
  }, [token]);

  // Auth: Login
  const login = async (email, password) => {
    setLoading(true);
    setAuthError('');
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setIsAuthenticated(true);
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Auth: Register
  const register = async (email, password) => {
    setLoading(true);
    setAuthError('');
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setIsAuthenticated(true);
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sync single topic update with DB
  const syncProgress = async (topicId, status, pyqSolved, notes) => {
    if (!token) return;
    try {
      await fetch(`${API_BASE}/progress/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ topicId, status, pyqSolved, notes })
      });
    } catch (err) {
      console.error('Failed to sync progress with backend:', err);
    }
  };

  const updateTopicProgress = (topicId, updater) => {
    const current = progressMap[topicId] || {
      status: 'Not Started',
      pyqSolved: false,
      notes: ''
    };
    const updatedEntry = updater(current);

    setProgressMap((prev) => ({
      ...prev,
      [topicId]: updatedEntry
    }));

    syncProgress(topicId, updatedEntry.status, updatedEntry.pyqSolved, updatedEntry.notes);
  };

  // Update status of a topic
  const updateTopicStatus = (_subjectId, _chapterId, topicId, newStatus) => {
    updateTopicProgress(topicId, (curr) => ({ ...curr, status: newStatus }));
  };

  // Toggle PYQs Solved status
  const toggleTopicPyq = (_subjectId, _chapterId, topicId) => {
    updateTopicProgress(topicId, (curr) => ({ ...curr, pyqSolved: !curr.pyqSolved }));
  };

  // Update quick notes
  const updateTopicNotes = (_subjectId, _chapterId, topicId, newNotes) => {
    updateTopicProgress(topicId, (curr) => ({ ...curr, notes: newNotes }));
  };

  // Branch & Goal actions
  const selectBranch = (branchId) => {
    if (branches.some((b) => b.id === branchId)) {
      setActiveBranchId(branchId);
    }
  };

  const createCustomBranch = ({ name, code, shortName, description, accent = 'violet', syllabus: initialSyllabus = [] }) => {
    const id = generateUniqueId(`goal-${code || name}`);
    const cleanCode = (code || name.slice(0, 4)).trim().toUpperCase();
    const newBranch = {
      id,
      code: cleanCode,
      shortName: (shortName || cleanCode).trim(),
      name: name.trim(),
      description: (description || 'Custom preparation syllabus and progress tracker.').trim(),
      accent,
      isCustom: true,
      syllabus: initialSyllabus
    };

    setCustomBranches((prev) => [...prev, newBranch]);
    setActiveBranchId(id);
    return newBranch;
  };

  const updateBranchDetails = (branchId, updates) => {
    setCustomBranches((prev) =>
      prev.map((branch) =>
        branch.id === branchId
          ? {
              ...branch,
              ...updates,
              code: updates.code ? updates.code.trim().toUpperCase() : branch.code
            }
          : branch
      )
    );
  };

  const deleteCustomBranch = (branchId) => {
    setCustomBranches((prev) => prev.filter((b) => b.id !== branchId));
    if (activeBranchId === branchId) {
      setActiveBranchId('cs');
    }
  };

  const setBranchSyllabus = (branchId, newSyllabus) => {
    const isBuiltIn = BUILT_IN_BRANCHES.some((b) => b.id === branchId);
    if (isBuiltIn) {
      setBranchOverrides((prev) => ({
        ...prev,
        [branchId]: newSyllabus
      }));
    } else {
      setCustomBranches((prev) =>
        prev.map((b) => (b.id === branchId ? { ...b, syllabus: newSyllabus } : b))
      );
    }
  };

  const resetBuiltInBranch = (branchId) => {
    setBranchOverrides((prev) => {
      const next = { ...prev };
      delete next[branchId];
      return next;
    });
  };

  const getBranchStats = (branch) => {
    const merged = mergeProgress(branch?.syllabus || [], progressMap);
    return calculateSyllabusStats(merged);
  };

  // Active syllabus stats
  const stats = useMemo(() => calculateSyllabusStats(syllabus), [syllabus]);

  // Active revision topics
  const revisionTopics = useMemo(() => {
    const list = [];
    syllabus.forEach((subj) => {
      subj.chapters.forEach((chap) => {
        chap.topics.forEach((top) => {
          if (top.status === 'Revision Needed') {
            list.push({
              ...top,
              subjectId: subj.id,
              subjectName: subj.name,
              chapterId: chap.id,
              chapterName: chap.name
            });
          }
        });
      });
    });
    return list;
  }, [syllabus]);

  // Save all current syllabus progress to database in bulk
  const saveAllProgress = async () => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS_MAP, JSON.stringify(progressMap));

    if (!token) return;

    const topicsList = [];
    syllabus.forEach((subject) => {
      subject.chapters.forEach((chapter) => {
        chapter.topics.forEach((topic) => {
          topicsList.push({
            topicId: topic.id,
            status: topic.status,
            pyqSolved: topic.pyqSolved,
            notes: topic.notes || ''
          });
        });
      });
    });

    if (topicsList.length === 0) {
      return { success: true, count: 0 };
    }

    try {
      const response = await fetch(`${API_BASE}/progress/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(topicsList)
      });

      if (!response.ok) {
        throw new Error('Failed to save progress');
      }
      return await response.json();
    } catch (err) {
      console.error('Failed to save progress in bulk:', err);
      throw err;
    }
  };

  return (
    <SyllabusContext.Provider
      value={{
        syllabus,
        branches,
        activeBranch,
        activeBranchId,
        activeWeightage,
        selectBranch,
        createCustomBranch,
        updateBranchDetails,
        deleteCustomBranch,
        setBranchSyllabus,
        resetBuiltInBranch,
        getBranchStats,
        updateTopicStatus,
        toggleTopicPyq,
        updateTopicNotes,
        stats,
        revisionTopics,
        user,
        token,
        isAuthenticated,
        authError,
        loading,
        isLoading,
        login,
        register,
        logout,
        saveAllProgress
      }}
    >
      {children}
    </SyllabusContext.Provider>
  );
};

export const useSyllabus = () => {
  const context = useContext(SyllabusContext);
  if (!context) {
    throw new Error('useSyllabus must be used within a SyllabusProvider');
  }
  return context;
};
