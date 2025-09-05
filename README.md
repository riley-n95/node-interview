# Node.js Backend Interview Project

A Node.js/TypeScript backend project with layered architecture for assessing backend development skills.

## Setup

```bash
npm install
npm run dev  # Server starts on http://localhost:3000
```

## Architecture

```
src/
├── routes/        # API endpoints
├── handlers/      # HTTP request/response
├── services/      # Business logic
├── repositories/  # Data access (mocked)
└── types/         # TypeScript definitions
```

## Interview Task: Users API

Implement a `/users` GET endpoint with the following requirements:

### Step 1

- **Repository**: Return mocked user objects: `{ id, name, email, role }`
- **Service**: Filter out admin users (`role !== 'admin'`), return only `{ id, name }`
- **Handler**: Return transformed users in HTTP response

### Step 2

- Extend service to fetch posts from `https://jsonplaceholder.typicode.com/posts`
- Match posts to users by `userId`
- Return first 3 posts per user: `{ id, name, posts: [{ id, title }] }`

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

## Expected Response Format

**Step 1: GET /api/users** (all users)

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

## Assessment Focus

- **Functional programming** approach with pure functions
- **Layered architecture** understanding without classes
- **Query parameter handling** for API filtering
- **TypeScript** usage with functional patterns
- **Async/await** patterns in functional style
- **HTTP handling** with function composition
- **External API integration** using functional approach
- **Error handling** in stateless functions
