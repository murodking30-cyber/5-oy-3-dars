const Book = require("../schema/book.schema")
const Author = require("../schema/author.schema")

const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().populate("author")
        res.status(200).json(books)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getOneBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate("author")
        if (!book) return res.status(404).json({ message: "Book not found" })
        res.status(200).json(book)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const addBook = async (req, res) => {
    try {
        const { author: authorId } = req.body
        const authorExists = await Author.findById(authorId)
        if (!authorExists) return res.status(404).json({ message: "Author not found" })

        const newBook = new Book(req.body)
        await newBook.save()
        res.status(201).json(newBook)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateBook = async (req, res) => {
    try {
        const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!updated) return res.status(404).json({ message: "Book not found" })
        res.status(200).json(updated)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteBook = async (req, res) => {
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id)
        if (!deleted) return res.status(404).json({ message: "Book not found" })
        res.status(200).json({ message: "Book deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    getAllBooks,
    getOneBook,
    addBook,
    updateBook,
    deleteBook
}