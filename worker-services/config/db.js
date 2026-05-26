const pg = require("pg");

const {Pool} = pg;

const connect = new Pool({
    host:process.env.PG_HOST,
    port:process.env.PG_PORT,
    user:process.env.PG_USERNAME,
    password:process.env.PG_PASSWORD,
    database:process.env.PG_DB
});

module.exports = connect;