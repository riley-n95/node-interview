# Node.js Backend Interview Project

A Node.js/TypeScript backend project with layered architecture for assessing backend development skills.

## Setup

```bash
npm install
npm run dev  # Server starts on http://localhost:3000
```

## Architecture

The project follows a **functional layered architecture**:

```
src/
├── routes/        # API endpoints and routing
├── handlers/      # HTTP request/response handling
├── services/      # Business logic and data transformation
├── repositories/  # Data access layer (uses mock data)
└── types/         # TypeScript type definitions
```

## Interview Task

You need to implement **3 endpoints** by completing the TODO items in the repository, service, and handler layers.

### Step 1: Basic User List

**Endpoint**: `GET /api/users`

**Requirements**:

- Repository: Return all mock users from the database
- Service: Transform users to include only `id` and `name` fields
- Handler: Return successful HTTP response with user data

**Response**: All users with `id` and `name` only

### Step 2: Filter Users by Role

**Endpoint**: `GET /api/users/by-role?role={role}`

**Requirements**:

- Repository: Return all mock users from the database
- Service: Filter users by the specified role, transform to include only `id` and `name` fields
- Handler: Validate the required `role` query parameter, return successful HTTP response

**Response**: Filtered users with `id` and `name` only

### Step 3: Users with Posts

**Endpoint**: `GET /api/users/with-posts?role={role}` (role parameter is optional)

**Requirements**:

- Repository: Return all mock users from the database
- Service: Optionally filter by role, fetch posts from external API, match posts to users, include first 3 posts per user
- Handler: Handle optional `role` query parameter, return successful HTTP response

**External API**: `https://jsonplaceholder.typicode.com/posts`
**Response**: Users with `id`, `name`, and `posts` array containing `id` and `title` for each post

## Test Endpoints

```bash
# Health check
curl http://localhost:3000/api/health

# Step 1: Get all users (no filtering)
curl http://localhost:3000/api/users

# Step 2: Filter users by role (role parameter required)
curl "http://localhost:3000/api/users/by-role?role=user"
curl "http://localhost:3000/api/users/by-role?role=admin"
curl "http://localhost:3000/api/users/by-role?role=moderator"

# Step 3: Get users with posts (optional role filtering)
curl http://localhost:3000/api/users/with-posts
curl "http://localhost:3000/api/users/with-posts?role=user"
curl "http://localhost:3000/api/users/with-posts?role=admin"
```

## Implementation Requirements

### Response Format

All endpoints must return responses in this format:

```typescript
{
  "data": T,           // The actual data
  "success": boolean,  // true for success, false for errors
  "message": string    // Descriptive message
}
```

## Expected Response Examples

**Step 1: GET /api/users**

```json
{
  "data": [
    { "id": 1, "name": "John Doe" },
    { "id": 2, "name": "Jane Smith" },
    { "id": 3, "name": "Bob Johnson" }
  ],
  "success": true,
  "message": "Retrieved 7 users"
}
```

**Step 2: GET /api/users/by-role?role=user**

```json
{
  "data": [
    { "id": 1, "name": "John Doe" },
    { "id": 3, "name": "Bob Johnson" }
  ],
  "success": true,
  "message": "Retrieved 2 users with role 'user'"
}
```

**Step 3: GET /api/users/with-posts?role=user**

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "posts": [{ "id": 1, "title": "Post title" }]
    }
  ],
  "success": true,
  "message": "Retrieved 2 users with role 'user' with their posts"
}
```