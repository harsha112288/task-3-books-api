# Interview questions

1. **REST:** an architecture style where resources are identified by URLs and handled with standard HTTP methods. It is stateless, and each request carries everything the server needs.
2. **HTTP methods:** GET reads, POST creates, PUT replaces or updates, PATCH partially updates, DELETE removes.
3. **Routes in Express:** `app.METHOD(path, handler)`, for example `app.get("/books", (req, res) => ...)`. `:id` in a path becomes `req.params.id`.
4. **Middleware:** a function `(req, res, next)` that runs between the request and the response. It can change `req`/`res`, end the response, or call `next()` to continue.
5. **Parsing JSON:** `app.use(express.json())`, then read the data from `req.body`.
6. **Status codes:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Server Error.
7. **Error handling:** return 4xx responses for client mistakes, and add an error middleware with four arguments `(err, req, res, next)` at the end. Use `next(err)` to pass errors to it.
8. **CORS:** Cross-Origin Resource Sharing. A browser blocks requests from one origin to another unless the server sends headers allowing it. In Express, use the `cors` package.
9. **req and res:** `req` holds the incoming data (`params`, `query`, `body`, `headers`). `res` sends the reply (`res.status()`, `res.json()`, `res.send()`).
10. **Testing endpoints:** Postman or curl by hand, or automated tests with Jest and Supertest.
