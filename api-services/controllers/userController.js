const userService = require("../services/userService");

const registerUser = async(req,res)=>{
      try{

        const username = req.body.username;
        const password= req.body.password;

        if(!username || !password || username.trim()==""|password.trim()==""){
            throw new Error("Required request parameter not provided");

        }

        const data = await userService.registerUser(username,password);

        return res.status(200).json(data);

      }catch(error){
        return res.status(400).json({
            success:false,
            message:error.message
        });
      }
   
 
}

const loginUser = async(req,res)=>{
 
    try{
        const username = req.body.username;
        const password = req.body.password;

        const data = await userService.loginUser(username,password);

        return res.status(200).json(data);

    }catch(error){
        return res.status(401).json({
            success:false,
            message:error.message
        });
    }
}

module.exports = {
    registerUser,
    loginUser
};