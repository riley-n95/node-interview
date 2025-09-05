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
  const users = await userRepository.getAllUsers();

  // Transform all users to summary format (no filtering)
  return users.map((user) => ({
    id: user.id,
    name: user.name,
  }));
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
  const users = await userRepository.getAllUsers();

  // Filter users by specified role
  const filteredUsers = users.filter((user) => user.role === role);

  // Transform to summary format
  return filteredUsers.map((user) => ({
    id: user.id,
    name: user.name,
  }));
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
  const users = await userRepository.getAllUsers();

  // Filter users based on role parameter (all users if no role specified)
  const filteredUsers = role
    ? users.filter((user) => user.role === role)
    : users; // Return all users if no role filter

  // Fetch all posts from external API
  let allPosts: Post[] = [];
  try {
    const response = await axios.get<Post[]>(
      "https://jsonplaceholder.typicode.com/posts"
    );
    allPosts = response.data;
  } catch (error) {
    console.error("Failed to fetch posts from external API:", error);
    // Continue with empty posts array if API fails
  }

  // Transform users and attach their posts
  return filteredUsers.map((user) => {
    // Find posts for this user and take first 3
    const userPosts = allPosts
      .filter((post) => post.userId === user.id)
      .slice(0, 3)
      .map((post) => ({
        id: post.id,
        title: post.title,
      }));

    return {
      id: user.id,
      name: user.name,
      posts: userPosts,
    };
  });
};
