import express from "express"
import "dotenv/config"
import {access, mkdir} from "fs/promises"
import path from "path"
import usersRouter from "./routers/usersRouter.js"
import applicationsRouter from "./routers/applicationsRouter.js"
import listingsRouter from "./routers/listingsRouter.js"
const app = express()
const router = express.Router()

const uploadsDir = path.join('uploads')
try {
    await access(uploadsDir)
} catch {
    await mkdir(uploadsDir)
}

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use((req, res, next) => {
    req.header('Allow-Access-Control-Origin', '*')
    req.header('Allow-Access-Control-Methods', 'OPTIONS, GET, POST, PUT, DELETE, PATCH')
    req.header('Allow-Access-Control-Headers', 'Content-Type, Authorization')

    if (req.method == 'OPTIONS') {
        res.sendStatus(200)
    }
    next()
})

router.use("/users", usersRouter)
router.use("/applications", applicationsRouter)
router.use("/listings", listingsRouter)
app.use("/api", router)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
})