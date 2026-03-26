export default function Gets(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "GET"){
        if(action==="gets1"){
            return res.status(200).json({"message":"Get method 1 sucessful"})
        }if(action ==="gets2"){
            return res.status(200).json({"message":"Get method2 sucessful"})
        }
    }

}
//http://localhost:3000/api/get/Gets?action=get1