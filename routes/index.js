import express from "express"
const router = express.Router()

router.get("/", (req, res) => {
    res.render("index.njk", {
        "title": "Wälkommen till ett fantastiskt äventyr"
    })
})

export default router