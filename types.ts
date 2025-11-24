export enum SlideLayout {
  TITLE = 'TITLE',
  BULLETS_RIGHT_IMG = 'BULLETS_RIGHT_IMG',
  BULLETS_LEFT_IMG = 'BULLETS_LEFT_IMG',
  CENTERED_CONTENT = 'CENTERED_CONTENT',
  TWO_COLUMNS = 'TWO_COLUMNS',
  PROCESS_FLOW = 'PROCESS_FLOW',
  METRICS = 'METRICS',
}

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  layout: SlideLayout;
  content: string[];
  imageSrc?: string;
  imageCaption?: string;
  speakerNotes: string;
  metrics?: { label: string; value: string; desc: string }[];
}