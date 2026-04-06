import pool from "../../../lib/db";
import {cors} from "../../../lib/cros";

export default async function Posts(req,res){

    if(cors(req,res)) return;

    const method = req.method;
    const action = req.query.action;

     // Handle CORS preflight and exit if it's an OPTIONS request
    
    if(method === "POST"){
        if(action==="post1"){
            return res.status(200).json({"message":"Post method 1 sucessful"})
        }if(action ==="post2"){
            return res.status(200).json({"message":"Post method2 sucessful"})
        }
        if(action ==="post3"){
             const selectquery = `SELECT * FROM "user_people"`;
            await pool.query(selectquery).then((data)=>{
                return res.status(200).json({"message":"Post method3 sucessful","data":data.rows})
            }).catch((err)=>{
                return res.status(500).json({"message":"Error in fetching data from database","error":err.message})
            })
    }
     if(action ==="post4"){
        const {user_name,rollnumber}= req.body
        const insertquery = `INSERT INTO "user_people" (user_name,rollnumber) values($1,$2) RETURNING *`;
                                     //$1            $2  
        await pool.query(insertquery,[user_name,rollnumber])
        return res.status(200).json({"message":"DATA INSERTED SUCESSFULLY"})
     }
     }
}

//http://localhost:3000/api/post/Posts
//http://localhost:3000/api/post/Posts?action=post3
//query(string) query(string,array) --->method