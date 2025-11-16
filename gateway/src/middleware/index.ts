import { type Request, type Response, type NextFunction } from 'express';


export function getAuthHeaders(req: Request): Record<string, string> {
  const headers: Record<string, string> = {};
  
  if (req.headers.authorization) {
    headers['Authorization'] = req.headers.authorization;
  }
  
  return headers;
}

export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}