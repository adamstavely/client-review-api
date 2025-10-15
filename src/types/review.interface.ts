export interface ReviewDocument {
  id: string;
  filename: string;
  s3Key: string;
  passwordHash?: string;
  createdAt: Date;
  expiresAt: Date;
  expired: boolean;
  extended: boolean;
  versions: Array<{
    id: string;
    label: string;
    s3Key: string;
  }>;
}
