export default function Deletes(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "DELETE"){
        if(action==="deletes1"){
            return res.status(200).json({"message":"Delete method 1 sucessful"})
        }if(action ==="deletes2"){
            return res.status(200).json({"message":"Delete method2 sucessful"})
        }
    }

}
//http://localhost:3000/api/delete/Deletes?action=deletes1