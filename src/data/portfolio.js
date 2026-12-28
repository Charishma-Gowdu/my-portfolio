// Update this file whenever you want to change your portfolio content.
export const profile = {
  name: 'Charishma Gowdu',
  initials: 'CG',
  role: 'Software Developer',
  tagline: 'Building thoughtful software. Exploring intelligent systems.',
  intro:
    "I'm a Computer Science undergraduate at IIT Bombay interested in software engineering, machine learning, and building practical tools that solve real problems.",
  location: 'India',
  email: 'gowducharishma2006@gmail.com', // Replace with your preferred contact email.
  github: 'https://github.com/Charishma-Gowdu',
  linkedin: 'https://www.linkedin.com/in/charishma-gowdu-b6588b2b0/',
  medium: 'https://medium.com/@gowducharishma6',
  resume: '/Charishma-Gowdu-Resume.pdf',
}

export const experiences = [
  {
    company: 'Hilti Technology Solutions India',
    role: 'Software Developer Intern · ON!Track Team',
    period: 'May 2026 – July 2026',
    type: 'Internship',
    description:
      'Worked on design-to-code workflows and mobile app performance insights, exploring Figma MCP, reusable UI components, Firebase Crashlytics, and ML-based crash issue clustering.',
    tags: ['Python', 'Sentence Transformers', 'HDBSCAN', 'Firebase', 'Figma MCP'],
  },
  {
    company: 'OrazoX',
    role: 'AI Intern',
    period: 'June 2025 – August 2025',
    type: 'Internship',
    description:
      'Worked on an AI-powered product search workflow involving intent understanding, attribute extraction, semantic retrieval, and result reranking.',
    tags: ['Python', 'BERT', 'Sentence Transformers', 'Information Retrieval'],
  },
]

export const projects = [
  {
    name: 'RAG Chatbot',
    category: 'Generative AI',
    description:
      'A local document-question-answering application using retrieval-augmented generation, semantic embeddings, and vector search.',
    stack: ['Python', 'LangChain', 'Ollama', 'ChromaDB', 'Streamlit'],
    github: 'https://github.com/Charishma-Gowdu/rag-chatbot',
    // note: 'A Retrieval-Augmented Generation (RAG) chatbot built using LangChain, ChromaDB, Ollama, and Streamlit. It retrieves relevant information from documents using semantic search and generates context-aware answers using Llama 3.2.',
    note: '',
  },
  {
    name: 'Hybrid Product Recommendations',
    category: 'Machine Learning',
    description:
      'An intelligent product discovery workflow combining query understanding, spell correction, attribute extraction, semantic retrieval, and reranking.',
    stack: ['Python', 'Pandas', 'Collaborative Filtering', 'NumPy', 'Content-Based Filtering'],
    github: 'https://github.com/Charishma-Gowdu/Hybrid-Product-Recommendations',
    // note: 'A hybrid product recommendation system combining content-based and collaborative filtering to generate personalized product recommendations. It leverages product attributes, user preferences, and interaction patterns to improve recommendation relevance and address limitations of individual recommendation approaches.',
    note: '',
  },
  {
    name: 'Smart Stock Revival & Transfer Engine',
    category: 'Software Engineering',
    description:
      'A project focused on identifying opportunities to revive underutilized stock and support stock-transfer decisions.',
    stack: ['Python','JavaScript','HTML','CSS'],
    github: 'https://github.com/Charishma-Gowdu/Smart-Stock-Revival-and-Transfer-Engine',
    note: '',
  },
  {
  name: 'Plagiarism Detection Tool',
  category: 'Algorithms & Systems',
  description: 'Developed a plagiarism detection tool using string matching and winnowing algorithms, with multithreading to efficiently check plagiarism across multiple documents.',
  stack: [
    'String Matching',
    'Winnowing Algorithm',
    'Multithreading',
    'Text Processing'
  ],
  github: 'https://github.com/Charishma-Gowdu/Plagiarism-Detection-Tool-Implementation',
  note: ''
}
]

export const skillGroups = [
  { label: 'Languages', items: ['Python', 'C++', 'JavaScript'] },
  { label: 'AI / ML', items: ['NumPy', 'Transformers', 'Sentence Transformers', 'HDBSCAN', 'RAG'] },
  { label: 'Frameworks & Tools', items: ['React', 'LangChain', 'Streamlit', 'Git', 'GitHub', 'Firebase'] },
]
