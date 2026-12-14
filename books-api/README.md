# Task 3: Books REST API (Node.js + Express)

A REST API that manages a list of books. Data is stored in memory (a JavaScript array), so it resets when the server restarts.

## Run
```bash
npm install
npm start
```
The server runs at http://localhost:3000.

## Endpoints
| Method | URL | Body (JSON) | Success | Errors |
|--------|-----|-------------|---------|--------|
| GET | `/books` | none | 200, list of books | |
| GET | `/books/:id` | none | 200, one book | 404 |
| POST | `/books` | `{"title": "...", "author": "..."}` | 201, new book | 400 |
| PUT | `/books/:id` | `{"title": "...", "author": "..."}` | 200, updated book | 400, 404 |
| DELETE | `/books/:id` | none | 200, deleted book | 404 |

## Testing in Postman
For POST and PUT, choose **Body → raw → JSON**. Add screenshots of your Postman tests to the `screenshots` folder.

## What I used
Express routing, `express.json()` middleware, a logging middleware, an error-handling middleware, and proper HTTP status codes.
