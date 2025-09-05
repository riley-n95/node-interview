import { Request, Response } from "express";
import * as userService from "../services";
import { ApiResponse, UserSummary, UserWithPosts } from "../types";

/**
 * Handler layer for user-related HTTP requests
 * Manages request/response lifecycle and error handling
 */

/**
 * Step 1: Handle GET /users request
 * Returns ALL user summaries with id and name only
 */
export const getAllUsers = async (
  req: Request,
  res: Response
): Promise<void> => {
  // TODO: Step 1 Handler Implementation
  // 1. Call get all users from service layer
  // 2. Create success response with ApiResponse<UserSummary[]> format
  // 3. Include data, success: true, and message
  // 4. Send with 200 status code
  // 5. In case of error, return 500 status with error response 

  throw new Error("getAllUsers handler not implemented");
};

/**
 * Step 2: Handle GET /users/by-role request
 * Returns filtered user summaries based on role query parameter
 * Query params: ?role=user|admin|moderator (required)
 */
export const getUsersByRole = async (
  req: Request,
  res: Response
): Promise<void> => {
  // TODO: Step 2 Handler Implementation
  // 1. Extract role from query parameters
  // 2. Validate role parameter exists, return 400 error if missing
  // 3. Call get users by role from service layer
  // 4. Create success response with message
  // 5. Send with 200 status code
  // 6. In case of error, return 500 status with error response 

  throw new Error("getUsersByRole handler not implemented");
};

/**
 * Step 3: Handle GET /users/with-posts request
 * Returns users with their first 3 posts from external API
 * Query params: ?role=user|admin|moderator (optional)
 */
export const getUsersWithPosts = async (
  req: Request,
  res: Response
): Promise<void> => {
  // TODO: Step 3 Handler Implementation
  // 1. Extract optional role from query parameters
  // 2. Call get users with posts from service layer
  // 3. Create success response with message
  // 4. Send with 200 status code
  // 5. In case of error, return 500 status with error response 

  throw new Error("getUsersWithPosts handler not implemented");
};

/**
 * Health check endpoint
 */
export const healthCheck = async (
  req: Request,
  res: Response
): Promise<void> => {
  const response = {
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "Server is running",
  };

  res.status(200).json(response);
};
