export const PERSONAL_INFO = {
  name: 'Saroj Vishwakarma',
  initials: 'SV',
  role: 'Developer | AI Enthusiast | Builder',
  location: 'Delhi NCR, India',
  email: 'saroj369r@gmail.com',
  github: 'https://github.com/saroj321r-cmd',
  linkedin: 'https://www.linkedin.com/in/saroj-vishwakarma-26523a381/',
  intro:
    "Hi, I'm Saroj Vishwakarma — Developer, AI Enthusiast & Builder. I love turning ideas into meaningful digital experiences through web development and AI-powered solutions.",
  profileImage: '/images/profile.jpg',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'coding-profiles', label: 'Coding Profiles' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages & problem-solving',
    skills: ['C', 'C++', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, markup & state management',
    skills: ['HTML5', 'CSS3', 'React.js', 'Redux'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server architecture & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document & vector storage',
    skills: ['MongoDB', 'PostgreSQL', 'ChromaDB'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Retrieval, embeddings & LLM systems',
    skills: [
      'Retrieval-Augmented Generation (RAG)',
      'Large Language Models (LLMs)',
      'Embeddings',
      'Vector Databases',
      'LangChain',
      'Semantic Search',
      'Document Processing',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools & Platforms',
    subtitle: 'Version control, API testing & deployment',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'Vercel',
      'Render',
      'npm',
      'Jupyter Notebook',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'creatoros-ai',
    title: 'CreatorOS AI',
    category: 'Full-Stack AI SaaS',
    summary:
      'Full-stack AI-powered content creation workspace for Instagram, YouTube, and LinkedIn creators—unifying ideation, Gemini-assisted scriptwriting, multi-platform repurposing, caption & hook generation, and scheduling.',
    highlights: [
      'Supabase Auth & PostgreSQL with Row-Level Security',
      'Interactive Dashboard with Weekly Workspace Activity analytics',
      'AI Script Generator, Content Repurposer & Idea Vault',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Gemini API'],
    githubUrl: 'https://github.com/saroj321r-cmd/CREATOROS-AI',
    liveUrl: 'https://creatoros-ai-chi.vercel.app/',
    image: '/images/creatoros-preview.png',
    previewType: 'image',
  },
  {
    id: 'courierx',
    title: 'CourierX',
    category: 'MVC Logistics Platform',
    summary:
      'End-to-end courier and parcel delivery management system built on strict MVC architecture with public shipment tracking, dynamic pricing, fleet dispatch analytics, and role-scoped portals.',
    highlights: [
      'Public real-time parcel tracking (CRX-XXXXXX) with checkpoint timeline',
      'Delivery Agent state machine (Picked Up → In Transit → Delivered / Failed)',
      'Admin Dispatch Center with Chart.js analytics & dual Light/Dark theme',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Chart.js'],
    githubUrl: 'https://github.com/saroj321r-cmd/Courier-Parcel-Delivery-System',
    liveUrl: null,
    previewType: 'courierx',
  },
  {
    id: 'nexus-ai',
    title: 'NEXUS AI',
    category: 'In-Browser RAG Workspace',
    summary:
      'Cinematic scroll-driven landing page paired with a client-side Retrieval-Augmented Generation workspace that ingests documents directly in the browser for cited, extractive answers.',
    highlights: [
      'In-browser PDF, DOCX, TXT & MD ingestion via pdf.js and mammoth',
      'Recursive chunking with configurable size and overlap',
      'Local TF-IDF vector indexing, cosine search & pinned canvas storytelling',
    ],
    tech: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'TF-IDF', 'pdf.js', 'mammoth.js'],
    githubUrl: 'https://github.com/saroj321r-cmd/Cinematic_RAG_ChatBot',
    liveUrl: null,
    previewType: 'nexus',
  },
  {
    id: 'employee-rulebook-rag',
    title: 'Employee Rulebook RAG',
    category: 'Two-Stage Retrieval Pipeline',
    summary:
      'Modular Python RAG pipeline engineered to query organizational rulebook PDFs with semantic vector search followed by Cross-Encoder reranking and retrieval evaluation.',
    highlights: [
      'PDF ingestion, regex cleaning & recursive character splitting',
      'HuggingFace all-MiniLM-L6-v2 embeddings stored in ChromaDB',
      'ms-marco-MiniLM-L-6-v2 Cross-Encoder reranker & evaluation suite',
    ],
    tech: ['Python', 'LangChain', 'ChromaDB', 'Embeddings', 'Cross-Encoder'],
    githubUrl: 'https://github.com/saroj321r-cmd/Employee--Rulebook-RAG',
    liveUrl: null,
    previewType: 'rulebook',
  },
  {
    id: 'classical-philosophy-rag',
    title: 'Classical Philosophy & Statecraft RAG',
    category: 'PDF-Grounded RAG Explorer',
    summary:
      'Local PDF-grounded RAG text explorer for classical statecraft and philosophy compendiums (Arthashastra & Bhagavad Gita), preserving page-level provenance across every retrieved passage.',
    highlights: [
      'Page-aware PyMuPDF extraction with word-overlap chunking (900/150)',
      'Persistent ChromaDB cosine similarity with relevance thresholding',
      'Optional OpenAI-grounded answer synthesis with page-chunk citations',
    ],
    tech: ['Python', 'PyMuPDF', 'Sentence Transformers', 'ChromaDB', 'OpenAI API'],
    githubUrl: 'https://github.com/saroj321r-cmd/Classical-Philosophy-Statecraft-RAG',
    liveUrl: null,
    previewType: 'philosophy',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'Full-Stack RBAC App',
    summary:
      'Full-stack CRUD expense management application built in a 4-member team, featuring JWT authentication, category filtering, running totals, and Admin/User role-based access control.',
    highlights: [
      'JWT authentication with bcryptjs password hashing & route middleware',
      'Role-based isolation: Admin manages all expenses; User manages own',
      'Category filtering & live running totals in React + Vite',
    ],
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/saroj321r-cmd/Expense_Tracker_Application',
    liveUrl: null,
    previewType: 'expense',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'coding-comp',
    badge: 'Competition Winner',
    title: 'College-Level Group Coding Competition Winner',
    issuer: 'Inter-College Technical Event',
    description:
      'Collaborated in a team setting under time constraints to solve algorithmic and implementation challenges, securing first place at the college level.',
    verified: true,
  },
  {
    id: 'mongodb-cert',
    badge: 'Certification',
    title: 'MongoDB Certification — [Certificate Title Pending Verification]',
    issuer: 'MongoDB University / Verified Credential',
    description:
      'Completed MongoDB training covering document modeling, CRUD operations, and database fundamentals. Exact certificate title is kept editable until final credential verification.',
    verified: false,
    editableNote: 'Editable placeholder until certificate title is verified',
  },
];

export const CODING_PROFILES_META = {
  codechef: {
    name: 'CodeChef',
    username: 'saroj306',
    profileUrl: 'https://www.codechef.com/users/saroj306',
  },
  leetcode: {
    name: 'LeetCode',
    username: 'saroj_36',
    profileUrl: 'https://leetcode.com/u/saroj_36/',
  },
};
