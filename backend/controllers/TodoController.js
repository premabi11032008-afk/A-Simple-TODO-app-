const todo = require("../models/ToDo");

const get_todos = async (req, res ) => {
        try{
            const todos = await todo.find({user : req.userId});
            res.json({success : true, documents : todos});

        }
        catch(err){
            res.status(500).json( {error : err?.message, success : false })
        }
    }

const add_new_todo = async (req, res ) => {
    try{
        const title = req.body?.title;
        if ( !title || !title.trim() ) {return res.status(400).json( { success :false , error : "Required a title"} ) }
        
        const newTodo = await todo.create({title : title, user : req.userId}
        );
        res.status(201).json({success : true, message : "Todo Created", document : newTodo})        
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false})
    }
}

const update_todo = async (req, res) => {
    try{
        const id = req.params?.id
        if (!id || !id.trim() ) { return res.status(400).json( { success :false , error : "Required a mongodb Id"} )}

        const result = await todo.findByIdAndUpdate({_id : req.params.id, user : req.userId }, req.body, {returnDocument: 'after'} );
        if (!result) { return res.status(404).json( { success :false , error : "No Match Found"} )}

        res.status(201).json({ success: true, document: result, message : "Todo Updated"})
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
}

const delete_todo = async (req, res) => { 
    try{
        const id = req.params?.id
        if (!id || !id.trim() ) { return res.status(400).json( { success :false , error : "Required a mongodb Id"} )}

        const result = await todo.findByIdAndDelete({ _id: req.params.id, user: req.userId });
        if (!result) { return res.status(404).json( { success :false , error : "No Match Found"} )}

        res.status(201).json({ success: true , message : "Todo Deleted"})
    }
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
}

module.exports = {get_todos, add_new_todo, update_todo, delete_todo}