
import { SKILLS_LIST, SECTIONS_LIST } from '../constants';

export interface AnalysisResult {
  score: number;
  identifiedSkills: string[];
  missingSections: string[];
  suggestions: string[];
}

export function analyzeResume(text: string): AnalysisResult {
  const normalizedText = text.toLowerCase();
  
// Identify Skills
  const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  const identifiedSkills = SKILLS_LIST.filter(skill => {
    const escapedSkill = escapeRegExp(skill);
    // Use a flexible boundary check that handles trailing special characters like C++ or C#
    const regex = new RegExp(`(^|\\s|[.,:/;()\\n])${escapedSkill}($|\\s|[.,:/;()\\n])`, 'i');
    return regex.test(normalizedText);
  });

  // Identify Sections
  const foundSections = SECTIONS_LIST.filter(section => 
    section.keywords.some(keyword => normalizedText.includes(keyword))
  );
  
  const missingSections = SECTIONS_LIST
    .filter(section => !foundSections.map(fs => fs.id).includes(section.id))
    .map(section => section.label);

  // Calculate Score
  // Base score 40
  // Skills: up to 30 points (3 points per skill, max 10 skills)
  // Sections: up to 30 points (6 points per present section, 5 sections total)
  let score = 40;
  score += Math.min(identifiedSkills.length * 3, 30);
  score += foundSections.length * 6;

  // Generate Suggestions
  const suggestions: string[] = [];
  if (missingSections.length > 0) {
    suggestions.push(`Add ${missingSections[0].toLowerCase()} to improve your resume structure.`);
  }
  if (identifiedSkills.length < 5) {
    suggestions.push('Include more technical skills relevant to the job role.');
  }
  if (!normalizedText.includes('%') && !normalizedText.includes('metrics')) {
    suggestions.push('Quantify achievements with measurable metrics (e.g., increased efficiency by 20%).');
  }
  if (!foundSections.find(s => s.id === 'summary')) {
    suggestions.push('Add a professional summary to highlight your key value proposition.');
  }
  if (suggestions.length === 0) {
    suggestions.push('Review your phrasing to ensure strong action verbs are used throughout.');
    suggestions.push('Tailor your skills section specifically for the job description.');
  }

  return {
    score: Math.min(score, 100),
    identifiedSkills,
    missingSections,
    suggestions: suggestions.slice(0, 3) // Top 3 suggestions
  };
}
