import express from "express"
import cors from "cors"
import apiRoutes from "./routes/apiRoutes.js"


const app = express()


app.use(cors())


app.use("/", apiRoutes)

app.listen(5040, () => {
    console.log("Backend Running on http://localhost:5040")
})