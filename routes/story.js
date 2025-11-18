import express from "express"
import fs from "fs"
const router = express.Router()

const storyData = JSON.parse(fs.readFileSync("./story/story.json", "utf-8"))

const findPage = (id) => {
    return storyData.find(page => page.id === id)
}

router.get("/", (req, res) => {
    const previousGame = false
    if (req.session.history) {
        previousGame = true
    }
    res.render("story.njk", {
        title: "Är det en början eller fortsättning?",
        previousGame: previousGame
    })
})

router.get("/:id", (req, res) => {
    const id = req.params.id
    const page = findPage(id)
    if (page) {
        // add page to history
        if (!req.session.history) {
            req.session.history = []
        }
        const previousPage = req.session.history[req.session.history.length - 1] || 0.1
        req.session.history.push(page.id)
        console.log(req.session.history)
        res.render("story-page.njk", {
            page,
            history: req.session.history,
            previousPage
        })
    } else {
        res.status(404).send("Sidan hittades inte")
    }
})

export default router