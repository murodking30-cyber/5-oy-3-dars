const Author = require("../schema/author.schema")

const getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.find()
        res.status(200).json(authors)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getOneAuthor = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id)
        if (!author) return res.status(404).json({ message: "Author not found" })
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const addAuthor = async (req, res) => {
    try {
        const newAuthor = new Author(req.body)
        await newAuthor.save()
        res.status(201).json(newAuthor)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateAuthor = async (req, res) => {
    try {
        const updated = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!updated) return res.status(404).json({ message: "Author not found" })
        res.status(200).json(updated)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteAuthor = async (req, res) => {
    try {
        const deleted = await Author.findByIdAndDelete(req.params.id)
        if (!deleted) return res.status(404).json({ message: "Author not found" })
        res.status(200).json({ message: "Author deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    getAllAuthors,
    getOneAuthor,
    addAuthor,
    updateAuthor,
    deleteAuthor
}