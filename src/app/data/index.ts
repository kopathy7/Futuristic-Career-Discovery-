import { DomainConfig } from "./types";
import { technologyDomain } from "./technology";
import { creativeDomain } from "./creative";
import { healthcareDomain } from "./healthcare";
import { businessDomain } from "./business";

export const allDomains: Record<string, DomainConfig> = {
    technology: technologyDomain,
    creative: creativeDomain,
    healthcare: healthcareDomain,
    business: businessDomain,
};

export function getDomain(domainId: string): DomainConfig | undefined {
    return allDomains[domainId];
}

export function getAllCareers() {
    return Object.values(allDomains).flatMap((d) => d.careers);
}

export function getCareerById(id: string) {
    return getAllCareers().find((c) => c.id === id);
}

export { type DomainConfig, type Career, type UserProfile, type RecommendationResult } from "./types";
