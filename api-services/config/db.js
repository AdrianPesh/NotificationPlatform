const pg = require("pg");

const {Pool} =pg;


 
const connect = new Pool({
    host:process.env.PG_HOST,
    user:process.env.PG_USERNAME,
    password:process.env.PG_PASSWORD,
    database:process.env.PG_DB,
    port:process.env.PG_PORT
});

module.exports = connect;