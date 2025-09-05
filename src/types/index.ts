// User entity types
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

// Service layer return types
export interface UserSummary {
  id: number;
  name: string;
}

export interface UserWithPosts extends UserSummary {
  posts: PostSummary[];
}

// External API types
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostSummary {
  id: number;
  title: string;
}

// HTTP Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
