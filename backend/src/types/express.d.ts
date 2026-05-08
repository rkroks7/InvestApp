import User from "../Models/User"; // adjust path if needed

declare global {
  namespace Express {
    interface Request {
      User?: any; // keep 'any' for now to avoid type conflicts
    }
  }
}

export {};