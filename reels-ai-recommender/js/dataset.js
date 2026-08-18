/**
 * Dataset: Curated Input Reels & High-Yield Educational Tech Reels Repository
 */

export const SAMPLE_INPUT_REELS = [
  {
    id: "reel-1",
    trapId: "trap-java-meme",
    title: "NullPointerException at 3 AM: Why Java Devs Drink 6 Espressos",
    creator: "@codememe_lord",
    handle: "ByteHumor",
    duration: "0:24",
    type: "Programming Meme / Comedy",
    tags: ["#java", "#programminghumor", "#nullpointer", "#codinglife", "#bugs"],
    views: "1.4M",
    likes: "182K",
    transcript: "Me at 11 PM: Just one small refactor. Me at 3:14 AM staring at 'java.lang.NullPointerException at com.app.service.UserService.processAuth(UserService.java:142)' when the variable was initialized three lines above. Why does Java do this to me? Send help and coffee.",
    visualDescription: "Relatable developer staring at a multi-monitor IDE with a stack trace in red terminal text, dramatically drinking an espresso while dramatic orchestral music plays.",
    accentColor: "#f59e0b",
    metrics: {
      avgWatchPercentage: 94,
      repeatLoops: 2.8,
      saveRate: "8.4%",
      shareCount: "34K"
    },
    surfaceKeywords: ["Java", "NullPointer", "Coffee", "Bugs", "Error"],
    deepContext: {
      underlyingNeed: "Backend runtime error debugging, memory references, defensive programming, resilience against unhandled exceptions",
      tone: "Satirical / Frustrated Developer",
      domainAffinity: ["Java", "Backend Architecture", "Defensive Coding", "Memory Safety"]
    }
  },
  {
    id: "reel-2",
    trapId: "trap-swe-lifestyle",
    title: "Day in the Life of a 24yo Senior SWE in San Francisco (WFH Edition)",
    creator: "@tech_sarah_sf",
    handle: "SarahCodes",
    duration: "0:45",
    type: "Career / SWE Lifestyle",
    tags: ["#techlife", "#google", "#dayinthelife", "#swe", "#workfromhome", "#siliconvalley"],
    views: "2.8M",
    likes: "340K",
    transcript: "6:30 AM matcha latte, 8:00 AM code reviews for the distributed caching service, 10:30 AM design sync with product managers, 12:00 PM company catered lunch, 2:00 PM deep work building high-throughput microservices, 5:00 PM rooftop gym. Here is what it actually takes to build reliable software at scale.",
    visualDescription: "Aesthetic montage of modern minimal desk setup, mechanical keyboard typing, architectural block diagrams on an iPad, and panoramic San Francisco skyline.",
    accentColor: "#3b82f6",
    metrics: {
      avgWatchPercentage: 88,
      repeatLoops: 1.6,
      saveRate: "14.2%",
      shareCount: "48K"
    },
    surfaceKeywords: ["Lifestyle", "Google", "San Francisco", "WFH", "Matcha", "Salary"],
    deepContext: {
      underlyingNeed: "Software Engineering career path, engineering culture, high-throughput systems responsibility, daily workflow of senior engineers",
      tone: "Aspirational / Professional",
      domainAffinity: ["Career", "Software Engineering", "High-Throughput Systems", "Professional Growth"]
    }
  },
  {
    id: "reel-3",
    trapId: "trap-interview-joke",
    title: "When the Interviewer asks to Invert a Binary Tree on a Whiteboard in O(1) Space",
    creator: "@algo_anxiety",
    handle: "AlgoComedy",
    duration: "0:30",
    type: "Interview Satire / Tech Humor",
    tags: ["#leetcode", "#codinginterview", "#faang", "#dsa", "#binarytree", "#recursion"],
    views: "980K",
    likes: "124K",
    transcript: "Interviewer: 'Welcome! Can you just quickly reverse this 50,000-node binary tree in-place without recursion, auxiliary stack, or extra memory, in 4 minutes?' Me: 'Sir, I applied for a CSS button styling role.' *Sweating intensely while drawing circles on the whiteboard*.",
    visualDescription: "Split screen sketch: smug interviewer tapping a stopwatch while the candidate nervously draws skewed tree nodes that look like a constellation.",
    accentColor: "#ef4444",
    metrics: {
      avgWatchPercentage: 96,
      repeatLoops: 2.2,
      saveRate: "11.1%",
      shareCount: "29K"
    },
    surfaceKeywords: ["LeetCode", "Binary Tree", "Interview", "Whiteboard", "CSS", "FAANG"],
    deepContext: {
      underlyingNeed: "Data Structures & Algorithms mastery, interview problem-solving frameworks, overcoming coding anxiety with practical pattern intuition",
      tone: "Relatable Humor / High Anxiety",
      domainAffinity: ["DSA", "Interview Preparation", "Tree Algorithms", "Problem Solving Patterns"]
    }
  },
  {
    id: "reel-4",
    trapId: "trap-hardware-review",
    title: "M3 Max MacBook Pro vs ThinkPad P1: Running 15 Docker Containers Locally",
    creator: "@hardware_benchmarks",
    handle: "DaveBenchTech",
    duration: "0:52",
    type: "Hardware / Developer Tooling",
    tags: ["#macbook", "#thinkpad", "#docker", "#hardware", "#developerlaptop", "#benchmarks"],
    views: "640K",
    likes: "78K",
    transcript: "Is 64GB Unified Memory on the M3 Max worth $3,500 for developers? We spun up 15 Docker containers running PostgreSQL, Redis, Kafka, and 3 Go microservices on both machines. Here is the thermal throttling, swap memory usage, and build compile time comparison you actually care about.",
    visualDescription: "Side-by-side terminal monitoring `htop` and `docker stats` graphs showing memory pressure and CPU core loads under heavy containerized stress.",
    accentColor: "#8b5cf6",
    metrics: {
      avgWatchPercentage: 91,
      repeatLoops: 1.9,
      saveRate: "18.5%",
      shareCount: "19K"
    },
    surfaceKeywords: ["MacBook", "ThinkPad", "RAM", "M3 Max", "Docker", "Benchmark"],
    deepContext: {
      underlyingNeed: "Local developer environment optimization, container resource orchestration, virtualization overhead, hardware efficiency for systems development",
      tone: "Analytical / Empirical Tech Review",
      domainAffinity: ["Hardware", "DevOps & Containers", "Developer Productivity", "System Performance"]
    }
  },
  {
    id: "reel-5",
    trapId: "reel-gaming-gpu",
    title: "Unreal Engine 5 Nanite: How Modern Games Render 100 Million Polygons at 120 FPS",
    creator: "@graphics_deepdive",
    handle: "PolyEngine",
    duration: "0:48",
    type: "Gaming / Computer Graphics Tech",
    tags: ["#gaming", "#unrealengine", "#graphics", "#gpu", "#gameengine", "#shaders"],
    views: "1.9M",
    likes: "210K",
    transcript: "Ever wonder how modern game engines render movie-quality assets without dropping frames? It is not just brute-force GPU power. Nanite uses continuous geometric level-of-detail (LOD) clustering and software rasterization directly on the compute pipeline. Here is the math behind cluster culling.",
    visualDescription: "Wireframe mesh transitioning smoothly from macro statue view to millions of microscopic geometric clusters rendered in real time.",
    accentColor: "#10b981",
    metrics: {
      avgWatchPercentage: 93,
      repeatLoops: 2.1,
      saveRate: "16.8%",
      shareCount: "42K"
    },
    surfaceKeywords: ["Gaming", "Unreal Engine", "FPS", "Polygons", "GPU", "Graphics"],
    deepContext: {
      underlyingNeed: "Computer Graphics, GPU Shader programming, low-level spatial optimization algorithms, compute pipelines and memory efficiency",
      tone: "Exploratory / High Curiosity",
      domainAffinity: ["Computer Graphics", "GPU Architecture", "C++ / Systems", "Game Engine Internals"]
    }
  },
  {
    id: "reel-6",
    trapId: "reel-ai-commentary",
    title: "Everyone is Building AI Wrappers, but Nobody Understands Vector Embeddings",
    creator: "@ml_architect",
    handle: "VectorVision",
    duration: "0:38",
    type: "AI / Tech Commentary",
    tags: ["#ai", "#chatgpt", "#machinelearning", "#rag", "#vectordb", "#techstartups"],
    views: "1.1M",
    likes: "145K",
    transcript: "Calling OpenAI API endpoints is not 'building AI'. If you want to build durable systems in 2026, you need to understand high-dimensional cosine similarity, HNSW indexing trees, and how chunking strategies prevent hallucination in Retrieval-Augmented Generation.",
    visualDescription: "Interactive 3D point cloud showing semantic embedding clusters in high dimensional space with search probes retrieving nearest neighbors.",
    accentColor: "#ec4899",
    metrics: {
      avgWatchPercentage: 89,
      repeatLoops: 1.7,
      saveRate: "22.4%",
      shareCount: "38K"
    },
    surfaceKeywords: ["AI", "ChatGPT", "Wrappers", "Vector", "Startups", "Prompt"],
    deepContext: {
      underlyingNeed: "Genuine Machine Learning foundations, Vector Mathematics, Information Retrieval, RAG architectures vs superficial prompt wrapper hype",
      tone: "Pragmatic / Technical Critical",
      domainAffinity: ["AI & Machine Learning", "Vector Databases", "Information Retrieval", "Applied Data Science"]
    }
  },
  {
    id: "reel-7",
    trapId: "reel-cybersecurity-story",
    title: "How a Single Leaked .env File Cost a Crypto Startup $2.4M in 10 Minutes",
    creator: "@security_ops",
    handle: "SecBreachBreakdown",
    duration: "0:44",
    type: "Cybersecurity / True Tech Incident",
    tags: ["#cybersecurity", "#hack", "#crypto", "#devsecops", "#infosec", "#git"],
    views: "890K",
    likes: "118K",
    transcript: "A junior engineer committed an AWS root key inside a `.env` file to a public GitHub repo. Within 47 seconds, automated scraping bots hijacked the key, spun up 50 GPU instances for cryptomining, and drained hot wallets. Here is how automated secret scanning and IAM least-privilege policies prevent this.",
    visualDescription: "Timeline animation showing Git commit push timestamp -> automated bot honeypot detection -> cloud IAM privilege escalation tree.",
    accentColor: "#06b6d4",
    metrics: {
      avgWatchPercentage: 95,
      repeatLoops: 1.8,
      saveRate: "19.3%",
      shareCount: "31K"
    },
    surfaceKeywords: ["Hack", "Leaked", "Crypto", "Money", "GitHub", "AWS Key"],
    deepContext: {
      underlyingNeed: "Application Security, Cloud IAM permissions, DevSecOps pipeline automation, Secrets management and defensive engineering",
      tone: "Cautionary / High-Stakes Storytelling",
      domainAffinity: ["Cybersecurity", "DevSecOps", "Cloud Security", "Infrastructure Hygiene"]
    }
  },
  {
    id: "reel-8",
    trapId: "reel-cloud-billing",
    title: "I Accidentally Left an EKS Kubernetes Cluster Running for 3 Weeks ($4,200 Bill)",
    creator: "@devops_fails",
    handle: "CloudDisaster",
    duration: "0:36",
    type: "Cloud / DevOps Horror Story",
    tags: ["#aws", "#kubernetes", "#cloud", "#devops", "#cloudbill", "#finops"],
    views: "1.3M",
    likes: "160K",
    transcript: "Forgot to run `terraform destroy` after a weekend hackathon. 21 days later, 6 m5.2xlarge nodes, 3 load balancers, and persistent EBS volumes racked up a $4,218 invoice from Amazon Web Services. Let's talk about AWS Budgets, auto-shutdown lambdas, and FinOps alerts before you cry.",
    visualDescription: "Creator staring in disbelief at an AWS Cost Explorer bar chart spiking into the red, transitioning into a Terraform config with cost safeguard hooks.",
    accentColor: "#f97316",
    metrics: {
      avgWatchPercentage: 92,
      repeatLoops: 2.0,
      saveRate: "17.9%",
      shareCount: "35K"
    },
    surfaceKeywords: ["AWS", "Kubernetes", "Bill", "Money", "Cloud", "Terraform"],
    deepContext: {
      underlyingNeed: "Cloud infrastructure management, Infrastructure-as-Code (Terraform), cost-aware architecture, automated lifecycle policies",
      tone: "Humorous / Cautionary Lesson",
      domainAffinity: ["Cloud", "DevOps", "Infrastructure as Code", "FinOps & Governance"]
    }
  }
];

export const HIGH_YIELD_TECH_REELS_REPO = [
  {
    id: "rec-hld-1",
    title: "How Uber Handles 1,000,000 Realtime Driver Geolocation Updates Per Second",
    category: "HLD",
    creator: "@systemdesign_pro",
    duration: "0:58",
    difficulty: "Intermediate",
    qualityScore: 9.8,
    isHype: false,
    pedagogicalFocus: "Distributed Geospatial Indexing (Google S2/Uber H3 Cells), WebSockets, and Redis Pub/Sub sharding.",
    tags: ["#systemdesign", "#hld", "#distributed", "#websockets", "#redis"],
    suitableFor: ["Career", "Software Engineering", "High-Throughput Systems", "Java", "Backend Architecture"],
    previewText: "Learn how ring buffers and hexagonal spatial cells prevent database bottlenecks in high-scale ride-hailing apps.",
    curriculumTakeaways: [
      "Spatial indexing with Uber H3 hexagon tessellation",
      "In-memory stream buffering using Redis Cluster",
      "Handling connection backpressure across 1M concurrent clients"
    ]
  },
  {
    id: "rec-java-jvm-1",
    title: "JVM Memory Internals Explained: Why Your Spring Boot Microservice OutOfMemory Crashes",
    category: "Java",
    creator: "@jvm_internals",
    duration: "0:55",
    difficulty: "Intermediate",
    qualityScore: 9.6,
    isHype: false,
    pedagogicalFocus: "Garbage Collection phases (G1/ZGC), Metaspace vs Heap, Off-heap memory leaks, and profiling with VisualVM.",
    tags: ["#java", "#jvm", "#memoryleak", "#backend", "#spring"],
    suitableFor: ["Java", "Defensive Coding", "Memory Safety", "Backend Architecture"],
    previewText: "Visualizing object allocation in Eden, Survivor spaces, and Tenured generation to eliminate phantom memory leaks.",
    curriculumTakeaways: [
      "Eden, Survivor & Tenured heap memory lifecycle",
      "ZGC vs G1GC low-latency garbage collection triggers",
      "Detecting unclosed threadlocals and JDBC connection leaks"
    ]
  },
  {
    id: "rec-dsa-trees-1",
    title: "Master Tree Algorithms Without Memorization: The 3 Core Traversal Mental Models",
    category: "DSA",
    creator: "@algo_patterns",
    duration: "0:52",
    difficulty: "Beginner",
    qualityScore: 9.5,
    isHype: false,
    pedagogicalFocus: "Recursive state passing, bottom-up vs top-down accumulator patterns, eliminating interview panic with intuition.",
    tags: ["#dsa", "#algorithms", "#binarytree", "#recursion", "#interviewprep"],
    suitableFor: ["DSA", "Interview Preparation", "Tree Algorithms", "Problem Solving Patterns"],
    previewText: "Turn 80+ LeetCode tree problems into just 3 fundamental recursion patterns with visual trace animations.",
    curriculumTakeaways: [
      "Top-down vs Bottom-up state propagation",
      "Recursive call-stack frame mental mapping",
      "Translating recursion to iterative Morris traversal"
    ]
  },
  {
    id: "rec-swe-career-1",
    title: "The Step-by-Step Roadmap from Junior Coder to Staff Engineer: What FAANG Really Evaluates",
    category: "Career",
    creator: "@engineering_director",
    duration: "0:59",
    difficulty: "Intermediate",
    qualityScore: 9.7,
    isHype: false,
    pedagogicalFocus: "Scope expansion, cross-team architecture ownership, trade-off communication, code review rigor, and engineering impact.",
    tags: ["#career", "#softwareengineering", "#faang", "#mentorship", "#techleadership"],
    suitableFor: ["Career", "Software Engineering", "Professional Growth", "Developer Productivity"],
    previewText: "Stop grinding syntax. Here is how top engineering organizations measure impact, system ownership, and technical velocity.",
    curriculumTakeaways: [
      "Moving from task execution to system ownership",
      "Writing high-impact Architecture Decision Records (ADRs)",
      "Navigating promotion velocity and technical mentorship"
    ]
  },
  {
    id: "rec-hardware-docker-1",
    title: "Container Virtualization Deep Dive: How cgroups & Namespaces Work at the Linux Kernel Level",
    category: "Hardware",
    creator: "@kernel_whisperer",
    duration: "0:56",
    difficulty: "Advanced",
    qualityScore: 9.9,
    isHype: false,
    pedagogicalFocus: "Linux control groups (cgroups v2), process isolation namespaces, copy-on-write overlayFS, and hardware memory virtualization.",
    tags: ["#linux", "#docker", "#containers", "#kernel", "#devops"],
    suitableFor: ["Hardware", "DevOps & Containers", "System Performance", "Developer Productivity"],
    previewText: "Containers aren't mini VMs. See how 50 lines of C using `clone()` creates an isolated container directly on the host CPU.",
    curriculumTakeaways: [
      "PID, MNT, and NET kernel namespaces isolation",
      "cgroups v2 hardware resource throttling (CPU & Memory)",
      "Comparing bare-metal performance vs hypervisor overhead"
    ]
  },
  {
    id: "rec-graphics-cpp-1",
    title: "How GPU Shaders Compute Light: Writing Your First Raymarching Engine in 60 Seconds",
    category: "Other",
    creator: "@shader_lab",
    duration: "0:58",
    difficulty: "Advanced",
    qualityScore: 9.7,
    isHype: false,
    pedagogicalFocus: "Signed Distance Functions (SDFs), GLSL fragment shaders, parallel pixel execution, and vector math optimization.",
    tags: ["#graphics", "#glsl", "#shaders", "#cpp", "#gamedevelopment"],
    suitableFor: ["Computer Graphics", "GPU Architecture", "C++ / Systems", "Game Engine Internals"],
    previewText: "From simple circle math to volumetric lighting: understand how modern GPUs parallelize millions of pixel rays.",
    curriculumTakeaways: [
      "Signed Distance Field geometry representation",
      "GLSL vector dot product calculations for specular reflection",
      "SIMD parallelization across thousands of GPU shader cores"
    ]
  },
  {
    id: "rec-ai-rag-1",
    title: "Building Production RAG from Scratch: How HNSW Indexing & Cosine Distance Actually Work",
    category: "AI",
    creator: "@vector_math",
    duration: "0:54",
    difficulty: "Intermediate",
    qualityScore: 9.8,
    isHype: false,
    pedagogicalFocus: "Hierarchical Navigable Small World (HNSW) graphs, dot product vs cosine distance, chunking embeddings for zero-hallucination search.",
    tags: ["#ai", "#rag", "#embeddings", "#vectordb", "#datascience"],
    suitableFor: ["AI & Machine Learning", "Vector Databases", "Information Retrieval", "Applied Data Science"],
    previewText: "Move past API wrapper tutorials. See the exact geometry behind high-dimensional semantic search and retrieval.",
    curriculumTakeaways: [
      "High-dimensional vector embedding vector spaces",
      "HNSW skip-list graph traversal for sub-millisecond retrieval",
      "Reranking and semantic chunking to avoid LLM hallucination"
    ]
  },
  {
    id: "rec-security-iam-1",
    title: "DevSecOps Mastery: Automating Zero-Trust Secret Scanning & Least Privilege in CI/CD",
    category: "Cybersecurity",
    creator: "@defensive_dev",
    duration: "0:57",
    difficulty: "Intermediate",
    qualityScore: 9.6,
    isHype: false,
    pedagogicalFocus: "Pre-commit Git hooks (TruffleHog), ephemeral OIDC credentials for GitHub Actions, and automated AWS IAM boundary policies.",
    tags: ["#cybersecurity", "#devsecops", "#cloudsecurity", "#infosec", "#cicd"],
    suitableFor: ["Cybersecurity", "DevSecOps", "Cloud Security", "Infrastructure Hygiene"],
    previewText: "How modern engineering teams enforce zero hardcoded secrets using automated pre-commit scanning and vault injection.",
    curriculumTakeaways: [
      "Entropy-based regex scanning in automated CI gates",
      "Ephemeral OIDC short-lived session authentication",
      "Implementing IAM least-privilege permission boundaries"
    ]
  },
  {
    id: "rec-cloud-finops-1",
    title: "Architecting Cost-Resilient Cloud Systems: Terraform Auto-Tear-Down & Spot Fleet Strategies",
    category: "Cloud",
    creator: "@cloud_architect_hq",
    duration: "0:55",
    difficulty: "Intermediate",
    qualityScore: 9.5,
    isHype: false,
    pedagogicalFocus: "AWS Auto Scaling Spot fleets, automated CloudWatch billing alarms with Lambda shutdown hooks, and Terraform state best practices.",
    tags: ["#cloud", "#aws", "#terraform", "#finops", "#devops"],
    suitableFor: ["Cloud", "DevOps", "Infrastructure as Code", "FinOps & Governance"],
    previewText: "Save 70% on AWS staging environments with automated ephemeral teardown scripts and Spot instance failovers.",
    curriculumTakeaways: [
      "Spot instance interruption handling with graceful drain",
      "Programmatic CloudWatch budget anomaly triggers",
      "Declarative environment provisioning and automatic pruning"
    ]
  },
  {
    id: "rec-compound-swe-system-design",
    title: "System Design for Aspiring SWEs: Designing a Resilient URL Shortener & Distributed Cache",
    category: "HLD",
    creator: "@architect_digest",
    duration: "1:00",
    difficulty: "Intermediate",
    qualityScore: 9.9,
    isHype: false,
    pedagogicalFocus: "Base62 encoding, distributed ID generation (Snowflake), Redis caching strategies (Cache-Aside, Write-Through), and load balancing.",
    tags: ["#systemdesign", "#hld", "#swe", "#softwareengineering", "#backend"],
    suitableFor: ["Compound Multi-Reel SWE Trap", "Software Engineering", "High-Throughput Systems", "Java"],
    previewText: "The master blueprint connecting programming fundamentals, interview problem-solving, and production cloud architecture."
  }
];

export const HYPE_CLICKBAIT_EXAMPLES = [
  {
    title: "10 AI Tools that Will Make You a Millionaire by Tomorrow Without Coding",
    reasonPruned: "Low pedagogical value, deceptive get-rich quick promise, zero engineering foundation.",
    hypeScore: 0.98
  },
  {
    title: "Learn Java in 10 Minutes: While Loops and If Statements for Absolute Noobs",
    reasonPruned: "Superficial keyword-matching trap, redundant basic syntax tutorial ignoring user's real career/system intent.",
    hypeScore: 0.85
  },
  {
    title: "Coding is DEAD! Why Software Engineers will be 100% Replaced in 2 Weeks",
    reasonPruned: "Sensationalist alarmism, scientifically unfounded, zero actionable educational takeaway.",
    hypeScore: 0.99
  }
];
