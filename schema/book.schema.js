const { Schema, model } = require("mongoose");

const BookSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    publishedDate: { type: String },
    author: { type: Schema.Types.ObjectId, ref: "Author", required: true },
    coverImage: { type: String }
}, {
    versionKey: false,   
    timestamps: true     
})

const Book = model("Book", BookSchema)

module.exports = Book