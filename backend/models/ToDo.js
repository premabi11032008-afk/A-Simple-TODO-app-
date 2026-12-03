const mongoose  = require("mongoose");

const TodoSchema = mongoose.Schema({
    title : { type : String, required : true },
    completed : { type : Boolean, default : false },
    user : {type : mongoose.Schema.Types.ObjectId, require : true, ref : "user"}    
    }, {timestamps : true})

module.exports = mongoose.model("Todo", TodoSchema);