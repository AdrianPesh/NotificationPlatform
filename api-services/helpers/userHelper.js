const bcrypt = require("bcrypt");

const saltRounds = 10;

const hashPassword = async(password)=>{
     
    const salt = await bcrypt.genSalt(saltRounds);

    const hash = await bcrypt.hash(password,salt);

    return hash;
}

const comparePasswordHash = async(passwordIn,storedHash)=>{
 return bcrypt.compare(passwordIn,storedHash);
}

module.exports = {
  hashPassword,
  comparePasswordHash
};