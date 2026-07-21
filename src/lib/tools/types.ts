import type { ComponentType } from "react";

export type ToolCategory =
  | "encoding"
  | "json"
  | "jwt"
  | "text"
  | "dates"
  | "security"
  | "colors"
  | "generators";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolContent {
  intro: string;
  howItWorks: string[];
  faq: FaqItem[];
}

export interface ToolMeta {
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  keywords: string[];
  content: ToolContent;
  relatedSlugs: string[];
}

export interface ToolEntry {
  meta: ToolMeta;
  Component: ComponentType;
}

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  encoding: "Encoding",
  json: "JSON",
  jwt: "JWT",
  text: "Text",
  dates: "Dates & Time",
  security: "Security",
  colors: "Colors",
  generators: "Generators",
};
