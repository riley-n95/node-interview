import express from "express";
import { createRoutes } from "./routes";

/**
 * Main application entry point
 * Sets up Express server with functional layered architecture
 */

const PORT = process.env.PORT || 3000;

// Create Express application
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware for development
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Routes setup - functional approach with direct imports
app.use("/api", createRoutes());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Node.js Interview Backend API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      step1_allUsers: "/api/users",
      step2_usersByRole: "/api/users/by-role?role=user",
      step3_usersWithPosts: "/api/users/with-posts?role=user",
    },
    steps: {
      1: "Basic users endpoint - returns all users with id and name",
      2: "Role filtering - requires role query parameter",
      3: "Posts integration - fetches external API data",
    },
    documentation: "See README.md for setup and implementation details",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `The requested route ${req.originalUrl} does not exist`,
    availableRoutes: [
      "GET /",
      "GET /api/health",
      "GET /api/users (Step 1: All users)",
      "GET /api/users/by-role?role=user (Step 2: Filter by role)",
      "GET /api/users/with-posts (Step 3: Users with posts)",
      "GET /api/users/with-posts?role=user (Step 3: Filtered users with posts)",
    ],
  });
});

// Error handling middleware - handles all unhandled errors including async ones
app.use(
  (
    error: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Unhandled error:", error);

    // Check if response already sent
    if (res.headersSent) {
      return next(error);
    }

    // Handle "not implemented" errors specifically for interview template
    if (error.message && error.message.includes("not implemented")) {
      res.status(501).json({
        error: "Not Implemented",
        message: error.message,
        hint: "This endpoint needs to be implemented as part of the interview task",
      });
      return;
    }

    // Handle other errors
    res.status(500).json({
      error: "Internal Server Error",
      message: "An unexpected error occurred",
    });
  }
);

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📖 API Documentation available at http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log("");
  console.log("📋 Interview Steps:");
  console.log(`1️⃣  Step 1 - All users: http://localhost:${PORT}/api/users`);
  console.log(
    `2️⃣  Step 2 - Filter by role: http://localhost:${PORT}/api/users/by-role?role=user`
  );
  console.log(
    `3️⃣  Step 3 - Users with posts: http://localhost:${PORT}/api/users/with-posts`
  );
  console.log(
    `    Step 3 - Filtered: http://localhost:${PORT}/api/users/with-posts?role=user`
  );
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(() => {
    console.log("Process terminated");
  });
});

export default app;
