import express from "express"
const router = express.Router()
import {createApplication, updateApplication, deleteApplication, getApplications} from "../controllers/applicationsController.js"
import authenticate from "../middleware/authenticate.js"
import authorize from "../middleware/authorize.js"

router.post("/", authenticate, authorize('user'), createApplication)
router.patch("/", authenticate, authorize('user'), updateApplication)
router.delete("/:id", authenticate, authorize('user'), deleteApplication)
router.get("/", getApplications)

export default router