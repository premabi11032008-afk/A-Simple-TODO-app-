const Express = require("express")
const Mongo = require("mongoose")
const CORS = require("cors")
const cookieParser = require("cookie-parser")

const todoRouter = require("./routes/TodoRoutes")
const authRouter = require("./routes/authRoutes")
const { protect }= require("./middleware/authMiddleware")

const app = Express()

app.use(Express.json())
app.use(CORS({ origin: "http://localhost:8081", credentials: true }))
app.use(cookieParser())

app.use("/todos", protect, todoRouter)
app.use("/auth", authRouter)

Mongo.connect(process.env.MONGODB_URI)
    .then( () => { app.listen(process.env.PORT, () => {console.log("App started ...")} )} )
    .catch((err) => {console.error(err)})
