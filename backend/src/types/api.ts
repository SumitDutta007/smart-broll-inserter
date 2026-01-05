export interface UploadResponse {
  videoId: string;
}

export interface GenerateResponse {
  success: boolean;
}

export interface StatusResponse {
  status: "idle" | "processing" | "done" | "error";
  progress?: number;
  message?: string;
}
