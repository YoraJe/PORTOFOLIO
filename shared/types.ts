/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

// UI types
export type RecruiterAnalysis = {
  achievements: string[];
  quantifiedImpact: string[];
  talkingPoints: string[];
  interviewQuestions: string[];
};

export type CardExpansionState = {
  isExpanded: boolean;
  selectedInternshipId?: number;
  expandedFrom?: DOMRect;
};
