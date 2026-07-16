declare module 'dotenv/config';

declare module 'path' {
  export function join(...paths: string[]): string;
}

declare module 'pg' {
  export class Pool {
    constructor(config?: { connectionString?: string });
    query(sql: string, params?: unknown[]): Promise<{ rows: any[] }>;
  }
}

declare module 'express' {
  export interface Request {
    body: any;
  }

  export interface Response {
    json(body: unknown): Response;
    status(code: number): Response;
    sendFile(path: string): void;
  }

  type Handler = (request: Request, response: Response) => void | Promise<void>;
  type ErrorHandler = (error: unknown, request: Request, response: Response, next: () => void) => void;

  interface ExpressApp {
    use(handler: Handler | ErrorHandler): void;
    use(path: string, handler: Handler): void;
    get(path: string, handler: Handler): void;
    post(path: string, handler: Handler): void;
    listen(port: number, callback?: () => void): void;
  }

  interface ExpressFactory {
    (): ExpressApp;
    json(): Handler;
    static(path: string): Handler;
  }

  const express: ExpressFactory;
  export default express;
}

declare const __dirname: string;
declare const process: {
  env: Record<string, string | undefined>;
  exit(code?: number): never;
};
