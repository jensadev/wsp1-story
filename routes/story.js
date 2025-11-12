import express from "express"
import fs from "fs"
const router = express.Router()

const storyData = JSON.parse(fs.readFileSync("./story/story.json", "utf-8"))

const findPage = (id) => {
    return storyData.find(page => page.id === id)
}

router.get("/", (req, res) => {
    res.render("story.njk", {
        title: "Här börjar äventyret"
    })
})

router.get("/:id", (req, res) => {
    const id = req.params.id
    const page = findPage(id)

    res.render("story-page.njk", {
        page
    })
})

export default router