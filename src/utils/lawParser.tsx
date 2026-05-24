import React from "react";
import { legislationDB, LawItem } from "../data/legislation";
import LawTooltip from "../components/LawTooltip";
import { Language } from "../types";

interface MatchInterval {
  start: number;
  end: number;
  matchedText: string;
  law: LawItem;
}

/**
 * Searches the given text for references to Kyrgyz Republic legislation from
 * our database and wraps them in a interactive hoverable LawTooltip component.
 * 
 * @param text The plain text to analyze.
 * @param lang The active platform language.
 * @returns React nodes containing a blend of raw text segments and rich LawTooltips.
 */
export function parseTextWithLaws(text: string, lang: Language): React.ReactNode {
  if (!text) return "";

  const matches: MatchInterval[] = [];

  // Retrieve matches for all known laws
  for (const law of legislationDB) {
    // Force reset of regex index
    law.pattern.lastIndex = 0;
    
    // We clone the regex to avoid side-effects across parallel parses
    const regexClone = new RegExp(law.pattern.source, law.pattern.flags);
    
    let match;
    while ((match = regexClone.exec(text)) !== null) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
        matchedText: match[0],
        law
      });
      
      if (!regexClone.global) {
        break;
      }
      
      // Safety check for empty matches to prevent infinite loops
      if (match[0].length === 0) {
        regexClone.lastIndex++;
      }
    }
  }

  if (matches.length === 0) {
    return text;
  }

  // Sort matches by starting index, prioritizing longer matches if start index is identical
  matches.sort((a, b) => {
    if (a.start !== b.start) {
      return a.start - b.start;
    }
    return (b.end - b.start) - (a.end - a.start);
  });

  // Filter out overlapping matches
  const resolvedMatches: MatchInterval[] = [];
  let lastEnd = 0;

  for (const item of matches) {
    if (item.start >= lastEnd) {
      resolvedMatches.push(item);
      lastEnd = item.end;
    }
  }

  if (resolvedMatches.length === 0) {
    return text;
  }

  // Construct React content segments
  const elements: React.ReactNode[] = [];
  let currentIndex = 0;

  resolvedMatches.forEach((match, idx) => {
    // Add plain text before match
    if (match.start > currentIndex) {
      elements.push(text.slice(currentIndex, match.start));
    }

    // Add highlighted legal badge with hoverable tooltip
    elements.push(
      <LawTooltip 
        key={`law-ref-${match.law.id}-${idx}`} 
        law={match.law} 
        text={match.matchedText} 
        lang={lang} 
      />
    );

    currentIndex = match.end;
  });

  // Add remaining trailing text
  if (currentIndex < text.length) {
    elements.push(text.slice(currentIndex));
  }

  return <>{elements}</>;
}
