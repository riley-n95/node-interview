import { Router, Request, Response, NextFunction } from "express";
import { healthCheck } from "../handlers";
import { createUserRoutes } from "./userRoutes";

// Async error wrapper for routes
const asyncHandler =
  (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

/**
 * Creates and configures all application routes
 * @returns Router with all endpoints configured
 */
export const createRoutes = (): Router => {
  const router = Router();

  // Health check endpoint
  router.get("/health", asyncHandler(healthCheck));

  // User routes
  router.use("/users", createUserRoutes());

  return router;
};

export { createUserRoutes } from "./userRoutes";
