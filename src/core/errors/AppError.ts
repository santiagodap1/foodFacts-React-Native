export type AppErrorCode = 'NETWORK' | 'NOT_FOUND' | 'UNKNOWN';

export class AppError extends Error {
  code: AppErrorCode;
  status?: number;

  constructor(message: string, code: AppErrorCode = 'UNKNOWN', status?: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}
