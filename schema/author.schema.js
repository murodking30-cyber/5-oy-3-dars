const { Schema, model } = require("mongoose");

const AuthorSchema = new Schema({
    fullName: { type: String, required: true },
    deathDate: { type: String, required: true },
    period: { type: String, required: true },
    bio: { type: String, required: true },
    work: { type: String, required: true },
    imageUrl: { type: String, required: true }
}, {
    versionKey: false,  
    timestamps: true     
})

// Model yaratish
const Author = model("Author", AuthorSchema)

module.exports = Author