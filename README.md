# PERN Todo List

A simple Todo List app built with PostgreSQL, Express, React (Vite) and Node.

## Structure

```
todo_list/
  server/   Express API + PostgreSQL
  client/   React (Vite) frontend
```

## 1. Database setup

Install PostgreSQL if you don't have it, then create the database and table:

```bash
# create the database
createdb todo_db

# create the todos table
psql -d todo_db -f server/db/schema.sql
```

Edit `server/.env` with your PostgreSQL credentials (defaults assume user `postgres`,
password `postgres`, host `localhost`, port `5432`, database `todo_db`).

## 2. Run the server

```bash
cd server
npm install   # already done
npm run dev   # nodemon, http://localhost:5000
```

## 3. Run the client

```bash
cd client
npm install   # already done
npm run dev   # http://localhost:5173
```

The client calls the API at the URL set in `client/.env` (`VITE_API_URL`), which
defaults to `http://localhost:5000/api/todos`.

## API

| Method | Route            | Description        |
|--------|------------------|---------------------|
| GET    | /api/todos       | List all todos      |
| POST   | /api/todos       | Create a todo        |
| PUT    | /api/todos/:id   | Update a todo         |
| DELETE | /api/todos/:id   | Delete a todo          |
