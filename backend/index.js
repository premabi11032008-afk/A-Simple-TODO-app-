require("dotenv").config()
const Express = require("express")
const Mongo = require("mongoose")
const CORS = require("cors")
const todo = require("./models/ToDo");

const app = Express()
app.use(Express.json())
app.use(CORS())

app.get("/", (req, res) => { res.send("Server is Running ... ") })
app.get("/todos", async (req, res ) => {
    try{
        const todos = await todo.find();
        res.json({success : true, documents : todos});

    }
    catch(err){
        res.status(500).json( {error : err?.message, success : false })
    }
})

app.post("/todos", async (req, res ) => {
    try{
        const title = req.body?.title;
        if ( !title || !title.trim() ) {return res.status(400).json( { success :false , error : "Required a title"} ) }
        
        const newTodo = await todo.create({title : title});
        res.status(201).json({success : true, message : "Todo Created", document : newTodo})        
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false})
    }
})

app.patch("/todos/:id", async (req, res) => {
    try{
        const id = req.params?.id
        if (!id || !id.trim() ) { return res.status(400).json( { success :false , error : "Required a mongodb Id"} )}

        const result = await todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!result) { return res.status(404).json( { success :false , error : "No Match Found"} )}

        res.status(201).json({ success: true, document: result, message : "Todo Updated"})
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
})

app.delete("/todos/:id", async (req, res) => { 
    try{
        const id = req.params?.id
        if (!id || !id.trim() ) { return res.status(400).json( { success :false , error : "Required a mongodb Id"} )}

        const result = await todo.findByIdAndDelete(req.params.id);
        if (!result) { return res.status(404).json( { success :false , error : "No Match Found"} )}

        res.status(201).json({ success: true , message : "Todo Deleted"})
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
})

Mongo.connect(process.env.MONGODB_URI)
    .then( () => { app.listen(process.env.PORT, () => {console.log("App started ...")} )} )
    .catch((err) => {console.error(err)})
