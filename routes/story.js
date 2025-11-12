import express from "express"
const router = express.Router()

router.get("/", (req, res) => {
    res.render("story.njk", {
        "title": "Här börjar äventyret"
    })
})

router.get("/:id", (req, res) => {
    const id = int(req.params.id)
    console.log(id)
    res.render("story-page.njk", {
        title: "hejsan svejsan",
        description: "en lång story",
        choices: []
    })
})

export default router