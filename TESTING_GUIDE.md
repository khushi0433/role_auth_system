# Role-Based Authentication System - Testing Guide

## 🚀 Quick Start

### 1. Environment Setup
```bash
# Copy environment variables
cp .env.example .env

# Update .env with your database credentials
# Install dependencies (already done)
npm install
```

### 2. Database Setup
```bash
# Create MySQL database
CREATE DATABASE role_auth_system;

# Run the application
npm start
```

## 📋 API Endpoints & Testing

### Authentication Endpoints

#### 1. Register User
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "role": "viewer"
}
```

#### 2. Login User
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### Role-Based Endpoints

#### Admin Routes (Require Admin Role)
```http
# Get all users
GET http://localhost:3000/api/admin/users
Authorization: Bearer <admin-token>

# Update user role
PUT http://localhost:3000/api/admin/users/1/role
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "role": "editor"
}

# Delete user
DELETE http://localhost:3000/api/admin/users/2
Authorization: Bearer <admin-token>
```

#### Editor Routes (Require Editor or Admin Role)
```http
# Get all content
GET http://localhost:3000/api/editor/content
Authorization: Bearer <editor-token>

# Create content
POST http://localhost:3000/api/editor/content
Authorization: Bearer <editor-token>
Content-Type: application/json

{
  "title": "New Post",
  "body": "This is the content body"
}

# Update content
PUT http://localhost:3000/api/editor/content/1
Authorization: Bearer <editor-token>
Content-Type: application/json

{
  "title": "Updated Post",
  "body": "Updated content"
}

# Delete content
DELETE http://localhost:3000/api/editor/content/1
Authorization: Bearer <editor-token>
```

#### Viewer Routes (All Authenticated Users)
```http
# Get all content
GET http://localhost:3000/api/viewer/content
Authorization: Bearer <any-token>

# Get specific content
GET http://localhost:3000/api/viewer/content/1
Authorization: Bearer <any-token>

# Get user profile
GET http://localhost:3000/api/viewer/profile
Authorization: Bearer <any-token>
```

## 🧪 Test Users Setup

### Create Test Users
Run these requests in order to create test users for each role:

#### Admin User
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "adminuser",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

#### Editor User
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "editoruser",
  "email": "editor@example.com",
  "password": "editor123",
  "role": "editor"
}
```

#### Viewer User
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "vieweruser",
  "email": "viewer@example.com",
  "password": "viewer123",
  "role": "viewer"
}
```

## 🔍 Testing Scenarios

### 1. Authentication Testing
- [ ] Register with valid data
- [ ] Register with invalid email
- [ ] Register with short password
- [ ] Login with correct credentials
- [ ] Login with incorrect password
- [ ] Access protected routes without token
- [ ] Access protected routes with invalid token

### 2. Role-Based Access Testing
- [ ] Admin can access all routes
- [ ] Editor can access editor and viewer routes
- [ ] Viewer can only access viewer routes
- [ ] Viewer cannot access admin/editor routes
- [ ] Editor cannot access admin routes

### 3. Content Management Testing
- [ ] Admin can manage users and content
- [ ] Editor can create/update/delete content
- [ ] Viewer can only read content
- [ ] Users can only modify their own content (if implemented)

## 🛠 Postman Collection

### Import this collection into Postman:

```json
{
  "info": {
    "name": "Role-Based Auth API",
    "description": "Testing collection for role-based authentication system"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register User",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"username\": \"testuser\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\",\n  \"role\": \"viewer\"\n}"
            },
            "url": "http://localhost:3000/api/auth/register"
          }
        },
        {
          "name": "Login User",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"admin@example.com\",\n  \"password\": \"admin123\"\n}"
            },
            "url": "http://localhost:3000/api/auth/login"
          }
        }
      ]
    },
    {
      "name": "Admin",
      "item": [
        {
          "name": "Get All Users",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{admin_token}}" }],
            "url": "http://localhost:3000/api/admin/users"
          }
        }
      ]
    },
    {
      "name": "Editor",
      "item": [
        {
          "name": "Get Content",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{editor_token}}" }],
            "url": "http://localhost:3000/api/editor/content"
          }
        },
        {
          "name": "Create Content",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type", "value": "application/json" },
              { "key": "Authorization", "value": "Bearer {{editor_token}}" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"New Blog Post\",\n  \"body\": \"This is the content of the blog post\"\n}"
            },
            "url": "http://localhost:3000/api/editor/content"
          }
        }
      ]
    },
    {
      "name": "Viewer",
      "item": [
        {
          "name": "Get All Content",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{viewer_token}}" }],
            "url": "http://localhost:3000/api/viewer/content"
          }
        },
        {
          "name": "Get Profile",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{viewer_token}}" }],
            "url": "http://localhost:3000/api/viewer/profile"
          }
        }
      ]
    }
  ]
}
```

## 🚨 Common Issues & Solutions

### 1. Database Connection Issues
- Ensure MySQL is running
- Check database credentials in .env
- Verify database exists: `CREATE DATABASE role_auth_system;`

### 2. JWT Secret Missing
- Add JWT_SECRET to .env file
- Restart the server after changes

### 3. CORS Issues (if using frontend)
- Install cors: `npm install cors`
- Add to server.js: `app.use(cors())`

### 4. Port Already in Use
- Change PORT in .env file
- Or kill process: `npx kill-port 3000`

## ✅ Verification Checklist

After setup, verify:
- [ ] Server starts without errors
- [ ] Database connects successfully
- [ ] Can register new users
- [ ] Can login and receive JWT token
- [ ] Can access role-specific endpoints
- [ ] Unauthorized access returns 403
- [ ] Invalid tokens return 401
