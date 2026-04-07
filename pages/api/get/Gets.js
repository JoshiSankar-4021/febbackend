import pool from "../../../lib/db";
import { cors } from "../../../lib/cros";
export default async function Gets(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(cors(req,res)) return; // Handle CORS preflight and set headers

    if(method === "GET"){
        if(action==="gets1"){
            return res.status(200).json({"message":"Get method 1 sucessful"})
        }if(action ==="gets2"){
            return res.status(200).json({"message":"Get method2 sucessful"})
        }if (action === "gets3") {
    const selectquery = `SELECT * FROM "user_people"`;

    try {
        const data = await pool.query(selectquery);

        return res.status(200).json({
            message: "Get method3 sucessful",
            data: data.rows
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error in fetching data from database",
            error: err.message
        });
    }
}

        if(action ==="gets4"){
            const {people_id}= req.query
            const user = `select * from "user_people" where people_id=$1`
            const value = [people_id]
            await pool.query(user,value).then((data)=>{
                return res.status(200).json({"message":"Get method4 sucessful","data":data.rows})
            }).catch((err)=>{
                return res.status(500).json({"message":"Error in fetching data from database","error":err.message})
            })

        }
    }

}
//http://localhost:3000/api/get/Gets?action=gets3
//http://localhost:3000/api/get/Gets?action=gets4&people_id=1