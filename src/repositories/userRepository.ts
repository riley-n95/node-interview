import { User } from "../types";

// Mock user data
const mockUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "user",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "admin",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "user",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice.brown@example.com",
    role: "moderator",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie.wilson@example.com",
    role: "user",
  },
  {
    id: 6,
    name: "Diana Prince",
    email: "diana.prince@example.com",
    role: "admin",
  },
  {
    id: 7,
    name: "Eve Davis",
    email: "eve.davis@example.com",
    role: "user",
  },
];

/**
 * Repository layer for user data operations
 * Currently uses mocked data, but could be extended to use a real database
 */

/**
 * Retrieves all users from the data source
 * @returns Promise<User[]> Array of all users
 */
export const getAllUsers = async (): Promise<User[]> => {
  // Simulate async database call
  return Promise.resolve([...mockUsers]);
};

/**
 * Retrieves a user by ID
 * @param id - User ID
 * @returns Promise<User | null> User object or null if not found
 */
export const getUserById = async (id: number): Promise<User | null> => {
  const user = mockUsers.find((user) => user.id === id);
  return Promise.resolve(user || null);
};
