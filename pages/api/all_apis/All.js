export default function All(req,res){
    const method = req.method;
    const action = req.query.action;

    if(method === "POST"){
        if(action==="post1"){
            return res.status(200).json({"message":"Post method 1 sucessful"})
        }if(action ==="post2"){
            return res.status(200).json({"message":"Post method2 sucessful"})
        }
    }

    if(method === "GET"){
        if(action==="gets1"){
            return res.status(200).json({"message":"Get method 1 sucessful"})
        }if(action ==="gets2"){
            return res.status(200).json({"message":"Get method2 sucessful"})
        }
    }

    if(method === "PUT"){
        if(action==="put1"){
            return res.status(200).json({"message":"Put method 1 sucessful"})
        }if(action ==="put2"){
            return res.status(200).json({"message":"Put method2 sucessful"})
        }
    }

    if(method === "DELETE"){
        if(action==="deletes1"){
            return res.status(200).json({"message":"Delete method 1 sucessful"})
        }if(action ==="deletes2"){
            return res.status(200).json({"message":"Delete method2 sucessful"})
        }
    }
}
//http://localhost:3000/api/all_apis/All?action=post1
//http://localhost:3000/api/all_apis/All?action=post2
//http://localhost:3000/api/all_apis/All?action=gets1
//http://localhost:3000/api/all_apis/All?action=gets2
//http://localhost:3000/api/all_apis/All?action=put1
//http://localhost:3000/api/all_apis/All?action=put2
//http://localhost:3000/api/all_apis/All?action=deletes1
//http://localhost:3000/api/all_apis/All?action=deletes1