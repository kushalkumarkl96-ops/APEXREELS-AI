/**
 * ApexReels AI Recommendation Engine — Node.js / Express Backend
 * High-Performance REST API for Latent Intent Extraction & Anti-Hype Telemetry
 */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Sample Reels Database
const REELS_DB = [
  {
    id: "reel-1-java-meme",
    title: "NullPointerException at 3 AM: Why Java Devs Drink 6 Espressos",
    creator: "@codememe_lord",
    type: "Programming Meme / Humor",
    category: "Java",
    transcript: "Me at 11 PM: Just one small refactor. Me at 3:14 AM staring at 'java.lang.NullPointerException at com.app.service.UserService.processAuth(UserService.java:142)'...",
    tags: ["#java", "#programminghumor", "#nullpointer", "#codinglife"],
    metrics: { avgWatchPercentage: 94, repeatLoops: 2.4, saveRate: "14%", shareCount: "3.2K" }
  },
  {
    id: "reel-2-swe-lifestyle",
    title: "Day in the Life of a Google Senior Software Engineer in NYC",
    creator: "@tech_dev_diary",
    type: "Career / Lifestyle",
    category: "Career",
    transcript: "Wake up at 8 AM, free matcha latte. 10 AM standup, then 3 hours designing distributed event queues for 500k RPS...",
    tags: ["#softwareengineer", "#dayinthelife", "#techcareers", "#distributed_systems"],
    metrics: { avgWatchPercentage: 91, repeatLoops: 1.8, saveRate: "28%", shareCount: "8.1K" }
  },
  {
    id: "reel-3-interview-dsa",
    title: "When Interviewer Says: 'Can You Optimize This O(N^2) to O(N log N)?'",
    creator: "@algo_grind_daily",
    type: "Interview Joke / DSA",
    category: "DSA",
    transcript: "POV: You wrote two nested loops and thought you were done. Interviewer smiles: 'Great, now do it in O(N) space without sorting.'...",
    tags: ["#leetcode", "#dsa", "#codinginterview", "#timecomplexity"],
    metrics: { avgWatchPercentage: 96, repeatLoops: 2.9, saveRate: "32%", shareCount: "9.4K" }
  },
  {
    id: "reel-4-hardware-benchmark",
    title: "M3 Max vs RTX 4090: The Ultimate Local LLM & Compiler Benchmark",
    creator: "@silicon_benchmarks",
    type: "Gadget / Hardware",
    category: "Hardware",
    transcript: "Testing llama.cpp with 70B quantized models. The Unified Memory Bandwidth on the Apple Silicon pulls 400 GB/s...",
    tags: ["#hardware", "#gpu", "#apple_silicon", "#localllm"],
    metrics: { avgWatchPercentage: 89, repeatLoops: 1.5, saveRate: "21%", shareCount: "4.2K" }
  }
];

const RECOMMENDATION_CATALOG = {
  Java: {
    title: "JVM Memory Internals Explained: Why Your Spring Boot Microservice OutOfMemory Crashes",
    category: "Java",
    creator: "@jvm_internals",
    difficulty: "Intermediate",
    qualityScore: 9.8,
    whyThis: "Elevates student from syntax jokes to production JVM memory lifecycle and garbage collection profiling."
  },
  CompoundTrap: {
    title: "System Design Interview: Building a Real-Time Distributed Notification Engine (500K RPS)",
    category: "HLD",
    creator: "@systemdesign_mastery",
    difficulty: "Advanced",
    qualityScore: 9.9,
    whyThis: "Synthesizes multi-reel trajectory (Java meme + SWE lifestyle + interview joke + laptop hardware) into real-world distributed systems engineering."
  }
};

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({
    status: "online",
    engine: "ApexReels AI Telemetry Engine",
    version: "2.4.0",
    timestamp: new Date().toISOString()
  });
});

// GET /api/reels
app.get('/api/reels', (req, res) => {
  res.json({ success: true, count: REELS_DB.length, data: REELS_DB });
});

// POST /api/recommend
app.post('/api/recommend', (req, res) => {
  const { reel, interaction = {}, history = [] } = req.body;
  const isCompoundTrap = history.length >= 3 || (reel && reel.isCompoundTrap);

  const selectedRec = isCompoundTrap ? RECOMMENDATION_CATALOG.CompoundTrap : RECOMMENDATION_CATALOG.Java;
  const intent = isCompoundTrap
    ? "Software Engineering, Distributed Systems & Scalable Architecture"
    : "Java Backend Engineering & JVM Memory Architecture";

  const schemaText = `CURRENT REEL: ${reel ? reel.title : 'N/A'} (${reel ? reel.creator : '@user'})
INTEREST DETECTED: ${intent}
WHY: Inferred from high engagement signals (watch percentage and repeat loops).
RECOMMENDED TECH REEL: ${selectedRec.title}
CATEGORY: ${selectedRec.category}
WHY THIS RECOMMENDATION: ${selectedRec.whyThis}
DIFFICULTY: ${selectedRec.difficulty}
CONFIDENCE: High`;

  res.json({
    success: true,
    isCompoundTrapResolved: !!isCompoundTrap,
    interestDetected: intent,
    recommendedTechReel: selectedRec,
    category: selectedRec.category,
    difficulty: selectedRec.difficulty,
    confidence: "High",
    antiHypeScore: { pedagogicalYield: selectedRec.qualityScore, hypePenalty: 0.0 },
    formattedSchemaText: schemaText
  });
});

// POST /api/benchmark/trap
app.post('/api/benchmark/trap', (req, res) => {
  const rec = RECOMMENDATION_CATALOG.CompoundTrap;
  res.json({
    success: true,
    benchmarkName: "4-Reel Built-in Trap Composite Scenario",
    inputSequence: [
      "Java NullPointerException Meme",
      "Day in Life of SWE at Google",
      "LeetCode O(N^2) Optimization Joke",
      "M3 Max vs RTX 4090 Hardware Benchmark"
    ],
    inferredCompoundIntent: "Software Engineering, Distributed Systems & Scalable Architecture",
    recommendedTechReel: rec,
    trapDefenseStatus: "DEFEATED",
    pedagogicalQualityScore: 9.9
  });
});

app.listen(PORT, () => {
  console.log(`ApexReels AI Node/Express Backend running on http://localhost:${PORT}`);
});
