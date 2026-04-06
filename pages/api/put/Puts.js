import pool from "../../../lib/db";
export default async function Puts(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "PUT"){
        if(action==="put1"){
            return res.status(200).json({"message":"Put method 1 sucessful"})
        }if(action ==="put2"){
            return res.status(200).json({"message":"Put method2 sucessful"})
        }if(action ==="put3"){
            const {user_name,rollnumber,people_id} = req.body
            const updatequery = `UPDATE "user_people" SET user_name=$1,rollnumber=$2 where people_id=$3`
            const value = [user_name,rollnumber,people_id]
            await pool.query(updatequery,value)
            return res.status(200).json({"message":`Updated name of user with rollnumber ${rollnumber} to ${user_name} successfully`})
        }
    }

}
//http://localhost:3000/api/put/Puts?action=put2
//http://localhost:3000/api/put/Puts?action=put3
//body: {"user_name":"New Name","rollnumber":1,"people_id":1}

//API INTEGRATION IN FRONTEND

//CROSS ORIGIN RESOURCE SHARING

