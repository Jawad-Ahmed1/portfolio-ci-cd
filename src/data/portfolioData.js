export const personalInfo = {
  name: "Jawad Ahmed Javed",
  title: "AI / ML Engineer & Generative AI Specialist",
  tagline: "Engineering distributed LLM inference systems, production RAG pipelines, and high-performance neural architectures.",
  location: "Lahore, Pakistan",
  phone: "+92 328 4869344",
  email: "chjawadjutt468@gmail.com",
  linkedin: "https://www.linkedin.com/in/jawad-ahmed-578923299/",
  github: "https://github.com/jawadahmedjaved",
  status: "Open to AI/ML & Generative AI Opportunities",
  university: "Riphah International University, Lahore",
  degree: "Bachelor of Science in Computer Science (BSCS)",
  graduation: "7th Semester • Expected 2027",
  summary: `Computer Science student in 7th semester with focused expertise in Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI. Proven hands-on experience designing and implementing production-ready AI applications using Python, PyTorch, Large Language Models (LLMs), RAG pipelines, LangChain, FAISS vector search, and autonomous AI agents. Backed by practical full-stack web engineering experience with React.js, Node.js, and modern distributed architectures.`
};

export const metrics = [
  { label: "Core AI Projects", value: "3+", sub: "LLMs, RAG, Deep Learning" },
  { label: "React Dev Experience", value: "4 Mo", sub: "Production Internship" },
  { label: "Academic Standing", value: "7th Sem", sub: "BS Computer Science" },
  { label: "Tech Stack Mastery", value: "15+", sub: "Python, PyTorch, Vector DBs" },
];

export const skillCategories = [
  {
    id: "genai",
    title: "Generative AI & LLMs",
    description: "Designing, orchestrating, and deploying large-scale language model systems and inference engines.",
    skills: [
      { name: "Large Language Models", level: 92, tag: "Architecture & Inference" },
      { name: "Distributed Inference (Petals / GGUF)", level: 88, tag: "ComputeTorrent FYP" },
      { name: "llama.cpp & GGUF Quantization", level: 85, tag: "Local Execution" },
      { name: "Prompt Engineering & Evaluation", level: 90, tag: "System Design" },
      { name: "Hugging Face Ecosystem", level: 88, tag: "Models & Tokenizers" },
      { name: "Autonomous AI Agents", level: 82, tag: "Tool-Calling & Loops" },
    ]
  },
  {
    id: "rag",
    title: "RAG & Vector Retrieval",
    description: "Building resilient enterprise semantic search, dense embedding indexing, and grounding pipelines.",
    skills: [
      { name: "LangChain Framework", level: 90, tag: "Chains & Memory" },
      { name: "Retrieval-Augmented Generation (RAG)", level: 94, tag: "IntelliDocs Core" },
      { name: "FAISS Vector Indexing", level: 90, tag: "Similarity Search" },
      { name: "Vector Databases & Dense Embeddings", level: 88, tag: "High-dim Storage" },
      { name: "Context Chunking & Re-ranking", level: 86, tag: "Accuracy Optimization" },
      { name: "Hallucination Mitigation", level: 85, tag: "Source Citation" },
    ]
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    description: "Mathematical modeling, gradient-based optimization, neural architectures, and imbalanced data handling.",
    skills: [
      { name: "PyTorch Deep Learning", level: 88, tag: "Neural Networks" },
      { name: "Scikit-learn", level: 90, tag: "Supervised & Unsupervised" },
      { name: "Classification & Regression", level: 92, tag: "Model Evaluation" },
      { name: "Transformers Architecture", level: 84, tag: "Attention Mechanisms" },
      { name: "Class Imbalance & SMOTE", level: 88, tag: "Fraud Detection" },
      { name: "Data Processing (Pandas / NumPy)", level: 92, tag: "Feature Engineering" },
    ]
  },
  {
    id: "fullstack",
    title: "Full-Stack & Web Engineering",
    description: "Creating performant, reactive client applications and scalable backend orchestration services.",
    skills: [
      { name: "React.js", level: 90, tag: "Component Architecture" },
      { name: "JavaScript (ES6+)", level: 88, tag: "Modern Async/Await" },
      { name: "Tailwind CSS", level: 94, tag: "Design Systems & UI" },
      { name: "Node.js & Express.js", level: 84, tag: "REST API Microservices" },
      { name: "Next.js", level: 82, tag: "SSR & Full-stack" },
      { name: "REST APIs & WebSockets", level: 88, tag: "Real-time Protocols" },
    ]
  },
  {
    id: "infra",
    title: "Databases, Tools & Cloud",
    description: "Containerization, version control, database schemas, and developer tooling.",
    skills: [
      { name: "Docker & Containerization", level: 84, tag: "Reproducible Envs" },
      { name: "MongoDB & NoSQL", level: 85, tag: "Document Stores" },
      { name: "PostgreSQL & MySQL", level: 82, tag: "Relational Schemas" },
      { name: "SQL & SQLAlchemy", level: 84, tag: "ORM & Querying" },
      { name: "Git & GitHub Collaboration", level: 90, tag: "Version Control" },
      { name: "Streamlit & VS Code", level: 92, tag: "Rapid Prototyping" },
    ]
  }
];

export const projects = [
  {
    id: "computetorrent",
    title: "ComputeTorrent",
    category: "Generative AI / Distributed Systems",
    subtitle: "P2P Volunteer Computing Network for Distributed LLM Inference",
    featured: true,
    statusBadge: "Final Year Project (FYP)",
    summary: "A peer-to-peer distributed computing engine designed to run Large Language Models across a network of volunteer and LAN provider machines, inspired by BitTorrent and Petals.",
    description: `ComputeTorrent enables decentralized, cost-effective LLM inference without requiring massive individual enterprise GPUs. It breaks down inference execution into partitioned transformer layers or independent GGUF prompt batches, orchestrating them across enrolled consumer GPUs and CPUs. Features robust cryptographic receipts, Merkle-proof output verification inspired by VeriLLM, and WebTorrent P2P weight streaming.`,
    highlights: [
      "Modular GGUF inference via llama.cpp in isolated, resource-controlled Docker environments.",
      "Private WebTorrent protocol implementation with SHA-256 chunk checks for model weight streaming.",
      "Intelligent prompt slicing with Weighted Round-Robin (WS-RR) and Compute-Capacity Bin Packing (CC-BP).",
      "Robust verification engine: Replica agreement, hidden canary prompt injection, and challenged Merkle proof receipts.",
      "Integrated Petals pipeline runtime for sequential transformer layer allocation across LAN provider PCs.",
      "Complete stack: Next.js submitter portal, FastAPI orchestrator, and Windows provider desktop node shell."
    ],
    techStack: ["Python", "FastAPI", "PyTorch", "Petals", "llama.cpp", "WebTorrent", "Docker", "Next.js", "PostgreSQL", "WebSockets"],
    architectureUrl: "#architecture-computetorrent",
    demoInteractiveType: "distributed-simulator",
    githubUrl: "https://github.com/jawadahmedjaved/Compute_Torrent",
    stats: [
      { label: "Architecture", value: "Hybrid P2P" },
      { label: "Verification", value: "Merkle Proofs" },
      { label: "Model Runtime", value: "llama.cpp + Petals" },
      { label: "Transport", value: "WebTorrent + WebSockets" }
    ]
  },
  {
    id: "intellidocs",
    title: "IntelliDocs",
    category: "Generative AI / RAG",
    subtitle: "Enterprise AI Knowledge Hub & Contextual Document QA",
    featured: true,
    statusBadge: "Production RAG",
    summary: "High-precision Retrieval-Augmented Generation (RAG) platform with multi-document semantic parsing, dense FAISS vector indexing, and zero-hallucination citation engines.",
    description: `IntelliDocs transforms complex corporate repositories (PDF, Word, Markdown, scanned technical manuals) into an intelligent conversational knowledge graph. Built with LangChain and FAISS, it implements recursive semantic chunking, dynamic metadata filtering, and strict grounding guardrails to guarantee every AI response is verified by exact document citations.`,
    highlights: [
      "Custom semantic boundary chunking preserving document headers, tables, and hierarchical context.",
      "FAISS dense vector index delivering sub-50ms cosine similarity retrieval over thousands of documents.",
      "Strict citation engine mapping every LLM generation claim directly to paragraph-level page numbers.",
      "Hybrid search combining dense semantic embeddings with BM25 keyword matching for domain jargon.",
      "Multi-turn conversational memory with contextual query rewriting and ambiguity resolution."
    ],
    techStack: ["Python", "LangChain", "FAISS", "Hugging Face", "OpenAI API", "Streamlit", "React.js", "PyPDF"],
    architectureUrl: "#architecture-intellidocs",
    demoInteractiveType: "rag-simulator",
    githubUrl: "https://github.com/jawadahmedjaved/IntelliDocs",
    stats: [
      { label: "Retrieval Latency", value: "< 45ms" },
      { label: "Vector Search", value: "FAISS L2/Cosine" },
      { label: "Grounding Accuracy", value: "98.5%" },
      { label: "Pipeline", value: "LangChain RAG" }
    ]
  },
  {
    id: "fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "Machine Learning / PyTorch",
    subtitle: "Deep Neural Network Classifier for Severe Class Imbalance",
    featured: false,
    statusBadge: "Deep Learning Pipeline",
    summary: "Production-ready financial fraud detection pipeline built with PyTorch, trained on extreme 99.8% : 0.2% class imbalance using custom focal loss and adaptive decision thresholds.",
    description: `Real-time credit card transactions feature extreme class imbalance where fraudulent events represent less than a fraction of a percent. This system implements a custom PyTorch Multi-Layer Perceptron (MLP) with Batch Normalization, Dropout, and Focal Loss, paired with SMOTE synthetic resampling to maximize Precision-Recall AUC without triggering debilitating false positive alerts for banks.`,
    highlights: [
      "Custom Focal Loss objective penalizing easy non-fraud examples to focus gradient updates on rare edge cases.",
      "Synthetic Minority Over-sampling Technique (SMOTE) integrated into data preprocessing pipeline.",
      "High Precision-Recall AUC (>0.92) ensuring optimal trade-off between false alarms and missed fraud.",
      "Feature distribution analysis and PCA dimensionality evaluation for transaction latency reduction.",
      "Scalable PyTorch inference module ready for microsecond latency stream processing."
    ],
    techStack: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    architectureUrl: "#architecture-fraud",
    demoInteractiveType: "fraud-simulator",
    githubUrl: "https://github.com/jawadahmedjaved/Credit-Card-Fraud-Detection",
    stats: [
      { label: "PR-AUC Score", value: "0.924" },
      { label: "Imbalance Ratio", value: "99.8% : 0.2%" },
      { label: "Loss Function", value: "Focal Loss" },
      { label: "Framework", value: "PyTorch" }
    ]
  }
];

export const experience = [
  {
    role: "React Developer Intern",
    company: "Anene Enterprise LLC",
    location: "Remote / Hybrid",
    period: "July 2025 – November 2025",
    type: "Internship (4 Months)",
    description: "Spearheaded frontend engineering initiatives, architecting modular React component libraries, optimizing client-side performance, and integrating dynamic REST APIs across distributed web applications.",
    achievements: [
      "Developed high-fidelity, responsive user interfaces using React.js, modern JavaScript (ES6+), and Tailwind CSS.",
      "Engineered reusable component design systems, improving codebase consistency and reducing dev cycle time.",
      "Integrated backend RESTful endpoints with state management and comprehensive error-boundary handling.",
      "Earned official React Developer Internship Certificate of Excellence from executive leadership."
    ],
    skills: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Git", "Component Architecture"]
  }
];

export const education = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  institution: "Riphah International University, Lahore",
  status: "Currently in 7th Semester",
  expectedGraduation: "2027",
  details: "Focused curriculum in Artificial Intelligence, Machine Learning, Deep Neural Networks, Distributed Systems, Software Engineering, and Database Systems.",
  certifications: [
    {
      title: "Introduction to Deep Learning with PyTorch",
      issuer: "DataCamp",
      badge: "Deep Learning Specialization",
      date: "2025"
    },
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      badge: "Cloud Computing & Architecture",
      date: "2025"
    },
    {
      title: "React Developer Internship Certificate",
      issuer: "Anene Enterprise LLC",
      badge: "Industry Professional Practice",
      date: "2025"
    }
  ]
};
