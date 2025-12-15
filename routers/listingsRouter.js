import express from "express"
const router = express.Router()
import {createListing, updateListing, deleteListing, getListings} from "../controllers/listingsController.js"
import authenticate from "../middleware/authenticate.js"
import authorize from "../middleware/authorize.js"

router.post("/", authenticate, authorize('admin'), createListing)
router.patch("/", authenticate, authorize('admin'), updateListing)
router.delete("/:id", authenticate, authorize('admin'), deleteListing)
router.get("/", getListings)

export default router