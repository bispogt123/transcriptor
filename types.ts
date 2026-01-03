
export enum ServiceType {
  TRANSCRIPTION = 'transcription',
  IMAGE_ENHANCEMENT = 'image_enhancement',
  VIDEO_ENHANCEMENT = 'video_enhancement'
}

export interface ProcessingResult {
  id: string;
  type: ServiceType;
  fileName: string;
  timestamp: number;
  content?: string; // For transcriptions
  mediaUrl?: string; // For images/videos
}

export interface Stats {
  transcriptions: number;
  enhancements: number;
}
