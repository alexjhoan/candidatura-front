// Mock Data Structures
export interface Route1Data {
  id: string;
  sourceType: 'website' | 'manual';
  recommended?: boolean;
}

export interface Route2Question {
  id: string;
  questionKey: string; // Refers to i18n key like 'question1Title'
  descKey: string;
  options: { id: string; labelKey: string }[];
  multiple: boolean;
}

const mockQuestions: Route2Question[] = [
  {
    id: 'q1',
    questionKey: 'question1Title',
    descKey: 'question1Desc',
    multiple: true,
    options: [
      { id: '1', labelKey: 'q1Option1' },
      { id: '2', labelKey: 'q1Option2' },
      { id: '3', labelKey: 'q1Option3' },
      { id: '4', labelKey: 'q1Option4' },
      { id: '5', labelKey: 'q1Option5' },
    ],
  },
  {
    id: 'q2',
    questionKey: 'question2Title',
    descKey: 'question2Desc',
    multiple: true,
    options: [
      { id: '1', labelKey: 'q2Option1' },
      { id: '2', labelKey: 'q2Option2' },
      { id: '3', labelKey: 'q2Option3' },
      { id: '4', labelKey: 'q2Option4' },
      { id: '5', labelKey: 'q2Option5' },
      { id: '6', labelKey: 'q2Option6' },
      { id: '7', labelKey: 'q2Option7' },
      { id: '8', labelKey: 'q2Option8' },
    ],
  },
];

export interface AnalysisResult {
  performanceGrade: {
    score: number;
    grade: string;
  };
  pageSize: string;
  loadTime: string;
  requests: number;
}

const mockAnalysisResult: AnalysisResult = {
  performanceGrade: {
    score: 85,
    grade: 'B',
  },
  pageSize: '1.2 MB',
  loadTime: '1.5 s',
  requests: 42,
};

// Async simulation services
export const fetchRoute1Data = async (): Promise<Route1Data[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'opt1', sourceType: 'website', recommended: true },
        { id: 'opt2', sourceType: 'manual', recommended: false },
      ]);
    }, 800);
  });
};

export const simulateAnalysis = async (url: string): Promise<AnalysisResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAnalysisResult);
    }, 3000); // 3 seconds to feel like "analyzing"
  });
};

export const fetchRoute2Questions = async (): Promise<Route2Question[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockQuestions);
    }, 1200);
  });
};
