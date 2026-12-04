const User = require("../models/User")
const bycryt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
    try{
        const {UserName, Password} = req?.body;
        if ( !UserName || !UserName.trim() ) return res.status(400).json({ success : false, error : "Enter a Valid User name"})
        if ( !Password || !Password.trim() ) return res.status(400).json({ success : false, error : "Enter a Valid Password"})

        const user = await User.findOne({username : UserName})
        if ( user ) return res.status(400).json({ success : false, error : "User Aldready Exists"});
        
        const hasshed_Password = await bycryt.hash(Password, 10);
        const newUser = await User.create({username : UserName, password : hasshed_Password});
        res.status(201).json({success : true, message : "User Created", document : { id: newUser._id, username: newUser.username } })     

    } 
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }
}

const login = async (req, res) => {
    try{
        const {UserName, Password} = req?.body;
        if ( !UserName || !UserName.trim() ) return res.status(400).json({ success : false, error : "Enter a Valid User name"})
        if ( !Password || !Password.trim() ) return res.status(400).json({ success : false, error : "Enter a Valid Password"})

        const user = await User.findOne({username : UserName})
        if ( !user ) return res.status(404).json({ success : false, error : "User Not Found"});
        
        const isMatch = await bycryt.compare(Password, user.password);
        if ( !isMatch ) return res.status(400).json({ success : false, error : "Passwords doesnt Match"});
          
        const access_token = jwt.sign({userId : user._id}, process.env.ACCESS_TOKEN_SECRET_KEY, {expiresIn : "15m"})
        const refresh_token = jwt.sign({userId : user._id}, process.env.REFRESH_TOKEN_SECRET_KEY, {expiresIn : "7d"})

        res.cookie("access_token", access_token, {httpOnly : true, maxAge : 15 * 60 * 1000})
        res.cookie("refresh_token", refresh_token, {httpOnly : true, maxAge : 7 * 24 * 60 * 60 * 1000})

        res.status(200).json({success : true, message : "Login Successfull"})
    } 
    catch(err){
        res.status(500).json( {error : err?.message , success : false});
    }

}

const refresh = (req, res) => {
    const token = req.cookies?.refresh_token
    if ( !token ) return res.status(401).json({success : false, message : "refresh token not found"});

    try{
        const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET_KEY);
        const access_token = jwt.sign({userId : decoded.userId}, process.env.ACCESS_TOKEN_SECRET_KEY, {expiresIn : "15m"})

        res.cookie("access_token", access_token, {httpOnly : true, maxAge : 15 * 60 * 1000})
        res.status(200).json({ success: true, message: "Token refreshed" })

    }
    catch(err){
        res.status(401).json( {error : err?.message , message : "Invalid or expired refresh token",success : false});
    }
}

const logout = (req, res) => {
    res.clearCookie("access_token")
    res.clearCookie("refresh_token")

    res.status(200).json({ success: true, message: "Logged out" })
}

module.exports = { register, login , refresh, logout}