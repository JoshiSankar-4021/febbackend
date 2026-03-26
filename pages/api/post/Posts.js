export default function Posts(req,res){
    const method = req.method;
    const action = req.query.action;
    
    if(method === "POST"){
        if(action==="post1"){
            return res.status(200).json({"message":"Post method 1 sucessful"})
        }if(action ==="post2"){
            return res.status(200).json({"message":"Post method2 sucessful"})
        }
    }

}

//http://localhost:3000/api/post/Posts
//http://localhost:3000/api/post/Posts?action=post2