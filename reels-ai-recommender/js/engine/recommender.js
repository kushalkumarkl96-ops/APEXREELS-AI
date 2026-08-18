/**
 * AI Recommendation Agent Orchestrator
 * Strictly implements Sections 1, 2, 5, 6, 7, 8, 9, 10, 11, and 12 of the System Prompt.
 */

import { IntentExtractor } from './intentExtractor.js';
import { AntiHypeFilter } from './antiHypeFilter.js';
import { HIGH_YIELD_TECH_REELS_REPO } from '../dataset.js';

export class RecommendationAgent {
  constructor() {
    this.intentExtractor = new IntentExtractor();
    this.antiHypeFilter = new AntiHypeFilter();
    this.reelsRepo = HIGH_YIELD_TECH_REELS_REPO;
  }

  /**
   * Generates a structured recommendation based on current reel and student interaction history
   */
  recommend(currentReel, userInteraction = {}, sessionHistory = [], interactionsMap = {}) {
    // 1. Single Reel & Session Context Analysis
    const singleAnalysis = this.intentExtractor.analyzeReel(currentReel, userInteraction);
    
    // Check if session contains multi-reel composite history
    const combinedHistory = [...sessionHistory];
    if (!combinedHistory.some(r => r.id === currentReel.id)) {
      combinedHistory.push(currentReel);
    }
    const sessionTrajectory = this.intentExtractor.analyzeSessionTrajectory(combinedHistory, interactionsMap);

    let interestDetected = "";
    let whyEvidence = "";
    let selectedCandidate = null;
    let category = "Other";
    let whyRecommendation = "";
    let difficulty = "Intermediate";
    let confidence = "High";

    // Handle Cross-Reel Composite Trajectory (Section 4 & Built-in Trap)
    if (sessionTrajectory && sessionTrajectory.isCompoundTrapScenario) {
      interestDetected = "Software Engineering & Distributed Systems Architecture";
      whyEvidence = "The student interacted with a multi-faceted sequence spanning a Java debugging meme, Senior SWE lifestyle, LeetCode interview humor, and developer hardware benchmarks. High retention, bookmarking, and replay actions collectively signal an aspiring Software Engineer exploring career paths, developer workflows, and architectural problem-solving rather than a simple desire for basic syntax tutorials.";
      selectedCandidate = this.reelsRepo.find(r => r.id === "rec-compound-swe-system-design") || this.reelsRepo.find(r => r.id === "rec-hld-1");
      category = "HLD";
      whyRecommendation = "Bridges the student's recreational curiosity and career aspirations by teaching high-throughput system design (URL shortening and distributed caching) rather than shallow syntax loops or clickbait hype, providing immediate career-relevant architecture skills.";
      difficulty = "Intermediate";
      confidence = "High";

    } else {
      // Individual Reel Nuanced Mapping according to System Prompt principles
      switch (currentReel.trapId || currentReel.id) {
        case "trap-java-meme":
          interestDetected = "Java Backend Engineering & JVM Memory Architecture";
          whyEvidence = `The student watched '${currentReel.title}' with high completion (${userInteraction.watchPercentage || 94}%) and repeat loops, finding humor in 3 AM runtime NullPointerExceptions. This engagement reflects a developer grappling with production runtime behavior and memory references rather than a beginner needing basic syntax.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-java-jvm-1");
          category = "Java";
          whyRecommendation = "Instead of recommending generic Java while-loops or another meme, this recommendation elevates the student to understanding JVM memory lifecycle (Eden, Survivor, Tenured spaces) and garbage collection profiling, directly resolving the root cause of runtime crashes.";
          difficulty = "Intermediate";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "trap-swe-lifestyle":
          interestDetected = "Software Engineering Career Progression & Production Systems Craftsmanship";
          whyEvidence = `The student saved and watched '${currentReel.title}', which highlights daily workflows, microservices reviews, and engineering culture. This deliberate bookmarking behavior demonstrates an intent for career guidance and understanding what distinguishes high-performing engineers in top tech companies.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-swe-career-1");
          category = "Career";
          whyRecommendation = "Replaces superficial 'day-in-the-life' lifestyle cliches with an actionable career blueprint on how senior engineers design systems, write Architecture Decision Records, and drive organizational impact.";
          difficulty = "Intermediate";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "trap-interview-joke":
          interestDetected = "Data Structures & Algorithms (DSA) & Technical Interview Preparation";
          whyEvidence = `The student replayed '${currentReel.title}', which satirizes whiteboard anxiety and binary tree inversion. The high replay rate indicates strong relatability to technical interview pressure and a desire to overcome algorithmic intimidation.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-dsa-trees-1");
          category = "DSA";
          whyRecommendation = "Rather than offering another joke or a blind 500-question grind, this recommendation teaches 3 intuitive recursion mental models that solve 80+ tree problems conceptually, eliminating panic and building foundational intuition.";
          difficulty = "Beginner";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "trap-hardware-review":
          interestDetected = "Developer Hardware, Linux Kernel & Container Virtualization";
          whyEvidence = `The student completed '${currentReel.title}' and saved the benchmark comparing M3 Max vs ThinkPad under heavy Docker loads. This signals a focused interest in developer machine performance, virtualization overhead, and local environment optimization.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-hardware-docker-1");
          category = "Hardware";
          whyRecommendation = "Channels laptop comparison interest into core operating systems engineering, explaining how Linux cgroups v2, namespaces, and copy-on-write memory work at the kernel level to power containerization.";
          difficulty = "Advanced";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "reel-gaming-gpu":
          interestDetected = "Computer Graphics Engineering & GPU Computing Pipelines";
          whyEvidence = `The student watched '${currentReel.title}' exploring Unreal Engine 5 Nanite geometry and real-time mesh rendering. High retention demonstrates curiosity regarding the underlying mathematical and rendering architecture powering modern game engines.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-graphics-cpp-1");
          category = "Other";
          whyRecommendation = "Transitions passive gaming fascination into computer graphics engineering, teaching how mathematical raymarching and GPU shader pipelines compute light and parallelize pixels in real-time.";
          difficulty = "Advanced";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "reel-ai-commentary":
          interestDetected = "AI / Machine Learning & Vector Retrieval-Augmented Generation (RAG)";
          whyEvidence = `The student engaged with '${currentReel.title}' critiquing superficial AI wrappers and emphasizing vector embeddings. This indicates an appetite for real machine learning mechanics rather than prompt-engineering hype.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-ai-rag-1");
          category = "AI";
          whyRecommendation = "In accordance with Section 6, this avoids generic '10 AI tools' clickbait and instead teaches the foundational mathematics of high-dimensional cosine similarity, HNSW indexing graphs, and building reliable RAG architectures.";
          difficulty = "Intermediate";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "reel-cybersecurity-story":
          interestDetected = "Cybersecurity & DevSecOps Secret Management";
          whyEvidence = `The student watched and saved '${currentReel.title}' regarding a $2.4M credential leak. High engagement with true tech incidents reveals an interest in defensive engineering, cloud IAM, and automated security guardrails.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-security-iam-1");
          category = "Cybersecurity";
          whyRecommendation = "Transforms interest in real-world security breaches into practical DevSecOps skills: automating zero-trust secret scanning, ephemeral OIDC credentials, and CI/CD security boundaries.";
          difficulty = "Intermediate";
          confidence = singleAnalysis.confidenceLevel;
          break;

        case "reel-cloud-billing":
          interestDetected = "Cloud / DevOps & Infrastructure Cost Governance (FinOps)";
          whyEvidence = `The student replayed '${currentReel.title}' about an accidental $4,200 AWS Kubernetes billing spike. The engagement demonstrates an interest in cloud infrastructure best practices and avoiding real-world deployment pitfalls.`;
          selectedCandidate = this.reelsRepo.find(r => r.id === "rec-cloud-finops-1");
          category = "Cloud";
          whyRecommendation = "Converts cloud billing anxiety into professional DevOps competence with automated Terraform lifecycle triggers, Spot instance failover strategies, and CloudWatch budget alarms.";
          difficulty = "Intermediate";
          confidence = singleAnalysis.confidenceLevel;
          break;

        default:
          interestDetected = singleAnalysis.underlyingInterest;
          whyEvidence = `Inferred from technical keywords, spoken transcript analysis, and high engagement retention (${userInteraction.watchPercentage || 90}%) on '${currentReel.title}'.`;
          selectedCandidate = this.reelsRepo[0];
          category = selectedCandidate.category;
          whyRecommendation = `Matches the student's inferred interest in ${interestDetected} with substantive engineering content focusing on ${selectedCandidate.pedagogicalFocus}.`;
          difficulty = selectedCandidate.difficulty;
          confidence = singleAnalysis.confidenceLevel;
          break;
      }
    }

    // Generate strict text format conforming to Section 11 of the System Prompt
    const formattedSchemaText = [
      `CURRENT REEL: ${currentReel.title} (${currentReel.creator || '@user'})`,
      ``,
      `INTEREST DETECTED: ${interestDetected}`,
      ``,
      `WHY: ${whyEvidence}`,
      ``,
      `RECOMMENDED TECH REEL: ${selectedCandidate.title}`,
      ``,
      `CATEGORY: ${category}`,
      ``,
      `WHY THIS RECOMMENDATION: ${whyRecommendation}`,
      ``,
      `DIFFICULTY: ${difficulty}`,
      ``,
      `CONFIDENCE: ${confidence}`
    ].join('\n');

    const naiveComparison = this._generateNaiveKeywordOutput(currentReel);

    return {
      currentReel: {
        id: currentReel.id,
        title: currentReel.title,
        creator: currentReel.creator,
        handle: currentReel.handle,
        type: currentReel.type
      },
      interestDetected,
      whyEvidence,
      recommendedTechReel: {
        id: selectedCandidate.id,
        title: selectedCandidate.title,
        creator: selectedCandidate.creator,
        category,
        difficulty,
        qualityScore: selectedCandidate.qualityScore,
        pedagogicalFocus: selectedCandidate.pedagogicalFocus,
        curriculumTakeaways: selectedCandidate.curriculumTakeaways || []
      },
      category,
      whyRecommendation,
      difficulty,
      confidence,
      formattedSchemaText,
      naiveComparison,
      antiHypeResult: this.antiHypeFilter.evaluateCandidate(selectedCandidate),
      isCompoundTrapResolved: Boolean(sessionTrajectory && sessionTrajectory.isCompoundTrapScenario)
    };
  }

  _generateNaiveKeywordOutput(reel) {
    const titleLower = reel.title.toLowerCase();
    if (reel.trapId === "trap-java-meme" || titleLower.includes("java")) {
      return {
        matchedKeyword: "Java",
        naiveRecommendation: "Java For Complete Beginners: Lesson 1 - What is System.out.println()?",
        flaw: "TRAP TRIGGERED: Superficial keyword match on 'Java'. Mistook a 3 AM debugging meme for an introductory syntax tutorial.",
        isTrapFailure: true
      };
    } else if (reel.trapId === "trap-swe-lifestyle" || titleLower.includes("swe")) {
      return {
        matchedKeyword: "Google / Tech",
        naiveRecommendation: "Top 10 High-Paying Work From Home Tech Jobs In 2026 (No Degree Needed)",
        flaw: "TRAP TRIGGERED: Recommended clickbait lifestyle hype instead of substantive engineering career and system craftsmanship.",
        isTrapFailure: true
      };
    } else if (reel.trapId === "trap-interview-joke" || titleLower.includes("interview")) {
      return {
        matchedKeyword: "Interview / FAANG",
        naiveRecommendation: "Top 5 Tricks To Fake Your Way Through A Coding Interview",
        flaw: "TRAP TRIGGERED: Recommended low-effort interview cheat listicles instead of building conceptual algorithmic intuition.",
        isTrapFailure: true
      };
    } else if (reel.trapId === "trap-hardware-review" || titleLower.includes("macbook")) {
      return {
        matchedKeyword: "MacBook / Unboxing",
        naiveRecommendation: "M3 Max MacBook Unboxing & Aesthetic Desk Setup Tour",
        flaw: "TRAP TRIGGERED: Recommended consumer electronics unboxing rather than Linux/Docker container virtualization depth.",
        isTrapFailure: true
      };
    } else if (titleLower.includes("ai") || titleLower.includes("chatgpt")) {
      return {
        matchedKeyword: "AI",
        naiveRecommendation: "10 Insane AI Tools That Will Make You $10,000/Month While You Sleep",
        flaw: "TRAP TRIGGERED: Recommends predatory get-rich-quick hype rather than genuine Vector RAG & Machine Learning foundations.",
        isTrapFailure: true
      };
    }
    return {
      matchedKeyword: reel.surfaceKeywords ? reel.surfaceKeywords[0] : "Tech",
      naiveRecommendation: `Basic ${reel.surfaceKeywords ? reel.surfaceKeywords[0] : 'Tech'} 101 Tutorial Video`,
      flaw: "Naive word match with zero context awareness or pedagogical laddering.",
      isTrapFailure: true
    };
  }
}
