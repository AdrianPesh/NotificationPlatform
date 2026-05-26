const authHelper = require("../helpers/authHelper");

const verifyAuth = (req,res,next)=>{
    
    try{

        const authHeader = req.headers.authorization;

        if(!authHeader || authHeader.trim() ==""){
           throw new Error("Authentication is required");
        }

        const token = authHeader.split(" ")[1];

        const decoded = authHelper.verifyToken(token);
        
        req.user = decoded;

        next();
    }catch(error){
       return res.status(401).json({
        success:false,
        message:error.message
       });
    }

}

module.exports = verifyAuth;