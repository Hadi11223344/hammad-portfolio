export const projects = [
  {
    id: "voia",
    title: "VOIA",
    subtitle: "AI voice-agent platform",
    description:
      "Team-led FastAPI platform for self-hosted voice agents: Twilio streaming, LangGraph workflows, Redis state, RAG, and multi-provider STT/LLM/TTS.",
    category: "AI/ML",
    tags: ["FastAPI", "Redis", "Twilio", "WebSockets", "LangGraph"],
    stats: {
      role: "Team lead / backend lead",
      focus: "Workflows, RAG, telephony",
    },
    featured: true,
    year: "2025–2026",
    github: "https://github.com/Hadi11223344/Voia",
    image: "/projects/voia/dashboard.jpg",
    imageAlt: "VOIA dashboard with call volume, sentiment, and agent setup",
  },
  {
    id: "smartcare",
    title: "SmartCare",
    subtitle: "Healthcare chat safety and RAG",
    description:
      "Paid FastAPI backend: patient context, document RAG with pgvector, Groq responses, and multilingual pre/post safety checks. Engineering controls, not medical-grade claims.",
    category: "AI/ML",
    tags: ["FastAPI", "Groq", "PostgreSQL", "pgvector", "Redis"],
    stats: {
      role: "Backend / AI features",
      access: "Private backend · public UI demo",
    },
    featured: true,
    year: "2026",
    github: "https://github.com/Hadi11223344/smart-care-frontend-demo",
    image: "/projects/smartcare/cover.jpg",
    imageAlt: "SmartCare cover: healthcare chat with safety checks, patient context, and document RAG",
  },
  {
    id: "hirebeam",
    title: "HireBeam",
    subtitle: "AI recruiting and skill matching",
    description:
      "Paid recruiting backend: resume parsing, DistilRoBERTa skill NER, a 400+ term dictionary, sentence-transformer embeddings, and Gemini-assisted screening.",
    category: "AI/ML",
    tags: ["FastAPI", "DistilRoBERTa", "Sentence Transformers", "pgvector", "Gemini"],
    stats: {
      role: "Backend / applied ML",
      access: "Private client project",
    },
    featured: true,
    year: "2026",
    image: "/projects/hirebeam/cover.jpg",
    imageAlt: "HireBeam cover: resume parsing, skill extraction, and AI-assisted screening",
  },
  {
    id: "outfyt",
    title: "OUTFYT",
    subtitle: "AI fashion recommendation",
    description:
      "Flutter and Django wardrobe app: rembg/OpenCV, ResNet50 features, MLP heads for category, colour, and style, plus cosine matching.",
    category: "AI/ML",
    tags: ["Flutter", "Django", "ResNet50", "OpenCV", "PostgreSQL"],
    stats: {
      role: "Independent full-stack / ML",
      focus: "Visual inference and wardrobe matching",
    },
    featured: false,
    year: "2024–2025",
    github: "https://github.com/Hadi11223344/Fashion-Recommendation-App",
    image: "/projects/outfyt/cover.jpg",
    imageAlt: "OUTFYT cover: outfit recommendations on a phone beside a wardrobe",
  },
  {
    id: "seq-donut",
    title: "SEQ-DONUT",
    subtitle: "Vision-to-text research",
    description:
      "Unpublished co-authored proof of concept: Swin encoder, gated Bi-LSTM bridge, and BART decoder for structured receipt fields.",
    category: "AI/ML",
    tags: ["PyTorch", "Swin", "Bi-LSTM", "BART", "Hugging Face"],
    stats: {
      role: "Co-author",
      status: "Academic proof of concept",
    },
    featured: false,
    year: "2025–2026",
    image: "/projects/seq-donut/cover.jpg",
    imageAlt: "SEQ-DONUT cover: receipt understanding with a Swin, Bi-LSTM, and BART pipeline",
  },
  {
    id: "ireg-it",
    title: "IREG-IT",
    subtitle: "Backend engineering internship",
    description:
      "Six-month paid Java internship: Spring Boot APIs, multilingual documents, tests, Docker, GitHub Actions, and Ubuntu delivery. Employer-owned work.",
    category: "Backend",
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "Docker", "GitHub Actions"],
    stats: {
      role: "Java intern",
      length: "Sep 2024 – Feb 2025",
    },
    featured: false,
    year: "2024–2025",
    image: "/projects/ireg/cover.jpg",
    imageAlt: "IREG-IT internship cover: tax document service, September 2024 to February 2025",
  },
];

export const projectCategories = [
  { id: "all", name: "All", count: projects.length },
  { id: "ai-ml", name: "AI/ML", count: projects.filter((p) => p.category === "AI/ML").length },
  { id: "backend", name: "Backend", count: projects.filter((p) => p.category === "Backend").length },
];
