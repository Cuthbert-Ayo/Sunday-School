
export interface Lesson {
  id: number;
  year: number;
  quarter: number;
  week: number;
  title: string;
  date: string;
  bibleTexts: string[];
  memoryVerse: {
    verse: string;
    reference: string;
  };
  introduction: string;
  outline: { title: string; points: string[] }[];
  discussionQuestions: string[];
  conclusion: string;
}

export interface Quarter {
  quarter: number;
  lessons: Lesson[];
}

export interface Year {
  year: number;
  quarters: Quarter[];
}

export type Screen = 'home' | 'lessons' | 'lessonDetail' | 'bookmarks' | 'settings' | 'admin' | 'editLesson';

export interface NavigationState {
    screen: Screen;
    params?: Record<string, any>;
}
