const database=require("../database10/db1")
const loginStudent=async(req,res)=>{
    try{
        
       console.log(req.body); 
       const db=await database();
       const collection =db.collection('register');
       const result=await collection.findOne({username:req.body.username});
       if(result){
        if(result.password===req.body.password)
        {
            res.send({
                "status":"Login succesfulyy",
                "statuscode":200,
            })
        }
        else{
                res.send({
                "status":"Invalid Username",
                "statuscode":400,
            })
        }

       }
       else{
                res.send({
                "status":"User Not found",
                "statuscode":402,
            })
       }
    }
    catch(err)
    {
        res.send(err)
    }
}
module.exports= {loginStudent}