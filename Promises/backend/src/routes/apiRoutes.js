import express from "express"
import {api1, api2, api3, api4, api5} from "../Controllers/apiController.js"


const router = express.Router()



router.get("/api1", api1)
router.get("/api2", api2)
router.get("/api3", api3)
router.get("/api4", api4)
router.get("/api5", api5)


export default router