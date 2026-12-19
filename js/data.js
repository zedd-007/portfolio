/* ==========================================================================
   PORTFOLIO CONTENT DATA — EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
   ========================================================================== */

window.PORTFOLIO_DATA = {
  /* 1. Personal Profile */
  profile: {
    fullName: 'Zaid Chikte',
    role: 'AI/ML Engineer & Full-Stack Developer',
    heroIntro:
      'MSc Artificial Intelligence student at Manchester Metropolitan University building predictive ML pipelines, deep learning & NLP systems, LLM-integrated robotic planners, and MERN / Flask web applications.',
    bio:
      'I am an MSc Artificial Intelligence student at Manchester Metropolitan University with a B.E. in Artificial Intelligence and Machine Learning. I have hands-on experience in Python-based machine learning, deep learning, computer vision, NLP, and full-stack web development using the MERN stack and Flask. Currently working on predictive analytics, classical AI planning, and LLM-integrated robotic coordination, I am seeking graduate opportunities in AI/ML engineering, applied AI, and intelligent software development.',
    educationShort: 'MSc Artificial Intelligence — Manchester Metropolitan University',
    email: 'zachikte2706@gmail.com',
    phone: '+44 7402 428861',
    location: 'Manchester, United Kingdom',
    availability: 'Seeking Graduate AI/ML & Software Engineering Roles',
    github: 'https://github.com/zedd-007',
    linkedin: 'https://www.linkedin.com/in/zaid-chikte-a6078421b/',
    cvAiMlPath: 'assets/cv/Zaid_Chikte_Graduate_AI_ML_CV.pdf',
    cvSwePath: 'assets/cv/Zaid_Chikte_Graduate_Software_Engineer_CV.pdf',
  },

  /* 2. Animated Typewriter Roles in Hero */
  typewriterRoles: [
    'AI & ML Engineer',
    'MSc AI Student @ ManMet',
    'Full-Stack Developer',
    'Python & NLP Builder',
  ],

  /* 3. Resume Cards (Education, Experience & Activities) */
  resume: [
    {
      period: 'Sep 2025 — Sep 2027',
      title: 'MSc Artificial Intelligence',
      organization: 'Manchester Metropolitan University · Manchester, UK',
      badge: 'Education',
      description:
        'Expected completion: 28 September 2027. Relevant academic projects include a Car Price Prediction System on the AutoTrader dataset and a Robotic Warehouse Picker Coordinator combining classical A* planning with LLM integration.',
    },
    {
      period: 'Dec 2023 — Feb 2024',
      title: 'IT Intern',
      organization: 'KRG Strategy Consultants Pvt. Ltd. · Mumbai, India',
      badge: 'Experience',
      description:
        'Developed a responsive recruitment website using ReactJS for frontend components and Python Flask for backend functionality. Contributed to frontend implementation and backend API integration to support client recruitment requirements.',
    },
    {
      period: '2021 — 2025',
      title: 'B.E. — Artificial Intelligence & Machine Learning',
      organization: 'SIES Graduate School of Technology · Mumbai, India',
      badge: 'Education',
      description:
        'CGPA: 6.43/10. Built strong foundations in machine learning, deep learning (CNNs, ResNet, LSTM, Transformers), computer vision, natural language processing, and full-stack software engineering.',
    },
    {
      period: '2024 — 2025',
      title: 'IC-ICN 2025 & Campus Leadership',
      organization: 'Thakur College of Engineering & SIES GST · Mumbai, India',
      badge: 'Activities',
      description:
        'Participated in the International Conference on Intelligent Computing and Networking (IC-ICN 2025). Volunteered with the Production and Management Team for the annual college festival.',
    },
  ],

  /* 4. Technical Skills Grid */
  techStack: [
    { name: 'Python', cat: 'ai', badge: 'Py', color: '#ffbd39' },
    { name: 'PyTorch', cat: 'ai', badge: 'PT', color: '#fb923c' },
    { name: 'TensorFlow', cat: 'ai', badge: 'TF', color: '#f59e0b' },
    { name: 'Scikit-learn', cat: 'ai', badge: 'SK', color: '#38bdf8' },
    { name: 'BERT & HF', cat: 'nlp', badge: 'HF', color: '#facc15' },
    { name: 'spaCy & NLP', cat: 'nlp', badge: 'NLP', color: '#34d399' },
    { name: 'OpenCV', cat: 'nlp', badge: 'CV', color: '#f472b6' },
    { name: 'A* & LLMs', cat: 'ai', badge: 'AI', color: '#a78bfa' },
    { name: 'MERN Stack', cat: 'web', badge: 'JS', color: '#4ade80' },
    { name: 'Python Flask', cat: 'web', badge: 'FL', color: '#e5e7eb' },
    { name: 'Streamlit', cat: 'web', badge: 'ST', color: '#f87171' },
    { name: 'Git & AWS', cat: 'web', badge: 'AWS', color: '#60a5fa' },
  ],

  /* 5. Proficiency Progress Bars */
  skillBars: [
    { name: 'Python, Pandas, NumPy & Scikit-learn', pct: 92, cat: 'ai' },
    { name: 'Deep Learning (PyTorch, TensorFlow, ResNet, LSTM)', pct: 88, cat: 'ai' },
    { name: 'NLP (BERT, Hugging Face, spaCy, TF-IDF)', pct: 86, cat: 'nlp' },
    { name: 'Computer Vision (OpenCV & Image Processing)', pct: 84, cat: 'nlp' },
    { name: 'Full-Stack Web (ReactJS, MERN Stack, Python Flask)', pct: 85, cat: 'web' },
    { name: 'AI Planning, A* Search & LLM Integration', pct: 87, cat: 'ai' },
  ],

  /* 6. Projects (Tailored directly to Zaid's CVs) */
  projects: [
    {
      id: 'warehouse-picker',
      title: 'Robotic Warehouse Picker Coordinator',
      status: 'In Progress',
      category: 'ai',
      categoryLabel: 'AI & Robotics',
      shortDesc:
        'Autonomous warehouse navigation combining independent A* pathfinding with an LLM natural-language task layer.',
      fullDesc:
        'Designing a simulated warehouse environment with shelves, obstacles, goals, and charging stations for autonomous robotic navigation. Implements the A* search algorithm independently for optimal path calculation, visualizes robot movements in Matplotlib, and integrates an LLM-based instruction layer to translate natural-language commands into structured robotic tasks.',
      features: [
        'Simulated warehouse grid with shelves, obstacles, goals & charging stations',
        'Independent A* search pathfinding with Matplotlib visual simulation',
        'LLM instruction layer converting natural-language commands into structured tasks',
      ],
      tags: ['Python', 'A* Search', 'LLM Integration', 'Matplotlib', 'Jupyter'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-[#0b0f14] p-5 relative flex flex-col justify-between overflow-hidden">
          <div class="flex items-center justify-between text-[10px] font-mono text-gray-400 relative z-10">
            <span class="text-gold font-bold">A* + LLM COORDINATOR</span>
            <span class="px-2 py-0.5 rounded bg-gold/15 text-gold">In Progress</span>
          </div>
          <svg class="w-full h-24 relative z-10" viewBox="0 0 240 80" fill="none">
            <rect x="20" y="10" width="28" height="22" rx="3" fill="#1f2937" stroke="#374151" />
            <rect x="75" y="10" width="28" height="22" rx="3" fill="#1f2937" stroke="#374151" />
            <rect x="130" y="42" width="28" height="22" rx="3" fill="#1f2937" stroke="#374151" />
            <path d="M12 65 L60 65 L60 38 L116 38 L116 18 L215 18" stroke="#ffbd39" stroke-width="2.5" stroke-dasharray="5 4" />
            <circle cx="12" cy="65" r="5" fill="#38bdf8" />
            <circle cx="215" cy="18" r="5" fill="#34d399" />
          </svg>
          <div class="text-[10px] font-mono text-gray-400 truncate relative z-10">
            <span class="text-gold">&gt;</span> "Pick item B4, return to dock" <span class="text-emerald-400">✓</span>
          </div>
        </div>`,
    },
    {
      id: 'car-price-prediction',
      title: 'Car Price Prediction System',
      status: 'In Progress',
      category: 'ai',
      categoryLabel: 'ML & Data Science',
      shortDesc:
        'Predictive regression pipeline and interactive Streamlit dashboard built on the AutoTrader dataset.',
      fullDesc:
        'Conducting exploratory data analysis, data cleaning, missing-value treatment, outlier analysis, and feature engineering on the AutoTrader vehicle dataset. Evaluates regression models to understand how manufacturer, model, mileage, and vehicle age influence market prices, presented via an interactive Streamlit dashboard.',
      features: [
        'End-to-end EDA, outlier analysis & missing-value preprocessing',
        'Regression modelling & feature impact analysis (mileage, age, make)',
        'Interactive Streamlit web dashboard for real-time price predictions',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Streamlit'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-[#121212] p-5 flex flex-col justify-between">
          <div class="flex justify-between items-center text-[10px] font-mono">
            <span class="font-bold text-gold">AUTOTRADER ML</span>
            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">Streamlit App</span>
          </div>
          <svg class="w-full h-24" viewBox="0 0 240 80" fill="none">
            <line x1="15" y1="68" x2="225" y2="16" stroke="#ffbd39" stroke-width="2" />
            <circle cx="35" cy="60" r="3.5" fill="#38bdf8" />
            <circle cx="65" cy="54" r="3.5" fill="#38bdf8" />
            <circle cx="95" cy="44" r="3.5" fill="#38bdf8" />
            <circle cx="130" cy="40" r="3.5" fill="#38bdf8" />
            <circle cx="165" cy="28" r="3.5" fill="#38bdf8" />
            <circle cx="205" cy="20" r="3.5" fill="#38bdf8" />
          </svg>
          <div class="flex justify-between text-[10px] text-gray-400 font-mono">
            <span>Mileage / Age</span><span class="text-white">Predicted Price (£)</span>
          </div>
        </div>`,
    },
    {
      id: 'retinal-heart-risk',
      title: 'Heart Attack Risk Prediction (Retinal Fundus)',
      status: 'Completed',
      category: 'nlp',
      categoryLabel: 'Deep Learning & CV',
      shortDesc:
        'ResNet + LSTM deep learning pipeline predicting cardiovascular risk from retinal fundus images.',
      fullDesc:
        'Developed a deep learning application combining ResNet and LSTM architectures in PyTorch to investigate cardiovascular risk prediction from retinal fundus images. Applied OpenCV preprocessing and explored key retinal biomarkers including arterio-venous ratio, cup-to-disc ratio, vessel tortuosity, and fractal dimension, deployed with a Streamlit interface.',
      features: [
        'Hybrid ResNet + LSTM deep learning architecture built in PyTorch',
        'OpenCV retinal preprocessing & biomarker extraction (AVR, CDR, tortuosity)',
        'Interactive Streamlit interface demonstrating the prediction pipeline',
      ],
      tags: ['Python', 'PyTorch', 'ResNet', 'LSTM', 'OpenCV', 'Streamlit'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-gradient-to-br from-[#190d0d] to-[#0a0a0a] p-5 flex flex-col justify-between">
          <div class="flex justify-between items-center text-[10px] font-mono">
            <span class="text-rose-400 font-bold">RESNET + LSTM</span>
            <span class="text-gray-400">OpenCV Biomarkers</span>
          </div>
          <div class="flex items-center justify-center my-auto">
            <div class="w-20 h-20 rounded-full border-2 border-rose-500/60 flex items-center justify-center relative">
              <div class="w-12 h-12 rounded-full border border-gold/70 flex items-center justify-center">
                <div class="w-4 h-4 rounded-full bg-gold/80"></div>
              </div>
            </div>
          </div>
          <div class="flex justify-between text-[10px] font-mono text-gray-400">
            <span>AVR / CDR</span><span class="text-emerald-400">Pipeline Ready</span>
          </div>
        </div>`,
    },
    {
      id: 'resume-screener',
      title: 'AI-Powered Resume Screener',
      status: 'Completed',
      category: 'nlp',
      categoryLabel: 'NLP',
      shortDesc:
        'NLP screening pipeline using spaCy entity extraction and TF-IDF similarity for resume-to-JD matching.',
      fullDesc:
        'Designed an automated natural language processing pipeline to screen candidate resumes against job descriptions. Uses spaCy to parse and extract relevant skills, experience, and domain keywords, paired with TF-IDF vector representation to score and rank candidate alignment.',
      features: [
        'Automated skill, experience & keyword extraction using spaCy',
        'TF-IDF vectorization for resume and job-description matching',
        'Structured candidate relevance ranking for faster screening',
      ],
      tags: ['Python', 'NLP', 'spaCy', 'TF-IDF'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-gradient-to-br from-[#141414] to-[#080808] p-5 flex flex-col justify-between">
          <div class="flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span class="text-gold font-bold">NLP SCREENER</span>
            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">TF-IDF Match</span>
          </div>
          <div class="space-y-2 my-auto">
            <div class="rounded-lg bg-white/5 border border-white/10 p-2 text-[11px] text-gray-300">Extracted: Python, PyTorch, Flask</div>
            <div class="rounded-lg bg-gold/15 border border-gold/30 p-2 text-[11px] text-gold">JD Alignment Score: 91%</div>
          </div>
          <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden"><div class="h-full w-11/12 bg-gold"></div></div>
        </div>`,
    },
    {
      id: 'fake-news-bert',
      title: 'Fake News Detection Using BERT',
      status: 'Completed',
      category: 'nlp',
      categoryLabel: 'NLP & Deep Learning',
      shortDesc:
        'Fine-tuned BERT transformer classification pipeline built with Hugging Face and PyTorch.',
      fullDesc:
        'Fine-tuned a pre-trained BERT transformer model for binary fake-news classification using Hugging Face Transformers and PyTorch. Built an end-to-end NLP text preprocessing, tokenization, and inference pipeline to accurately distinguish fake news from genuine articles.',
      features: [
        'Fine-tuned BERT sequence classification model in PyTorch',
        'Hugging Face tokenization & transformer training workflow',
        'Binary classification pipeline distinguishing fake vs. genuine news',
      ],
      tags: ['Python', 'PyTorch', 'BERT', 'Hugging Face'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-[#101216] p-5 flex flex-col justify-between">
          <div class="flex justify-between items-center text-[10px] font-mono text-gray-400">
            <span class="text-sky-400 font-bold">BERT CLASSIFIER</span>
            <span>Transformers</span>
          </div>
          <div class="space-y-2 my-auto font-mono text-[11px]">
            <div class="flex items-center justify-between px-3 py-2 rounded bg-white/5 border border-white/10">
              <span class="text-gray-300">[CLS] Headline...</span>
              <span class="text-emerald-400 font-bold">REAL</span>
            </div>
            <div class="flex items-center justify-between px-3 py-2 rounded bg-white/5 border border-white/10">
              <span class="text-gray-300">[CLS] Clickbait...</span>
              <span class="text-rose-400 font-bold">FAKE</span>
            </div>
          </div>
          <div class="text-[10px] text-gray-500 font-mono">PyTorch · Hugging Face</div>
        </div>`,
    },
    {
      id: 'recruitment-platform',
      title: 'Recruitment Web Platform',
      status: 'Internship',
      category: 'web',
      categoryLabel: 'Full-Stack Web',
      shortDesc:
        'Responsive recruitment web application built with ReactJS and Python Flask at KRG Strategy Consultants.',
      fullDesc:
        'Developed a responsive recruitment website during my IT Internship at KRG Strategy Consultants Pvt. Ltd. Built reusable ReactJS frontend components and integrated them with a Python Flask backend to support client recruitment workflows and candidate submissions.',
      features: [
        'Responsive ReactJS frontend built for desktop & mobile recruiters',
        'Python Flask backend API integration for recruitment workflows',
        'Delivered in a professional consulting environment for client needs',
      ],
      tags: ['ReactJS', 'Python Flask', 'JavaScript', 'REST APIs'],
      demoUrl: 'https://github.com/zedd-007',
      githubUrl: 'https://github.com/zedd-007',
      mockup: `
        <div class="w-full h-full bg-gradient-to-br from-[#161616] to-[#0a0a0a] p-5 flex flex-col justify-between">
          <div class="flex justify-between items-center text-[10px] font-mono text-gray-400">
            <span class="font-bold text-white">RECRUITMENT PORTAL</span>
            <span class="px-2 py-0.5 rounded-full bg-gold text-black font-bold">React + Flask</span>
          </div>
          <div class="grid grid-cols-3 gap-2 my-auto">
            <div class="h-14 rounded-lg bg-white/10 border border-white/10"></div>
            <div class="h-14 rounded-lg bg-gold/20 border border-gold/40"></div>
            <div class="h-14 rounded-lg bg-white/10 border border-white/10"></div>
          </div>
          <div class="h-2 w-2/3 rounded bg-white/15"></div>
        </div>`,
    },
  ],
};
