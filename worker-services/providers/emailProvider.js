const handleEmail=async(payload,recepient)=>{
    try{
        console.log("Sent email to: ",recepient);
        console.log("Email subject: ",payload.title);
        console.log("Email body: ",payload.body);

        return {
            delivered:true,
            provider:"mock-email",
            timestamp:new Date()
        }

    }catch(error){
     throw error;
    }
}

module.exports = {handleEmail};