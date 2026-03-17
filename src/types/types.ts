export interface rrssOptionsTypes {
  id: number
  href: string
  icon: any
}

export interface navbarOptionsTypes {
  id: number
  option: string
  url: string
}

export interface contactUsTypes {
  full_name: string
  email: string
  message: string
  accept_policies: boolean
}

// Route 1 & 2 Specific Types
export interface Route1Data {
  id: string;
  sourceType: 'website' | 'manual';
  recommended?: boolean;
}

export interface Route2Question {
  id: string;
  questionKey: string;
  descKey: string;
  options: { id: string; labelKey: string }[];
  multiple: boolean;
}

export interface AnalysisResult {
  performanceGrade: {
    score: number;
    grade: string;
  };
  pageSize: string;
  loadTime: string;
  requests: number;
}
