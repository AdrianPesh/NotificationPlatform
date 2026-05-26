const jwt = require("jsonwebtoken");

const signToken = (data)=>{
   
     return jwt.sign(data,process.env.JWT_SECRET,{
        expiresIn:"1h"
     });


}

const verifyToken = (token)=>{
    return jwt.verify(token,process.env.JWT_SECRET);
}

module.exports = {
    signToken,
    verifyToken
};