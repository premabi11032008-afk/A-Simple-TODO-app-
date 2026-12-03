const User = require("../models/User")

const register = async (req, res) => {
    try{
        const {UserName, Password} = req?.body;
        if ( !UserName || !UserName.trim() ) return res.status(400).json({ success : false, error : "Enter a Valid User name"})
        
        const user = await User.findOne({username : UserName})
    } 
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
}

const login = async (req, res) => {
    
}