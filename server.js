import express from "express" // ESM
import nunjucks from "nunjucks"
import morgan from "morgan"
import session from "express-session"
import indexRouter from "./routes/index.js"
import storyRouter from "./routes/story.js"

const app = express()

nunjucks.configure("views", {
    autoescape: true,
    express: app
})

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { sameSite: true }
}))

app.use(morgan("dev"))
app.use(express.static("public"))
app.use("/", indexRouter)
app.use("/story", storyRouter)

const notFound = (req, res, next) => {
    res.status(404)
    res.send("404 Not Found")
}

app.use(notFound)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})