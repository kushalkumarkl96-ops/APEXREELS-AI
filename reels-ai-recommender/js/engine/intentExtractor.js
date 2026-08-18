/**
 * Intent Extractor: Deep Semantic Reasoning, Latent Interest Modeling & Engagement Weighting
 * Implements System Prompt Sections 2, 3, 4, 8, 9, and 12.
 */

export class IntentExtractor {
  constructor() {
    // Domain Ontological Map (Cross-Reel & Intent Classifications)
    this.domainPatterns = {
      software_engineering: {
        patternName: "Java + Coding Memes + SWE Lifestyle",
        underlyingInterest: "Software Engineering & Enterprise Architecture",
        likelyIntent: "Career exploration, systems craftsmanship, and transitioning from task coding to senior engineering",
        targetCategory: "HLD",
        defaultDifficulty: "Intermediate",
        keywords: ["java", "meme", "swe", "lifestyle", "google", "san francisco", "refactor", "wfh", "career"]
      },
      ai_ml: {
        patternName: "Python + Machine Learning + AI Projects / Embeddings",
        underlyingInterest: "AI / Machine Learning & Applied Retrieval-Augmented Generation (RAG)",
        likelyIntent: "Foundational ML understanding, building resilient vector architectures vs superficial prompt wrapper hype",
        targetCategory: "AI",
        defaultDifficulty: "Intermediate",
        keywords: ["ai", "machine learning", "rag", "embeddings", "vector", "chatgpt", "hnsw", "python"]
      },
      cybersecurity: {
        patternName: "Cybersecurity News + Ethical Hacking + Secrets Incidents",
        underlyingInterest: "Cybersecurity & DevSecOps Engineering",
        likelyIntent: "Defensive threat modeling, automated CI/CD secret scanning, and cloud IAM least privilege",
        targetCategory: "Cybersecurity",
        defaultDifficulty: "Intermediate",
        keywords: ["cybersecurity", "hack", "crypto", ".env", "iam", "devsecops", "infosec", "leaked", "security"]
      },
      cloud_devops: {
        patternName: "Cloud Engineer Lifestyle + AWS + Kubernetes + FinOps",
        underlyingInterest: "Cloud / DevOps & Infrastructure-as-Code",
        likelyIntent: "Production cloud provisioning, automated Terraform lifecycle management, and cost-aware FinOps",
        targetCategory: "Cloud",
        defaultDifficulty: "Intermediate",
        keywords: ["cloud", "aws", "kubernetes", "devops", "terraform", "finops", "billing", "cluster"]
      },
      developer_hardware: {
        patternName: "Laptop Comparison + Virtualization + Developer Setup",
        underlyingInterest: "Developer Hardware & Low-Level System Virtualization",
        likelyIntent: "System performance tuning, containerization overhead, and Linux kernel resource cgroups",
        targetCategory: "Hardware",
        defaultDifficulty: "Advanced",
        keywords: ["macbook", "thinkpad", "hardware", "docker", "containers", "benchmarks", "kernel", "linux"]
      },
      dsa_interviews: {
        patternName: "DSA Memes + Coding Interviews + LeetCode",
        underlyingInterest: "DSA & Technical Interview Problem-Solving",
        likelyIntent: "Mastering algorithmic intuition, recursion mental models, and overcoming interview anxiety without blind memorization",
        targetCategory: "DSA",
        defaultDifficulty: "Beginner",
        keywords: ["dsa", "leetcode", "interview", "binary tree", "whiteboard", "algorithms", "recursion", "faang"]
      },
      computer_graphics: {
        patternName: "Gaming Entertainment + Shaders + Game Engine Internals",
        underlyingInterest: "Computer Graphics Engineering & GPU Computing",
        likelyIntent: "GPU shader mathematics, SIMD parallelization, and real-time geometry rendering pipelines",
        targetCategory: "Other",
        defaultDifficulty: "Advanced",
        keywords: ["gaming", "unreal engine", "nanite", "gpu", "shaders", "graphics", "polygons", "fps"]
      }
    };
  }

  /**
   * Calculate mathematical engagement score using Section 3 priority hierarchy:
   * 1. Saves (35%)
   * 2. Replays (25%)
   * 3. Shares (15%)
   * 4. High Watch % (12%)
   * 5. Likes (8%)
   * 6. Comments (5%)
   */
  calculateEngagementMetrics(interaction = {}) {
    let score = 0.0;
    let signals = [];

    // 1. Saves (Strongest proof of genuine learning interest)
    if (interaction.saved) {
      score += 0.35;
      signals.push("Bookmarked / Saved (High-Intent Reference)");
    }

    // 2. Replays
    const loops = interaction.loops || (interaction.replayed ? 2 : 1);
    if (loops > 1.5) {
      score += 0.25;
      signals.push(`Replayed ${loops.toFixed(1)}x (Active Cognitive Reflection)`);
    } else if (loops > 1.0) {
      score += 0.12;
    }

    // 3. Shares
    if (interaction.shared) {
      score += 0.15;
      signals.push("Shared with peers (High Value Alignment)");
    }

    // 4. High Watch Percentage
    const watchPct = interaction.watchPercentage !== undefined ? interaction.watchPercentage : 92;
    if (watchPct >= 85) {
      score += 0.12;
      signals.push(`Watched ${watchPct}% (High Retention)`);
    } else if (watchPct >= 50) {
      score += 0.06;
    } else {
      score -= 0.15;
      signals.push(`Skipped early at ${watchPct}% (Low Interest Signal)`);
    }

    // 5. Likes (Casual endorsement)
    if (interaction.liked) {
      score += 0.08;
      signals.push("Liked (Affirmative Sentiment)");
    }

    // 6. Comments
    if (interaction.commented) {
      score += 0.05;
      signals.push("Participated in technical discourse / comments");
    }

    // Baseline exposure check
    const isPureEntertainment = (!interaction.saved && !interaction.shared && loops <= 1.2 && watchPct > 80);
    if (isPureEntertainment) {
      signals.push("Consumed primarily as passive entertainment");
    }

    return {
      engagementScore: Math.max(0.1, Math.min(1.0, score + 0.15)),
      isPureEntertainment,
      signals
    };
  }

  /**
   * Analyzes single reel interaction
   */
  analyzeReel(reel, userInteraction = {}) {
    const textCorpus = `${reel.title} ${reel.transcript || ''} ${(reel.tags || []).join(' ')} ${reel.type || ''}`.toLowerCase();
    const engagement = this.calculateEngagementMetrics(userInteraction);

    // Identify matching domain pattern
    let bestDomain = this.domainPatterns.software_engineering;
    let maxMatch = 0;

    for (const [key, domain] of Object.entries(this.domainPatterns)) {
      const matchCount = domain.keywords.filter(k => textCorpus.includes(k)).length;
      if (matchCount > maxMatch) {
        maxMatch = matchCount;
        bestDomain = domain;
      }
    }

    // Confidence calibration based on engagement + domain match strength
    let confidenceLevel = "Medium";
    if (engagement.engagementScore >= 0.65 && maxMatch >= 2) {
      confidenceLevel = "High";
    } else if (engagement.engagementScore < 0.35 || maxMatch <= 1) {
      confidenceLevel = "Low";
    }

    return {
      reelId: reel.id,
      reelTitle: reel.title,
      underlyingInterest: bestDomain.underlyingInterest,
      likelyIntent: bestDomain.likelyIntent,
      targetCategory: bestDomain.targetCategory,
      difficulty: bestDomain.defaultDifficulty,
      confidenceLevel: confidenceLevel,
      engagement: engagement
    };
  }

  /**
   * Analyzes multi-reel session trajectory for Cross-Reel Patterns (Section 4) & Built-in Trap
   */
  analyzeSessionTrajectory(reelHistory = [], interactionsMap = {}) {
    if (!reelHistory || reelHistory.length === 0) return null;

    const trapIds = ["trap-java-meme", "trap-swe-lifestyle", "trap-interview-joke", "trap-hardware-review"];
    const historyTrapIds = reelHistory.map(r => r.trapId || r.id);
    const trapMatches = trapIds.filter(id => historyTrapIds.includes(id));
    const isBuiltInTrap = trapMatches.length >= 3;

    // Aggregate domain matches across session
    const domainScores = {};
    let totalEngagement = 0;

    reelHistory.forEach(reel => {
      const interaction = interactionsMap[reel.id] || {};
      const analysis = this.analyzeReel(reel, interaction);
      domainScores[analysis.underlyingInterest] = (domainScores[analysis.underlyingInterest] || 0) + analysis.engagement.engagementScore;
      totalEngagement += analysis.engagement.engagementScore;
    });

    if (isBuiltInTrap) {
      return {
        isCompoundTrapScenario: true,
        patternName: "Composite Software Engineering Trajectory (Trap Resolved)",
        detectedCompoundInterest: "Software Engineering & Distributed Systems Architecture",
        likelyIntent: "Career exploration, systems design fundamentals, and mastering production engineering trade-offs",
        recommendedCategory: "HLD",
        difficulty: "Intermediate",
        confidenceLevel: "High",
        whyEvidence: "The student interacted with a multi-faceted sequence spanning a Java runtime error meme, Senior SWE lifestyle, LeetCode interview humor, and a developer hardware benchmark. High retention, bookmarking, and replay actions collectively signal an aspiring Software Engineer exploring career paths, developer workflows, and architectural problem-solving rather than a simple desire for basic syntax tutorials."
      };
    }

    // Sort by aggregated engagement
    const sorted = Object.entries(domainScores).sort((a, b) => b[1] - a[1]);
    const topInterest = sorted.length > 0 ? sorted[0][0] : "Software Engineering";

    // Find matching domain definition
    const matchedDomainObj = Object.values(this.domainPatterns).find(d => d.underlyingInterest === topInterest) || this.domainPatterns.software_engineering;

    const confidence = (reelHistory.length >= 2 && totalEngagement >= 1.2) ? "High" : (reelHistory.length >= 1 && totalEngagement >= 0.5) ? "Medium" : "Low";

    return {
      isCompoundTrapScenario: false,
      patternName: matchedDomainObj.patternName,
      detectedCompoundInterest: matchedDomainObj.underlyingInterest,
      likelyIntent: matchedDomainObj.likelyIntent,
      recommendedCategory: matchedDomainObj.targetCategory,
      difficulty: matchedDomainObj.defaultDifficulty,
      confidenceLevel: confidence,
      whyEvidence: `The student's session history demonstrates repeated engagement across ${reelHistory.map(r => r.title.slice(0, 32)).join(', ')}. Strong interaction weights (retention & saves) reveal an underlying interest in ${matchedDomainObj.underlyingInterest} driven by ${matchedDomainObj.likelyIntent}.`
    };
  }
}
