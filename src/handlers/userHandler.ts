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
  try {
    const users = await userService.getAllUserSummaries();

    const response: ApiResponse<UserSummary[]> = {
      data: users,
      success: true,
      message: `Retrieved ${users.length} users`,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error in getAllUsers handler:", error);

    const errorResponse: ApiResponse<UserSummary[]> = {
      data: [],
      success: false,
      message: "Failed to retrieve users",
    };

    res.status(500).json(errorResponse);
  }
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
  try {
    const role = req.query.role as string;

    if (!role) {
      const response: ApiResponse<UserSummary[]> = {
        data: [],
        success: false,
        message: "Role query parameter is required",
      };
      res.status(400).json(response);
      return;
    }

    const users = await userService.getUserSummariesByRole(role);

    const response: ApiResponse<UserSummary[]> = {
      data: users,
      success: true,
      message: `Retrieved ${users.length} users with role '${role}'`,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error in getUsersByRole handler:", error);

    const errorResponse: ApiResponse<UserSummary[]> = {
      data: [],
      success: false,
      message: "Failed to retrieve users by role",
    };

    res.status(500).json(errorResponse);
  }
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
  try {
    const role = req.query.role as string | undefined;
    const usersWithPosts = await userService.getUsersWithPosts(role);

    const filterMessage = role ? ` with role '${role}'` : "";
    const response: ApiResponse<UserWithPosts[]> = {
      data: usersWithPosts,
      success: true,
      message: `Retrieved ${usersWithPosts.length} users${filterMessage} with their posts`,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error in getUsersWithPosts handler:", error);

    const errorResponse: ApiResponse<UserWithPosts[]> = {
      data: [],
      success: false,
      message: "Failed to retrieve users with posts",
    };

    res.status(500).json(errorResponse);
  }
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
