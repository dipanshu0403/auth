const jwt = require("jsonwebtoken")
module.exports = (req,res,next) => {
    const token = req.headers["authorization"]
    if(!token){
        return res.status(401).json({
            success: false,
            message: "token missing"
        })
    }
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        next()
    } catch(error) {
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}