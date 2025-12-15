import express from "express"
const router = express.Router()
import {register, login, getUser} from "../controllers/usersController.js"
import authenticate from "../middleware/authenticate.js"

router.post("/register", register)
router.post("/login", login)
router.get("/me", authenticate, getUser)

export default router