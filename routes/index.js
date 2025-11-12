import express from "express"
const router = express.Router()

router.get("/", (req, res) => {
    res.render("index.njk", {
        "title": "Wälkommen till ett fantastiskt äventyr"
    })
})

router.get("/about", (req, res) => {
    res.send("Detta är ett skolarbete unt so weiter")
})

export default router