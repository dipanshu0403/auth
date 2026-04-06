const express = require("express")
const router = express.Router()

const {ragister, login, getProfile} = require("../controllers/user.controller")
const authMiddleware = require("../middleware/auth.middleware")

router.post("/ragister", ragister)
router.post("/login", login)
router.get("/profile", authMiddleware, getProfile);



module.exports = router;