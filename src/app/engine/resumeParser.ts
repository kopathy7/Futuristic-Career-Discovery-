import { allDomains } from "../data";
import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";

/* ---------------- PDF WORKER SETUP (VITE + pdfjs v4 FIX) ---------------- */

// 👇 This is the correct worker setup for pdfjs v4 + Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

/* ---------------- SKILL COLLECTION ---------------- */

function getAllKnownSkills(): Map<string, string> {
  const skillMap = new Map<string, string>();

  for (const domain of Object.values(allDomains)) {
    for (const skill of domain.skills) {
      skillMap.set(skill.toLowerCase(), skill);
    }
  }

  return skillMap;
}

/* ---------------- PDF TEXT EXTRACTION ---------------- */

async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const pageText = content.items
      .map((item: any) => item.str)
      .join(" ");

    fullText += pageText + " ";
  }

  return fullText;
}

/* ---------------- DOCX TEXT EXTRACTION ---------------- */

async function extractTextFromDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

/* ---------------- SKILL MATCHING ---------------- */

function matchSkills(text: string, knownSkills: Map<string, string>): string[] {
  const textLower = text.toLowerCase();
  const matched: string[] = [];

  for (const [skillLower, skillOriginal] of knownSkills) {
    if (skillLower.includes("/") || skillLower.includes(" ")) {
      if (textLower.includes(skillLower)) {
        matched.push(skillOriginal);
      }
    } else {
      const regex = new RegExp(`\\b${escapeRegex(skillLower)}\\b`, "i");
      if (regex.test(textLower)) {
        matched.push(skillOriginal);
      }
    }
  }

  return [...new Set(matched)];
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ---------------- DOMAIN DETECTION ---------------- */

function detectDomainFromSkills(matchedSkills: string[]): string | null {
  const domainScores: Record<string, number> = {};

  for (const [domainId, domain] of Object.entries(allDomains)) {
    const domainSkillsLower = domain.skills.map((s) => s.toLowerCase());

    let count = 0;
    for (const skill of matchedSkills) {
      if (domainSkillsLower.includes(skill.toLowerCase())) {
        count++;
      }
    }

    domainScores[domainId] = count;
  }

  let bestDomain: string | null = null;
  let bestCount = 0;

  for (const [domainId, count] of Object.entries(domainScores)) {
    if (count > bestCount) {
      bestCount = count;
      bestDomain = domainId;
    }
  }

  if (bestCount < 2) return null;

  return bestDomain;
}

/* ---------------- EXPERIENCE DETECTION ---------------- */

function detectExperience(text: string): string {
  const textLower = text.toLowerCase();

  const yearsMatch = textLower.match(
    /(\d+)\+?\s*(years?|yrs?)\s*(of)?\s*(experience|exp)/
  );

  if (yearsMatch) {
    const years = parseInt(yearsMatch[1]);

    if (years >= 10) return "expert";
    if (years >= 5) return "advanced";
    if (years >= 2) return "intermediate";
    return "beginner";
  }

  if (/\b(senior|lead|principal|director|vp|cto|ceo)\b/i.test(text))
    return "advanced";

  if (
    /\b(junior|intern|trainee|entry[-\s]?level|fresher|graduate)\b/i.test(text)
  )
    return "beginner";

  if (/\b(mid[-\s]?level|associate|analyst)\b/i.test(text))
    return "intermediate";

  return "intermediate";
}

/* ---------------- RETURN TYPE ---------------- */

export interface ResumeParseResult {
  skills: string[];
  experience: string;
  suggestedDomain: string | null;
  rawTextLength: number;
  confidence: number;
}

/* ---------------- MAIN FUNCTION ---------------- */

export async function parseResume(
  file: File
): Promise<ResumeParseResult> {
  let text = "";

  const fileName = file.name.toLowerCase();

  if (fileName.endsWith(".pdf")) {
    text = await extractTextFromPDF(file);
  } else if (fileName.endsWith(".docx") || fileName.endsWith(".doc")) {
    text = await extractTextFromDOCX(file);
  } else {
    text = await file.text();
  }

  const knownSkills = getAllKnownSkills();
  const skills = matchSkills(text, knownSkills);
  const experience = detectExperience(text);
  const suggestedDomain = detectDomainFromSkills(skills);

  const confidence =
    knownSkills.size > 0
      ? Number((skills.length / knownSkills.size).toFixed(2))
      : 0;

  return {
    skills,
    experience,
    suggestedDomain,
    rawTextLength: text.length,
    confidence,
  };
}