export default function Puts(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "PUT"){
        if(action==="put1"){
            return res.status(200).json({"message":"Put method 1 sucessful"})
        }if(action ==="put2"){
            return res.status(200).json({"message":"Put method2 sucessful"})
        }
    }

}
//http://localhost:3000/api/put/Puts?action=put2