const database=require("../database10/db1")
const getStudentList= async(req, res) => {
    try{
        const db=await database();
        const collection=db.collection('lavi');
        const result=await collection.find().toArray();
        res.send(result);
    }
  catch(err)
  {
   res.send(err); 
  }
}


const insertStudent=async(req,res)=>{
    try{
       console.log(req.body); 
       const db=await database();
       const collection =db.collection('lavi');
       const result=await collection.insertOne(req.body);
       if(result.acknowledged==true)
       {
        res.send({
            "status":"Data inserted succesfulyy",
            "statuscode":200,
            "data":result
        })
       }
       else{
        res.send({
            "status":"oops:something went wrong",
            "statuscode":400,
        })
       }
    }
    catch(err)
    {
        res.send(err)
    }
}

const updateStudent=async(req,res)=>{
    try{
       console.log(req.params.name); 
       const db=await database();
       const collection =db.collection('lavi');
       const result=await collection.updateOne({name:req.query.name},{ $set: req.body});
       if(result.acknowledged==true)
       {
        res.send({
            "status":"Data updated succesfulyy",
            "statuscode":200,
            "data":result
        })
       }
       else{
        res.send({
            "status":"oops:something went wrong",
            "statuscode":400,
        })
       }
    }
    catch(err)
    {
        res.send(err)
    }
}



const deleteStudent=async(req,res)=>{
    try{
       console.log(req.params.name); 
       const db=await database();
       const collection =db.collection('lavi');
       const result=await collection.deleteOne({name:req.params.name});
       if(result.acknowledged==true)
       {
        res.send({
            "status":"Data deleted succesfulyy",
            "statuscode":200,
            "data":result
        })
       }
       else{
        res.send({
            "status":"oops:something went wrong",
            "statuscode":400,
        })
       }
    }
    catch(err)
    {
        res.send(err)
    }
}

module.exports={getStudentList,insertStudent,updateStudent,deleteStudent}