import { Router, Request, Response, NextFunction } from "express";
import { getAllUsers, getUsersByRole, getUsersWithPosts } from "../handlers";

// Async error wrapper for routes
const asyncHandler =
  (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

/**
 * Creates and configures user routes
 * @returns Router with user endpoints configured
 */
export const createUserRoutes = (): Router => {
  const router = Router();

  // Step 1: GET /users - Get all user summaries
  router.get("/", asyncHandler(getAllUsers));

  // Step 2: GET /users/by-role - Get filtered user summaries by role
  router.get("/by-role", asyncHandler(getUsersByRole));

  // Step 3: GET /users/with-posts - Get users with their posts
  router.get("/with-posts", asyncHandler(getUsersWithPosts));

  return router;
};
