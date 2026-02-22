const express = require("express")
const cors = require("cors")
const connectDb = require("./config/db.config")
require("dotenv").config()

const PORT = process.env.PORT || 3000


const app = express()

connectDb()
app.use(express.json())
app.use(cors())

// Routes
const authorRoutes = require("./router/author.routes")
const bookRoutes = require("./router/book.routes")


app.use("/authors", authorRoutes)
app.use("/books", bookRoutes)

app.listen(PORT, () => {
 console.log("Server is running: " + PORT);
})