# Full Stack Blog Application

A simple full-stack blog application that allows users to view and add blog posts. Built with React, Node.js, GraphQL, and MongoDB.

## Features

- View all blog posts on the homepage
- Add new blog posts via a responsive form
- Posts are persisted in MongoDB
- GraphQL API for fetching and creating posts
- Responsive UI using Tailwind CSS

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, vanilla fetch for GraphQL
- **Backend:** Node.js, Express, graphql-http, Mongoose
- **Database:** MongoDB

## Project Structure

```
Full-Stack-Developer-Assignment/
├── server/             # Node.js + GraphQL backend
│   ├── config/         # Database connection
│   ├── models/         # Mongoose models
│   ├── schema/         # GraphQL schema and resolvers
│   ├── .env            # Environment variables (not in git)
│   ├── .env.example    # Environment variable template
│   ├── package.json
│   └── server.js
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── graphql/    # GraphQL queries and mutations
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── README.md
└── .gitignore
```

## Prerequisites

- Node.js (v18 or later)
- MongoDB Atlas account or a local MongoDB instance

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Full-Stack-Developer-Assignment.git
cd Full-Stack-Developer-Assignment
```

### 2. Configure Backend Environment

```bash
cd server
cp .env.example .env
```

Edit `.env` and replace `your_mongodb_connection_string_here` with your MongoDB connection string:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/blog?retryWrites=true&w=majority
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Start the Backend Server

```bash
npm start
```

The server will run on `http://localhost:4000`. The GraphQL endpoint is `http://localhost:4000/graphql` and GraphiQL is available at the same URL for testing.

### 5. Install and Run the Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`.

## Usage

- Open `http://localhost:5173` in your browser
- View the list of existing posts
- Use the "Add New Post" form to create a new blog post
- The new post will be saved to MongoDB and appear at the top of the list

## GraphQL API

### Queries

```graphql
query {
  posts {
    id
    title
    content
    createdAt
  }
}
```

### Mutations

```graphql
mutation {
  createPost(input: { title: "My Post", content: "Post content here" }) {
    id
    title
    content
    createdAt
  }
}
```

## Approach

The backend exposes a single GraphQL endpoint using `graphql-http`. Mongoose models the `Post` collection, and GraphQL resolvers handle reading and writing posts. The React frontend communicates with the API using standard `fetch` calls, keeping dependencies minimal. Tailwind CSS provides a clean, responsive layout without custom CSS files.

