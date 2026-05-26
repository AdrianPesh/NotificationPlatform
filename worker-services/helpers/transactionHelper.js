const runTransaction = async(client,callback)=>{
  try{
    await client.query("BEGIN");

    const result = await callback();

    await client.query("COMMIT");

    return result;

  }catch(error){

    await client.query("ROLLBACK");

    throw error;
  }


}

module.exports = {runTransaction};