const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// Middleware: log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory "database"
let books = [
  { id: 1, title: "Wings of Fire", author: "A. P. J. Abdul Kalam" },
  { id: 2, title: "The Guide", author: "R. K. Narayan" },
];
let nextId = 3;

// Helper: check title and author are non-empty strings
function isValid(body) {
  return (
    body &&
    typeof body.title === "string" && body.title.trim() !== "" &&
    typeof body.author === "string" && body.author.trim() !== ""
  );
}

// GET /books - all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - one book (bonus)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.status(200).json(book);
});

// POST /books - add a book
app.post("/books", (req, res) => {
  if (!isValid(req.body)) {
    return res.status(400).json({ error: "title and author are required" });
  }
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book
app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  if (!isValid(req.body)) {
    return res.status(400).json({ error: "title and author are required" });
  }
  book.title = req.body.title.trim();
  book.author = req.body.author.trim();
  res.status(200).json(book);
});

// DELETE /books/:id - remove a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  const [removed] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted", book: removed });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error-handling middleware (4 arguments), e.g. for invalid JSON bodies
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
