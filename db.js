

const maria = require("mariadb");

const pool = maria.createPool({
    host:"localhost",
    user:"root",
    password:"root",
    database:"product_management",
    connectionLimit:5
});
async function exeQuery(query,params=[]){
    let conn;
    try{
        conn = await pool.getConnection();
        const result = await conn.query(query,params);
        return result;
    }catch (err){
        throw err;
    }finally{
        if(conn)conn.release();
    }
}
console.log("successfuly!")
module.exports = {exeQuery};
