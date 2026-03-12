import { Career, RecommendationResult, DomainConfig } from "../data/types";

/**
 * Career Recommendation Engine
 * Computes match scores based on user skills, preferences, and experience level.
 *
 * Scoring weights:
 *  - Skill Match:      50%
 *  - Preference Match: 30%
 *  - Experience Match: 20%
 */

const SKILL_WEIGHT = 0.5;
const PREFERENCE_WEIGHT = 0.3;
const EXPERIENCE_WEIGHT = 0.2;

const experienceLevels: Record<string, number> = {
    beginner: 1,
    intermediate: 2,
    advanced: 3,
    expert: 4,
};

function computeSkillMatch(userSkills: string[], career: Career): { score: number; matched: string[]; gaps: string[] } {
    const userSkillsLower = userSkills.map((s) => s.toLowerCase());
    const matched: string[] = [];
    const gaps: string[] = [];

    for (const skill of career.requiredSkills) {
        if (userSkillsLower.includes(skill.toLowerCase())) {
            matched.push(skill);
        } else {
            gaps.push(skill);
        }
    }

    // Optional skills give bonus points
    let optionalMatched = 0;
    for (const skill of career.optionalSkills) {
        if (userSkillsLower.includes(skill.toLowerCase())) {
            optionalMatched++;
            matched.push(skill);
        }
    }

    const requiredScore = career.requiredSkills.length > 0
        ? (matched.length - optionalMatched) / career.requiredSkills.length
        : 0;

    // Optional skills can boost up to 15% extra
    const optionalBonus = career.optionalSkills.length > 0
        ? (optionalMatched / career.optionalSkills.length) * 0.15
        : 0;

    const score = Math.min(1, requiredScore + optionalBonus);

    return { score, matched, gaps };
}

function computePreferenceMatch(answers: Record<number, string>, career: Career): number {
    let totalChecks = 0;
    let matchCount = 0;

    const answerValues = Object.values(answers).map((a) => a.toLowerCase());

    // Check work style match
    if (career.workStyle.length > 0) {
        totalChecks++;
        if (career.workStyle.some((ws) => answerValues.some((a) => a.toLowerCase().includes(ws.toLowerCase()) || ws.toLowerCase().includes(a.toLowerCase())))) {
            matchCount++;
        }
    }

    // Check team style match
    if (career.teamStyle.length > 0) {
        totalChecks++;
        if (career.teamStyle.some((ts) => answerValues.some((a) => a.toLowerCase().includes(ts.toLowerCase()) || ts.toLowerCase().includes(a.toLowerCase())))) {
            matchCount++;
        }
    }

    // Check motivation match
    if (career.motivation.length > 0) {
        totalChecks++;
        if (career.motivation.some((m) => answerValues.some((a) => a.toLowerCase().includes(m.toLowerCase()) || m.toLowerCase().includes(a.toLowerCase())))) {
            matchCount++;
        }
    }

    return totalChecks > 0 ? matchCount / totalChecks : 0.5;
}

function computeExperienceMatch(userExperience: string, career: Career): number {
    const userLevel = experienceLevels[userExperience] || 1;
    const requiredLevel = experienceLevels[career.experienceMin] || 1;

    if (userLevel >= requiredLevel) {
        return 1.0;
    }

    // Partial credit for being close
    const diff = requiredLevel - userLevel;
    if (diff === 1) return 0.6;
    if (diff === 2) return 0.3;
    return 0.1;
}

export function getRecommendations(
    domain: DomainConfig,
    userSkills: string[],
    answers: Record<number, string>,
    experience: string
): RecommendationResult[] {
    const results: RecommendationResult[] = [];

    for (const career of domain.careers) {
        const skillResult = computeSkillMatch(userSkills, career);
        const preferenceScore = computePreferenceMatch(answers, career);
        const experienceScore = computeExperienceMatch(experience, career);

        const matchScore = Math.round(
            (skillResult.score * SKILL_WEIGHT +
                preferenceScore * PREFERENCE_WEIGHT +
                experienceScore * EXPERIENCE_WEIGHT) * 100
        );

        results.push({
            career,
            matchScore: Math.max(5, Math.min(99, matchScore)), // Clamp between 5-99
            skillMatch: Math.round(skillResult.score * 100),
            preferenceMatch: Math.round(preferenceScore * 100),
            experienceMatch: Math.round(experienceScore * 100),
            matchedSkills: skillResult.matched,
            skillGaps: skillResult.gaps,
        });
    }

    // Sort by match score descending
    results.sort((a, b) => b.matchScore - a.matchScore);

    return results;
}
