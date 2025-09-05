import axios from "axios";
import * as userRepository from "../repositories";
import { UserSummary, UserWithPosts, Post } from "../types";

/**
 * Service layer for user-related business logic
 * Handles data transformation and external API calls
 */

/**
 * Step 1: Get all user summaries
 * - Returns ALL users with only id and name fields
 * - No filtering applied
 * @returns Promise<UserSummary[]>
 */
export const getAllUserSummaries = async (): Promise<UserSummary[]> => {
  // TODO: Step 1 Implementation
  // 1. Get users from database
  // 2. Transform users to UserSummary format (only id and name)
  throw new Error("getAllUserSummaries not implemented");
};

/**
 * Step 2: Get filtered user summaries by role
 * - Filters users by specific role
 * - Returns only id and name fields
 * @param role - Role to filter by (user, admin, moderator, etc.)
 * @returns Promise<UserSummary[]>
 */
export const getUserSummariesByRole = async (
  role: string
): Promise<UserSummary[]> => {
  // TODO: Step 2 Implementation
  // 1. Get users from database
  // 2. Filter users by the specified role parameter
  // 3. Transform filtered users to UserSummary format (only id and name)
  throw new Error("getUserSummariesByRole not implemented");
};

/**
 * Step 3: Get users with their posts (with role filtering)
 * - Filters users by specific role (or all if no role specified)
 * - Fetches posts from external API
 * - Includes first 3 posts for each user
 * @param role - Optional role to filter by (user, admin, moderator, etc.)
 * @returns Promise<UserWithPosts[]>
 */
export const getUsersWithPosts = async (
  role?: string
): Promise<UserWithPosts[]> => {
  // TODO: Step 3 Implementation
  // 1. Get users from database
  // 2. Filter users by role (if role parameter provided), or use all users if no role
  // 3. Fetch posts from external API: https://jsonplaceholder.typicode.com/posts
  // 4. For each user, find their posts and take only first 3
  // 5. Transform to UserWithPosts format
  // - Filter posts by post.userId === user.id
  // - Get first 3 posts
  // - Transform posts to PostSummary format: { id: post.id, title: post.title }
  throw new Error("getUsersWithPosts not implemented");
};
