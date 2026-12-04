const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    const token = req.cookies?.access_token
    if ( !token ) return res.status(401).json({ success: false, error: "Not logged in" });

    try{
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_KEY )
        req.userId = decoded.userId
        next()

    }
    catch(err){
        res.status(401).json( {error : err?.message , success : false});
    }
}

module.exports = { protect }