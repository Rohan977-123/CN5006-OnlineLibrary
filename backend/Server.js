const express = require("express");
const mongoose = require("mongoose");
const Books = require("./BooksSchema");
const connectDB = require("./MongoDBConnect");
const cors = require("cors");

const app = express();
const PORT = 5001;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.get("/", function(req, res) {
    res.send("This is default");
});

app.get("/about", async function(req, res) {
    try {
        const count = await Books.countDocuments();

        console.log("Total documents Count:", count);

        res.send("mongodb express React and mongoose app, React runs in another application");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DISPLAY ALL BOOKS
app.get("/allbooks", async (req, res) => {
    try {
        const d = await Books.find();

        return res.json(d);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET A SINGLE BOOK
app.get("/getbook/:id", async (req, res) => {
    try {
        const book = await Books.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.json(book);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});

// ADD A BOOK
app.post("/addbooks", async (req, res) => {
    try {
        console.log("Ref", req.body);

        const newbook = new Books(req.body);
        await newbook.save();

        return res.status(200).json({
            books: "book added successfully"
        });
    } catch (err) {
        return res.status(400).json({
            error: "adding new book failed",
            details: err.message
        });
    }
});

// UPDATE A BOOK
app.post("/updatebook/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };

        const updatedBook = await Books.findByIdAndUpdate(
            id,
            { $set: update },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });
    } catch (err) {
        return res.status(500).json({
            error: "Failed to update book",
            details: err.message
        });
    }
});

// DELETE A BOOK
app.post("/deleteBook/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const deletedBook = await Books.findByIdAndDelete(id);

        if (!deletedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.status(200).send("Book Deleted");
    } catch (err) {
        return res.status(500).json({
            error: "Failed to delete book",
            details: err.message
        });
    }
});

(async () => {
    await connectDB();

    const server = app.listen(PORT, "127.0.0.1");

    server.on("listening", () => {
        console.log(`Server running on port ${PORT}`);
        console.log(new Date().toLocaleString());
        console.log("Rohan Sharma");
    });

    server.on("error", (err) => {
        console.error(err.message);
        process.exit(1);
    });
})();
