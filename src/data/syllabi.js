// Built-in GATE branch syllabi, weightage metadata, and syllabus construction helpers

const createTopic = (id, name) => ({
  id,
  name,
  status: 'Not Started',
  pyqSolved: false,
  notes: ''
});

export const CSE_SYLLABUS = [
  {
    id: 'maths',
    name: 'Engineering Mathematics & Discrete Mathematics',
    chapters: [
      {
        id: 'math-logic',
        name: 'Mathematical Logic',
        topics: [
          createTopic('prop-logic', 'Propositional logic'),
          createTopic('fol', 'First-order logic'),
          createTopic('monadic-pred', 'Monadic predicate logic'),
          createTopic('satisfiability', 'Satisfiability'),
          createTopic('validity', 'Validity')
        ]
      },
      {
        id: 'sets-relations',
        name: 'Sets & Relations',
        topics: [
          createTopic('sets', 'Sets'),
          createTopic('functions', 'Functions'),
          createTopic('relations', 'Relations'),
          createTopic('partial-orders', 'Partial Orders'),
          createTopic('lattices', 'Lattices'),
          createTopic('equivalence-relations', 'Equivalence Relations')
        ]
      },
      {
        id: 'combinatorics',
        name: 'Combinatorics',
        topics: [
          createTopic('permutations', 'Permutations'),
          createTopic('combinations', 'Combinations'),
          createTopic('counting', 'Counting'),
          createTopic('summation', 'Summation'),
          createTopic('generating-functions', 'Generating Functions'),
          createTopic('recurrence-relations', 'Recurrence Relations')
        ]
      },
      {
        id: 'graph-theory',
        name: 'Graph Theory',
        topics: [
          createTopic('connectivity', 'Connectivity'),
          createTopic('coloring', 'Coloring'),
          createTopic('matching', 'Matching'),
          createTopic('isomorphism', 'Isomorphism'),
          createTopic('eulerian-paths', 'Eulerian paths'),
          createTopic('hamiltonian-paths', 'Hamiltonian paths'),
          createTopic('planar-graphs', 'Planar graphs')
        ]
      },
      {
        id: 'linear-algebra',
        name: 'Linear Algebra',
        topics: [
          createTopic('matrices', 'Matrices'),
          createTopic('determinants', 'Determinants'),
          createTopic('systems-equations', 'Systems of Linear Equations'),
          createTopic('eigenvalues', 'Eigenvalues'),
          createTopic('eigenvectors', 'Eigenvectors'),
          createTopic('lu-decomposition', 'LU decomposition')
        ]
      },
      {
        id: 'calculus',
        name: 'Calculus',
        topics: [
          createTopic('limits', 'Limits'),
          createTopic('continuity', 'Continuity'),
          createTopic('differentiability', 'Differentiability'),
          createTopic('maxima', 'Maxima'),
          createTopic('minima', 'Minima'),
          createTopic('mean-value-theorems', 'Mean Value Theorems'),
          createTopic('integration', 'Integration')
        ]
      },
      {
        id: 'probability-statistics',
        name: 'Probability & Statistics',
        topics: [
          createTopic('random-variables', 'Random variables'),
          createTopic('uniform-dist', 'Uniform distribution'),
          createTopic('normal-dist', 'Normal distribution'),
          createTopic('exponential-dist', 'Exponential distribution'),
          createTopic('poisson-dist', 'Poisson distribution'),
          createTopic('binomial-dist', 'Binomial distribution'),
          createTopic('mean', 'Mean'),
          createTopic('median', 'Median'),
          createTopic('mode', 'Mode'),
          createTopic('standard-deviation', 'Standard Deviation'),
          createTopic('conditional-probability', 'Conditional Probability'),
          createTopic('bayes-theorem', 'Bayes Theorem')
        ]
      }
    ]
  },
  {
    id: 'digital-logic',
    name: 'Digital Logic',
    chapters: [
      {
        id: 'boolean-algebra',
        name: 'Boolean Algebra',
        topics: [
          createTopic('logic-functions', 'Logic functions'),
          createTopic('logic-minimization', 'Minimization'),
          createTopic('canonical-forms', 'Canonical forms'),
          createTopic('standard-forms', 'Standard forms'),
          createTopic('kmaps', 'K-Maps')
        ]
      },
      {
        id: 'combinational-circuits',
        name: 'Combinational Circuits',
        topics: [
          createTopic('arithmetic-circuits', 'Arithmetic circuits'),
          createTopic('code-converters', 'Code converters'),
          createTopic('multiplexers', 'Multiplexers'),
          createTopic('decoders', 'Decoders')
        ]
      },
      {
        id: 'sequential-circuits',
        name: 'Sequential Circuits',
        topics: [
          createTopic('latches', 'Latches'),
          createTopic('flipflops', 'Flip-flops'),
          createTopic('counters', 'Counters'),
          createTopic('shift-registers', 'Shift-registers'),
          createTopic('fsms-mealy', 'Finite State Machines (Mealy model)'),
          createTopic('fsms-moore', 'Finite State Machines (Moore model)')
        ]
      },
      {
        id: 'number-representations',
        name: 'Number Representations',
        topics: [
          createTopic('fixed-point-repr', 'Fixed-point representation'),
          createTopic('floating-point-repr', 'Floating-point representation'),
          createTopic('computer-arithmetic-addition', 'Computer arithmetic (addition)'),
          createTopic('computer-arithmetic-subtraction', 'Computer arithmetic (subtraction)'),
          createTopic('computer-arithmetic-multiplication', 'Computer arithmetic (multiplication)')
        ]
      }
    ]
  },
  {
    id: 'coa',
    name: 'Computer Organization and Architecture (COA)',
    chapters: [
      {
        id: 'machine-instructions',
        name: 'Machine Instructions',
        topics: [
          createTopic('machine-instructions-basic', 'Machine instructions'),
          createTopic('addressing-modes', 'Addressing modes')
        ]
      },
      {
        id: 'alu-datapath',
        name: 'ALU & Data Path',
        topics: [
          createTopic('alu', 'ALU'),
          createTopic('datapath', 'Data-path'),
          createTopic('control-unit-basic', 'Control unit'),
          createTopic('hardwired-control', 'Hardwired control'),
          createTopic('microprogrammed-control', 'Microprogrammed control')
        ]
      },
      {
        id: 'pipelining',
        name: 'Pipelining',
        topics: [
          createTopic('instruction-pipelining', 'Instruction pipelining'),
          createTopic('pipeline-hazards-basic', 'Pipeline hazards'),
          createTopic('throughput', 'Throughput'),
          createTopic('speedup', 'Speedup')
        ]
      },
      {
        id: 'memory-hierarchy',
        name: 'Memory Hierarchy',
        topics: [
          createTopic('cache-mapping', 'Cache memory mapping'),
          createTopic('cache-replacement', 'Cache memory replacement policies'),
          createTopic('main-memory', 'Main memory'),
          createTopic('secondary-storage', 'Secondary storage')
        ]
      },
      {
        id: 'io-interface',
        name: 'I/O Interface',
        topics: [
          createTopic('io-interrupt-mode', 'I/O interface (Interrupt mode)'),
          createTopic('io-dma-mode', 'I/O interface (DMA mode)')
        ]
      }
    ]
  },
  {
    id: 'programming-ds',
    name: 'Programming and Data Structures',
    chapters: [
      {
        id: 'programming-c',
        name: 'Programming in C',
        topics: [
          createTopic('functions-c', 'Functions'),
          createTopic('recursion', 'Recursion'),
          createTopic('parameter-passing', 'Parameter passing'),
          createTopic('scope', 'Scope'),
          createTopic('pointers', 'Pointers'),
          createTopic('arrays', 'Arrays'),
          createTopic('structures', 'Structures')
        ]
      },
      {
        id: 'linear-ds',
        name: 'Linear Data Structures',
        topics: [
          createTopic('stacks', 'Stacks'),
          createTopic('queues', 'Queues'),
          createTopic('linked-lists', 'Linked Lists')
        ]
      },
      {
        id: 'nonlinear-ds',
        name: 'Non-Linear Data Structures',
        topics: [
          createTopic('trees', 'Trees'),
          createTopic('bst', 'Binary Search Trees'),
          createTopic('binary-heaps', 'Binary Heaps'),
          createTopic('graphs-representation', 'Graphs representation'),
          createTopic('graphs-properties', 'Graphs basic properties')
        ]
      }
    ]
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    chapters: [
      {
        id: 'algorithms-analysis',
        name: 'Analysis',
        topics: [
          createTopic('asymptotic-time-complexity', 'Asymptotic worst-case time complexity'),
          createTopic('asymptotic-space-complexity', 'Asymptotic worst-case space complexity')
        ]
      },
      {
        id: 'design-techniques',
        name: 'Design Techniques',
        topics: [
          createTopic('greedy-algorithms', 'Greedy approach'),
          createTopic('dynamic-programming', 'Dynamic Programming'),
          createTopic('divide-conquer-alg', 'Divide-and-Conquer')
        ]
      },
      {
        id: 'graph-algorithms',
        name: 'Graph Algorithms',
        topics: [
          createTopic('bfs', 'Graph traversal (BFS)'),
          createTopic('dfs', 'Graph traversal (DFS)'),
          createTopic('prims-alg', "Prim's algorithm"),
          createTopic('kruskals-alg', "Kruskal's algorithm"),
          createTopic('dijkstras-alg', "Dijkstra's algorithm"),
          createTopic('bellman-ford-alg', 'Bellman-Ford algorithm'),
          createTopic('floyd-warshall-alg', 'Floyd-Warshall algorithm')
        ]
      },
      {
        id: 'sorting-searching',
        name: 'Sorting and Searching',
        topics: [
          createTopic('merge-sort', 'Merge sort'),
          createTopic('quick-sort', 'Quick sort'),
          createTopic('heap-sort', 'Heap sort'),
          createTopic('radix-sort', 'Radix sort'),
          createTopic('hashing', 'Hashing')
        ]
      }
    ]
  },
  {
    id: 'toc',
    name: 'Theory of Computation (TOC)',
    chapters: [
      {
        id: 'regular-languages',
        name: 'Regular Languages',
        topics: [
          createTopic('regular-expressions', 'Regular expressions'),
          createTopic('dfa', 'Deterministic Finite Automata (DFA)'),
          createTopic('nfa', 'Non-deterministic Finite Automata (NFA)'),
          createTopic('dfa-minimization', 'Minimization of DFA'),
          createTopic('pumping-lemma-reg', 'Pumping Lemma for regular languages')
        ]
      },
      {
        id: 'context-free-languages',
        name: 'Context-Free Languages',
        topics: [
          createTopic('cfgs', 'Context-free grammars'),
          createTopic('pdas', 'Pushdown automata (PDA)'),
          createTopic('pumping-lemma-cfl', 'Pumping Lemma for CFLs')
        ]
      },
      {
        id: 'turing-machines',
        name: 'Turing Machines',
        topics: [
          createTopic('turing-machines-basic', 'Turing machines'),
          createTopic('decidability', 'Decidability'),
          createTopic('halting-problem', 'Halting problem'),
          createTopic('undecidability', 'Undecidability')
        ]
      }
    ]
  },
  {
    id: 'compiler-design',
    name: 'Compiler Design',
    chapters: [
      {
        id: 'lexical-syntax',
        name: 'Lexical & Syntax Analysis',
        topics: [
          createTopic('lexical-analysis', 'Lexical analysis'),
          createTopic('top-down-parsing', 'Top-down parsing'),
          createTopic('bottom-up-parsing', 'Bottom-up parsing'),
          createTopic('ll-parsers', 'LL parsers'),
          createTopic('lr-parsers', 'LR parsers'),
          createTopic('lalr-parsers', 'LALR parsers')
        ]
      },
      {
        id: 'translation-runtime',
        name: 'Translation & Runtime',
        topics: [
          createTopic('syntax-translation', 'Syntax-directed translation'),
          createTopic('runtime-environments', 'Runtime environments')
        ]
      },
      {
        id: 'code-generation-optimization',
        name: 'Code Generation & Optimization',
        topics: [
          createTopic('icg', 'Intermediate code generation'),
          createTopic('local-code-optimization', 'Local code optimization'),
          createTopic('global-code-optimization', 'Global code optimization'),
          createTopic('register-allocation', 'Register allocation')
        ]
      }
    ]
  },
  {
    id: 'os',
    name: 'Operating Systems (OS)',
    chapters: [
      {
        id: 'processes-threads',
        name: 'Processes & Threads',
        topics: [
          createTopic('system-calls', 'System calls'),
          createTopic('processes', 'Processes'),
          createTopic('threads', 'Threads'),
          createTopic('cpu-scheduling', 'CPU scheduling'),
          createTopic('thread-scheduling', 'Thread scheduling')
        ]
      },
      {
        id: 'concurrency',
        name: 'Concurrency',
        topics: [
          createTopic('ipc', 'Inter-process communication'),
          createTopic('concurrency-concept', 'Concurrency'),
          createTopic('mutual-exclusion', 'Mutual exclusion'),
          createTopic('semaphores', 'Semaphores'),
          createTopic('monitors', 'Monitors'),
          createTopic('sync-problems', 'Classical CPU synchronization problems'),
          createTopic('deadlocks-concept', 'Deadlocks')
        ]
      },
      {
        id: 'memory-management',
        name: 'Memory Management',
        topics: [
          createTopic('memory-management-basic', 'Main memory management'),
          createTopic('paging', 'Paging'),
          createTopic('segmentation', 'Segmentation'),
          createTopic('virtual-memory', 'Virtual memory'),
          createTopic('page-replacement-alg', 'Page replacement algorithms')
        ]
      },
      {
        id: 'file-storage',
        name: 'File & Storage Systems',
        topics: [
          createTopic('file-systems', 'File systems'),
          createTopic('directory-structure', 'Directory structure'),
          createTopic('disk-scheduling', 'Disk scheduling algorithms')
        ]
      }
    ]
  },
  {
    id: 'dbms',
    name: 'Databases (DBMS)',
    chapters: [
      {
        id: 'er-relational-models',
        name: 'ER and Relational Models',
        topics: [
          createTopic('er-model', 'ER-model'),
          createTopic('relational-model-concept', 'Relational model'),
          createTopic('relational-algebra', 'Relational algebra'),
          createTopic('tuple-calculus', 'Tuple calculus')
        ]
      },
      {
        id: 'sql',
        name: 'Structured Query Language',
        topics: [
          createTopic('sql-queries', 'SQL queries'),
          createTopic('integrity-constraints', 'Integrity constraints'),
          createTopic('assertions', 'Assertions'),
          createTopic('triggers', 'Triggers')
        ]
      },
      {
        id: 'db-design',
        name: 'Database Design',
        topics: [
          createTopic('schema-refinement', 'Schema refinement'),
          createTopic('functional-dependencies', 'Functional dependencies'),
          createTopic('normalization-1nf', 'Normalization (1NF)'),
          createTopic('normalization-2nf', 'Normalization (2NF)'),
          createTopic('normalization-3nf', 'Normalization (3NF)'),
          createTopic('normalization-bcnf', 'Normalization (BCNF)')
        ]
      },
      {
        id: 'transactions-concurrency',
        name: 'Transactions & Concurrency',
        topics: [
          createTopic('transaction-concepts', 'Transaction concepts'),
          createTopic('acid-properties', 'ACID properties'),
          createTopic('concurrency-control-locking', 'Concurrency control (Locking)'),
          createTopic('concurrency-control-timestamping', 'Concurrency control (Time-stamping)'),
          createTopic('serializability', 'Serializability')
        ]
      },
      {
        id: 'storage-indexing',
        name: 'Storage & Indexing',
        topics: [
          createTopic('file-organization', 'File organization'),
          createTopic('indexing-b-trees', 'Indexing (B trees)'),
          createTopic('indexing-bplus-trees', 'Indexing (B+ trees)')
        ]
      }
    ]
  },
  {
    id: 'cn',
    name: 'Computer Networks (CN)',
    chapters: [
      {
        id: 'network-architecture',
        name: 'Network Architecture',
        topics: [
          createTopic('layering-concept', 'Concept of layering'),
          createTopic('osi-stack', 'OSI protocol stack'),
          createTopic('tcpip-stack', 'TCP/IP protocol stack')
        ]
      },
      {
        id: 'datalink-layer',
        name: 'Data Link Layer',
        topics: [
          createTopic('framing', 'Framing'),
          createTopic('error-detection', 'Error detection'),
          createTopic('error-correction', 'Error correction'),
          createTopic('flow-control-dll', 'Flow control (Data Link Layer)'),
          createTopic('sliding-window-protocols', 'Sliding window protocols'),
          createTopic('mac-csmacd', 'Medium Access Control (CSMA/CD)'),
          createTopic('mac-tokenring', 'Medium Access Control (Token Ring)')
        ]
      },
      {
        id: 'network-layer',
        name: 'Network Layer',
        topics: [
          createTopic('routing-distance-vector', 'Routing algorithms (Distance Vector)'),
          createTopic('routing-link-state', 'Routing algorithms (Link State)'),
          createTopic('ipv4', 'IPv4'),
          createTopic('ipv6', 'IPv6'),
          createTopic('subnetting', 'Subnetting'),
          createTopic('cidr', 'CIDR'),
          createTopic('icmp', 'ICMP'),
          createTopic('arp', 'ARP'),
          createTopic('nat', 'NAT')
        ]
      },
      {
        id: 'transport-layer',
        name: 'Transport Layer',
        topics: [
          createTopic('tcp', 'TCP'),
          createTopic('udp', 'UDP'),
          createTopic('flow-control-tl', 'Flow control (Transport Layer)'),
          createTopic('congestion-control', 'Congestion control'),
          createTopic('socket-programming', 'Socket programming')
        ]
      },
      {
        id: 'application-layer',
        name: 'Application Layer',
        topics: [
          createTopic('dns', 'DNS'),
          createTopic('smtp', 'SMTP'),
          createTopic('pop', 'POP'),
          createTopic('http', 'HTTP'),
          createTopic('ftp', 'FTP'),
          createTopic('https', 'HTTPS')
        ]
      }
    ]
  }
];

export const DA_SYLLABUS = [
  {
    id: 'da-prob-stats',
    name: 'Probability and Statistics',
    chapters: [
      {
        id: 'da-prob-foundations',
        name: 'Counting & Probability Foundations',
        topics: [
          createTopic('da-counting', 'Counting (permutation and combinations)'),
          createTopic('da-prob-axioms', 'Probability axioms'),
          createTopic('da-sample-space-events', 'Sample space and events'),
          createTopic('da-independent-mutually-exclusive', 'Independent events & mutually exclusive events'),
          createTopic('da-marginal-conditional-joint', 'Marginal, conditional and joint probability'),
          createTopic('da-bayes-theorem', 'Bayes Theorem')
        ]
      },
      {
        id: 'da-rv-descriptive',
        name: 'Random Variables & Descriptive Statistics',
        topics: [
          createTopic('da-cond-expectation-variance', 'Conditional expectation and variance'),
          createTopic('da-mean-median-mode-std', 'Mean, median, mode and standard deviation'),
          createTopic('da-correlation-covariance', 'Correlation and covariance'),
          createTopic('da-random-variables', 'Random variables'),
          createTopic('da-discrete-rv-pmf', 'Discrete random variables and probability mass functions'),
          createTopic('da-continuous-rv-pdf', 'Continuous random variables and probability distribution function'),
          createTopic('da-cdf', 'Cumulative distribution function (CDF)'),
          createTopic('da-cond-pdf', 'Conditional PDF')
        ]
      },
      {
        id: 'da-distributions',
        name: 'Probability Distributions',
        topics: [
          createTopic('da-uniform-dist', 'Uniform distribution (discrete & continuous)'),
          createTopic('da-bernoulli-dist', 'Bernoulli distribution'),
          createTopic('da-binomial-dist', 'Binomial distribution'),
          createTopic('da-exponential-dist', 'Exponential distribution'),
          createTopic('da-poisson-dist', 'Poisson distribution'),
          createTopic('da-normal-dist', 'Normal & standard normal distribution'),
          createTopic('da-t-dist', 't-distribution'),
          createTopic('da-chi-squared-dist', 'Chi-squared distribution')
        ]
      },
      {
        id: 'da-statistical-inference',
        name: 'Statistical Inference & Hypothesis Testing',
        topics: [
          createTopic('da-central-limit-theorem', 'Central limit theorem'),
          createTopic('da-confidence-interval', 'Confidence interval'),
          createTopic('da-z-test', 'z-test'),
          createTopic('da-t-test', 't-test'),
          createTopic('da-chi-squared-test', 'Chi-squared test')
        ]
      }
    ]
  },
  {
    id: 'da-linear-algebra',
    name: 'Linear Algebra',
    chapters: [
      {
        id: 'da-la-spaces-matrices',
        name: 'Vector Spaces & Special Matrices',
        topics: [
          createTopic('da-vector-space-subspaces', 'Vector space and subspaces'),
          createTopic('da-linear-dependence', 'Linear dependence and independence of vectors'),
          createTopic('da-matrices-partition', 'Matrices, partition matrix and their properties'),
          createTopic('da-special-matrices', 'Projection, orthogonal, and idempotent matrices'),
          createTopic('da-quadratic-forms', 'Quadratic forms')
        ]
      },
      {
        id: 'da-la-systems-decompositions',
        name: 'Linear Systems, Eigenvalues & Decompositions',
        topics: [
          createTopic('da-linear-systems', 'Systems of linear equations and solutions'),
          createTopic('da-gaussian-elimination', 'Gaussian elimination'),
          createTopic('da-det-rank-nullity', 'Determinant, rank, nullity'),
          createTopic('da-projections', 'Projections'),
          createTopic('da-eigenvalues-eigenvectors', 'Eigenvalues and eigenvectors'),
          createTopic('da-lu-decomposition', 'LU decomposition'),
          createTopic('da-svd', 'Singular value decomposition (SVD)')
        ]
      }
    ]
  },
  {
    id: 'da-calculus-optimization',
    name: 'Calculus and Optimization',
    chapters: [
      {
        id: 'da-calc-single-variable',
        name: 'Single-Variable Calculus & Optimization',
        topics: [
          createTopic('da-single-var-functions', 'Functions of a single variable'),
          createTopic('da-limit-continuity-diff', 'Limit, continuity and differentiability'),
          createTopic('da-taylor-series', 'Taylor series'),
          createTopic('da-maxima-minima', 'Maxima and minima'),
          createTopic('da-single-var-optimization', 'Optimization involving a single variable')
        ]
      }
    ]
  },
  {
    id: 'da-pdsa',
    name: 'Programming, Data Structures and Algorithms',
    chapters: [
      {
        id: 'da-pdsa-python-ds',
        name: 'Python & Core Data Structures',
        topics: [
          createTopic('da-python-programming', 'Programming in Python'),
          createTopic('da-stacks-queues', 'Basic data structures: stacks, queues'),
          createTopic('da-linked-lists', 'Linked lists'),
          createTopic('da-trees', 'Trees'),
          createTopic('da-hash-tables', 'Hash tables')
        ]
      },
      {
        id: 'da-pdsa-search-sort',
        name: 'Searching, Sorting & Divide-and-Conquer',
        topics: [
          createTopic('da-search-algorithms', 'Search algorithms: linear search and binary search'),
          createTopic('da-basic-sorting', 'Basic sorting: selection sort, bubble sort and insertion sort'),
          createTopic('da-divide-conquer-sort', 'Divide and conquer: mergesort, quicksort')
        ]
      },
      {
        id: 'da-pdsa-graphs',
        name: 'Graph Theory & Algorithms',
        topics: [
          createTopic('da-graph-theory-intro', 'Introduction to graph theory'),
          createTopic('da-graph-traversals', 'Basic graph algorithms: traversals'),
          createTopic('da-graph-shortest-path', 'Basic graph algorithms: shortest path')
        ]
      }
    ]
  },
  {
    id: 'da-dbmw',
    name: 'Database Management and Warehousing',
    chapters: [
      {
        id: 'da-dbmw-dbms',
        name: 'Relational Databases & Storage',
        topics: [
          createTopic('da-er-model', 'ER-model'),
          createTopic('da-relational-model-alg-calc', 'Relational model: relational algebra, tuple calculus'),
          createTopic('da-sql-integrity', 'SQL and integrity constraints'),
          createTopic('da-normal-form', 'Normal form'),
          createTopic('da-file-org-indexing', 'File organization and indexing')
        ]
      },
      {
        id: 'da-dbmw-warehousing',
        name: 'Data Transformation & Warehousing',
        topics: [
          createTopic('da-data-types-transformation', 'Data types & transformation (normalization, discretization, sampling, compression)'),
          createTopic('da-dw-multidimensional-schema', 'Data warehouse modelling: schema for multidimensional data models'),
          createTopic('da-dw-concept-hierarchies', 'Concept hierarchies'),
          createTopic('da-dw-measures', 'Measures: categorization and computations')
        ]
      }
    ]
  },
  {
    id: 'da-ml',
    name: 'Machine Learning',
    chapters: [
      {
        id: 'da-ml-supervised',
        name: 'Supervised Learning',
        topics: [
          createTopic('da-regression-classification', 'Regression and classification problems'),
          createTopic('da-linear-regression', 'Simple linear regression & multiple linear regression'),
          createTopic('da-ridge-regression', 'Ridge regression'),
          createTopic('da-logistic-regression', 'Logistic regression'),
          createTopic('da-knn', 'k-nearest neighbour'),
          createTopic('da-naive-bayes', 'Naive Bayes classifier'),
          createTopic('da-lda', 'Linear discriminant analysis'),
          createTopic('da-svm', 'Support vector machine'),
          createTopic('da-decision-trees', 'Decision trees'),
          createTopic('da-bias-variance', 'Bias-variance trade-off'),
          createTopic('da-cross-validation', 'Cross-validation methods: LOO and k-folds cross-validation'),
          createTopic('da-mlp-fnn', 'Multi-layer perceptron & feed-forward neural network')
        ]
      },
      {
        id: 'da-ml-unsupervised',
        name: 'Unsupervised Learning',
        topics: [
          createTopic('da-clustering-kmeans-kmedoid', 'Clustering algorithms: k-means / k-medoid'),
          createTopic('da-hierarchical-clustering', 'Hierarchical clustering (top-down, bottom-up: single-linkage, multiple-linkage)'),
          createTopic('da-dim-reduction-pca', 'Dimensionality reduction & principal component analysis')
        ]
      }
    ]
  },
  {
    id: 'da-ai',
    name: 'AI',
    chapters: [
      {
        id: 'da-ai-core',
        name: 'Search, Logic & Reasoning Under Uncertainty',
        topics: [
          createTopic('da-ai-search', 'Search: informed, uninformed, adversarial'),
          createTopic('da-ai-logic', 'Logic: propositional, predicate'),
          createTopic('da-ai-cond-independence', 'Reasoning under uncertainty: conditional independence representation'),
          createTopic('da-ai-variable-elimination', 'Exact inference through variable elimination'),
          createTopic('da-ai-approx-sampling', 'Approximate inference through sampling')
        ]
      }
    ]
  }
];

export const BUILT_IN_BRANCHES = [
  {
    id: 'cs',
    code: 'CS',
    shortName: 'GATE CSE',
    name: 'Computer Science & Information Technology',
    description: 'Complete 10-subject GATE CS/IT roadmap covering Engineering Maths, Digital Logic, COA, DSA, Algorithms, TOC, Compiler Design, OS, DBMS, and Networks.',
    accent: 'violet',
    isBuiltIn: true,
    syllabus: CSE_SYLLABUS,
    weightage: [
      { name: 'General Aptitude', value: 15, color: '#d946ef' },
      { name: 'Engineering & Discrete Mathematics', value: 13, color: '#8b5cf6' },
      { name: 'Programming & Data Structures', value: 12, color: '#6366f1' },
      { name: 'Computer Networks', value: 10, color: '#3b82f6' },
      { name: 'Operating Systems', value: 9, color: '#06b6d4' },
      { name: 'Theory of Computation (TOC)', value: 9, color: '#14b8a6' },
      { name: 'Computer Organization & Architecture (COA)', value: 9, color: '#10b981' },
      { name: 'Algorithms', value: 8, color: '#f59e0b' },
      { name: 'Databases (DBMS)', value: 8, color: '#f97316' },
      { name: 'Digital Logic', value: 5, color: '#ef4444' },
      { name: 'Compiler Design', value: 2, color: '#ec4899' }
    ]
  },
  {
    id: 'da',
    code: 'DA',
    shortName: 'GATE DA',
    name: 'Data Science & Artificial Intelligence',
    description: 'Official 7-section GATE DA syllabus covering Probability & Statistics, Linear Algebra, Calculus & Optimization, Python DSA, DBMS & Warehousing, ML, and AI.',
    accent: 'cyan',
    isBuiltIn: true,
    syllabus: DA_SYLLABUS,
    weightage: [
      { name: 'Probability and Statistics', value: 18, color: '#06b6d4' },
      { name: 'Machine Learning', value: 16, color: '#8b5cf6' },
      { name: 'General Aptitude', value: 15, color: '#d946ef' },
      { name: 'Programming, Data Structures & Algorithms', value: 15, color: '#6366f1' },
      { name: 'Linear Algebra', value: 12, color: '#3b82f6' },
      { name: 'Database Management & Warehousing', value: 10, color: '#10b981' },
      { name: 'AI', value: 8, color: '#f59e0b' },
      { name: 'Calculus and Optimization', value: 6, color: '#ec4899' }
    ]
  }
];

const PALETTE = [
  '#8b5cf6',
  '#06b6d4',
  '#6366f1',
  '#10b981',
  '#f59e0b',
  '#3b82f6',
  '#d946ef',
  '#f97316',
  '#14b8a6',
  '#ec4899',
  '#ef4444'
];

export const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';

export const generateUniqueId = (prefix) => {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${slugify(prefix)}-${Date.now().toString(36)}-${rand}`;
};

// Compute balanced orbital weightage dynamically for custom or edited syllabi
export const computeDynamicWeightage = (branch) => {
  if (branch?.weightage && branch.weightage.length > 0 && !branch.isCustom && !branch.isCustomized) {
    return branch.weightage;
  }

  const subjects = branch?.syllabus || [];
  if (subjects.length === 0) {
    return [{ name: branch?.shortName || 'Goal Core', value: 100, color: PALETTE[0] }];
  }

  const topicCounts = subjects.map((subj) => {
    const count = subj.chapters.reduce((sum, ch) => sum + (ch.topics?.length || 0), 0);
    return Math.max(count, 1);
  });
  const totalCount = topicCounts.reduce((a, b) => a + b, 0);

  const raw = subjects.map((subj, idx) => ({
    name: subj.name,
    value: Math.max(2, Math.round((topicCounts[idx] / totalCount) * 100)),
    color: PALETTE[idx % PALETTE.length]
  }));

  return raw.sort((a, b) => b.value - a.value);
};

// Parse bulk syllabus text into Subjects -> Chapters -> Topics
// Supports formats like:
//   # Subject Name  (or "Section 1: Subject Name")
//   ## Chapter Name
//   Topic 1, Topic 2, Topic 3  (or one topic per line)
export const parseBulkSyllabusText = (rawText, branchId = 'custom') => {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const subjects = [];
  let currentSubject = null;
  let currentChapter = null;

  const ensureSubject = (name) => {
    const subj = {
      id: generateUniqueId(`${branchId}-subj-${name}`),
      name,
      chapters: []
    };
    subjects.push(subj);
    currentSubject = subj;
    currentChapter = null;
    return subj;
  };

  const ensureChapter = (name) => {
    if (!currentSubject) {
      ensureSubject('Core Syllabus');
    }
    const chap = {
      id: generateUniqueId(`${branchId}-chap-${name}`),
      name,
      topics: []
    };
    currentSubject.chapters.push(chap);
    currentChapter = chap;
    return chap;
  };

  lines.forEach((line) => {
    const sectionMatch = line.match(/^(?:#{1}\s+|section\s*\d+\s*:\s*)(.+)$/i);
    if (sectionMatch) {
      ensureSubject(sectionMatch[1].trim());
      return;
    }

    const chapterMatch = line.match(/^(?:#{2}\s+|chapter\s*\d*\s*:\s*)(.+)$/i);
    if (chapterMatch) {
      ensureChapter(chapterMatch[1].trim());
      return;
    }

    // If a line ends with ":" and has no commas, treat it as a chapter (or subject if none exists)
    if (line.endsWith(':') && !line.includes(',')) {
      const title = line.slice(0, -1).trim();
      if (!currentSubject) {
        ensureSubject(title);
      } else {
        ensureChapter(title);
      }
      return;
    }

    if (!currentSubject) {
      ensureSubject('Core Syllabus');
    }
    if (!currentChapter) {
      ensureChapter('General Topics');
    }

    // Split by comma or semicolon when listing multiple topics on a line
    const parts = line
      .replace(/^[-*•]\s+/, '')
      .split(/[;,]/)
      .map((t) => t.trim())
      .filter(Boolean);

    parts.forEach((topicName) => {
      currentChapter.topics.push(
        createTopic(generateUniqueId(`${branchId}-topic-${topicName}`), topicName)
      );
    });
  });

  return subjects;
};
