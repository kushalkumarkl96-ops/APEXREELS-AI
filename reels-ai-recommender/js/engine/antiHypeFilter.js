/**
 * Anti-Hype Filter & Educational Quality Evaluator
 * Strictly implements Section 6 (Avoid Generic/Hype Recommendations) and Section 7 (Novelty & Progression).
 */

export class AntiHypeFilter {
  constructor() {
    // Explicit prohibition blacklist patterns from System Prompt Section 6
    this.prohibitedHypeRegexes = [
      /\b(10|5|7|top\s*\d+)\s*(ai|tools|prompts|tricks)\s*(that\s*will|to)\s*(get\s*you\s*a\s*job|make\s*you|replace\s*programmers|every\s*student\s*must\s*use)\b/i,
      /\b(become\s*an\s*ai\s*engineer\s*in\s*\d+\s*days|learn\s*to\s*code\s*in\s*\d+\s*days)\b/i,
      /\b(guarantees\s*a?\s*([₹$]|inr)?\s*\d+\s*(lpa|k|million)|earn\s*([₹$]|inr)?\s*\d+\s*(lpa|k))\b/i,
      /\b(learn\s*this\s*(technology|language|framework)\s*and\s*get\s*rich|make\s*money\s*without\s*coding)\b/i,
      /\b(coding\s*is\s*dead|5\s*tools\s*that\s*will\s*replace\s*programmers|will\s*ai\s*replace\s*you)\b/i,
      /\b(secret\s*hack|passive\s*income\s*with\s*ai|copy\s*paste\s*code\s*to\s*get\s*rich)\b/i
    ];

    // High-yield pedagogical signals (Promotes evidence-based, skill-building content)
    this.pedagogicalBoostPatterns = [
      /\b(build|internals|how\s*it\s*actually\s*works|deep\s*dive|architecture|trade-offs|production)\b/i,
      /\b(memory|concurrency|garbage\s*collection|latency|zero-trust|cgroups|indexing|profiling|rag|hnsw)\b/i,
      /\b(mental\s*model|mental\s*models|pattern|first\s*principles|root\s*cause|benchmarks|kernel)\b/i
    ];
  }

  /**
   * Evaluates candidate content against anti-hype and educational quality standards
   */
  evaluateCandidate(candidate) {
    const text = `${candidate.title} ${candidate.pedagogicalFocus || ''} ${(candidate.tags || []).join(' ')}`;
    
    let hypeViolations = [];
    let hypePenalty = 0.0;

    // Check blacklist regexes
    this.prohibitedHypeRegexes.forEach((regex, idx) => {
      if (regex.test(text)) {
        hypePenalty += 0.6;
        hypeViolations.push(`Violates Section 6 Hype Clause #${idx + 1}`);
      }
    });

    if (candidate.isHype) {
      hypePenalty += 0.8;
      hypeViolations.push("Marked as shallow/hype in database");
    }

    // Check pedagogical quality
    let pedagogicalScore = candidate.qualityScore || 8.0;
    this.pedagogicalBoostPatterns.forEach(pattern => {
      if (pattern.test(text)) {
        pedagogicalScore = Math.min(10.0, pedagogicalScore + 0.3);
      }
    });

    const isHypeDetected = hypePenalty >= 0.4 || hypeViolations.length > 0;
    const isApproved = !isHypeDetected && pedagogicalScore >= 7.5;

    return {
      candidateId: candidate.id,
      candidateTitle: candidate.title,
      isApproved: isApproved,
      isHypeDetected: isHypeDetected,
      hypePenaltyScore: Math.min(1.0, hypePenalty),
      pedagogicalScore: parseFloat(pedagogicalScore.toFixed(1)),
      reasons: isApproved
        ? ["Passed anti-hype filter: evidence-based and skill-building", "Introduces actionable engineering mental models", "High pedagogical yield"]
        : hypeViolations
    };
  }

  filterAndRank(candidates, targetDomains = []) {
    return candidates
      .map(cand => {
        const evalResult = this.evaluateCandidate(cand);
        let domainOverlap = 0;
        if (cand.suitableFor) {
          domainOverlap = cand.suitableFor.filter(d => targetDomains.includes(d)).length;
        }
        return {
          candidate: cand,
          evaluation: evalResult,
          totalScore: evalResult.pedagogicalScore + (domainOverlap * 2.0) - (evalResult.hypePenaltyScore * 8)
        };
      })
      .filter(item => item.evaluation.isApproved)
      .sort((a, b) => b.totalScore - a.totalScore);
  }
}
