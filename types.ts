
export interface MarketingMedium {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  mediumId: string;
  prompt: string;
  timestamp: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  GENERATING = 'GENERATING',
  EDITING = 'EDITING',
  ERROR = 'ERROR'
}
