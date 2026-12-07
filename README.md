# Marketplace Platform

A full-stack online marketplace application where users can explore listings, browse categories, manage favorites, and authenticate securely.

Built with **React, Node.js, Express, TypeScript, and PostgreSQL**, this project demonstrates full-stack development with a RESTful API architecture.

## Features

### Frontend
- Responsive marketplace interface built with React.
- User login and registration.
- Browse fresh recommendations and product listings.
- Browse listings by category.
- Add and remove listings from favorites.
- Display favorite listings on the homepage.
- API integration using Axios.
- Client-side routing with React Router.

### Backend
- RESTful API development using Node.js, Express, and TypeScript.
- User authentication using JWT.
- Protected API routes.
- PostgreSQL database integration using `pg`.
- Raw SQL queries for database operations.
- CRUD operations for marketplace listings.
- Category management APIs.
- Favorites management APIs.
- Relational database design with foreign keys and constraints.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript, HTML, CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| Authentication | JSON Web Tokens (JWT) |
| HTTP Client | Axios |
| Routing | React Router |
| Version Control | Git, GitHub |

## Project Structure

```text
marketplace-platform/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/marketplace-platform.git
cd marketplace-platform
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure your environment variables:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=marketplace
DB_USER=your_database_user
DB_PASSWORD=your_database_password
JWT_SECRET=your_jwt_secret
```

Run the database migration script if your project provides one.

Start the backend:

```bash
npm run migration
npm run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

Start the React application:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## API Overview

| Module | Operations |
|---|---|
| Authentication | Signup, Login, Get Current User |
| Listings | Fetch Listings |
| Categories | Fetch Categories |
| Favorites | Add, View, Remove Favorites |

## Database

PostgreSQL is used as the relational database.

The application uses:
- Relational tables and foreign key constraints.
- UUID-based identifiers.
- SQL joins to retrieve listing and category information.
- PostgreSQL queries through the native `pg` library.

## Future Enhancements

- Create and manage marketplace listings.
- Upload multiple listing images.
- Search, filter, and sort listings.
- User profile management.
- Pagination and optimized listing retrieval.
- Deploy frontend and backend to cloud infrastructure.

## Author

Developed as a full-stack portfolio project to demonstrate practical experience in React, Node.js, TypeScript, REST APIs, and PostgreSQL.

---

**Note:** This is an independent learning and portfolio project and is not affiliated with any existing marketplace brand.
