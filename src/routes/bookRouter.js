import express from "express";
import Book from "../../db/models/book.js";

const router = express.Router();

// GET
router.get("/", async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /books
router.post("/", async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const book = await Book.create({
      title: req.body.title,
      author: req.body.author,
      year: req.body.year,
    });

    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Book.update(req.body, {
      where: { id },
    });

    const updated = await Book.findByPk(id);

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Book.destroy({
      where: { id },
    });

    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
