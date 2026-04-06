import pool from "../../../lib/db";
export default async function Deletes(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "DELETE"){
        if(action==="deletes1"){
            return res.status(200).json({"message":"Delete method 1 sucessful"})
        }if(action ==="deletes2"){
            return res.status(200).json({"message":"Delete method2 sucessful"})
        }
        if(action ==="deletes3"){
            const {people_id}= req.query
            const deletequery = `DELETE FROM "user_people" where people_id=$1`
            const value = [people_id]
            await pool.query(deletequery,value)
            return res.status(200).json({"message":`DELETED PEOPLE WITH ID ${people_id} SUCCESSFULLY`})
        }
    }

}
//http://localhost:3000/api/delete/Deletes?action=deletes1
//http://localhost:3000/api/delete/Deletes?action=deletes3&people_id=1