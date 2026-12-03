const Express = require("express")
const Mongo = require("mongoose")
const CORS = require("cors")
const todoRouter = require("./routes/TodoRoutes")

const app = Express()
app.use(Express.json())
app.use(CORS())
app.use("/todos", todoRouter)

Mongo.connect(process.env.MONGODB_URI)
    .then( () => { app.listen(process.env.PORT, () => {console.log("App started ...")} )} )
    .catch((err) => {console.error(err)})
