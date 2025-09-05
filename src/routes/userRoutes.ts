import { Router } from "express";
import { getAllUsers, getUsersByRole, getUsersWithPosts } from "../handlers";

/**
 * Creates and configures user routes
 * @returns Router with user endpoints configured
 */
export const createUserRoutes = (): Router => {
  const router = Router();

  // Step 1: GET /users - Get all user summaries
  router.get("/", getAllUsers);

  // Step 2: GET /users/by-role - Get filtered user summaries by role
  router.get("/by-role", getUsersByRole);

  // Step 3: GET /users/with-posts - Get users with their posts
  router.get("/with-posts", getUsersWithPosts);

  return router;
};
