
export interface BusinessIdea {
  idea: string;
  marketInsight: string;
  corePrinciple: string;
  story: string;
  sources?: {
    title: string;
    uri: string;
  }[];
}