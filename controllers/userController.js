const UserModal = require('../schema/user')


const CreateUser = (async(req,res)=>{
 try {
    const body=req.body;
    console.log(body)
    if(!body.name)
    return  res.status(400).json({ message: "Name is required" });
    const user = await UserModal.create(body);
    console.log(user);
   return res.json({message:"User created successfully"})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

exports.CreateUser = CreateUser

const getUser = (async(req,res)=>{
 try {
    const user = await UserModal.find({age:{$gte:26}});
    console.log(user);
   return res.json({message:"User Found successfully",user:user})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

exports.getUser = getUser

const getUserByID = (async(req,res)=>{
 try {
  const Id= req.params.id;
    const user = await UserModal.findById(Id);
    console.log(user);
   return res.json({message:"User Found successfully",user:user})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})


exports.getUserByID = getUserByID

const getUserById = (async(req,res)=>{
 try {
  const name= req.query.name;
    const user = await UserModal.findOne({name:name});
    console.log(user);
    if(!user) return res.status(404).json({message:"User Not Found "})
   return res.json({message:"User Found successfully",user:user})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

exports.getUserById = getUserById

const updateUser = (async(req,res)=>{
 try {
  const body= req.body;
  const id= req.params.id;
    const user = await UserModal.updateOne({_id:id},{$set:body});
    console.log(user);
    if(!user) return res.status(404).json({message:"User Not Found "})
   return res.json({message:"User Found successfully",user:user})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

exports.updateUser = updateUser

const deleteUser = (async(req,res)=>{
 try {
  const id= req.params.id;
    const user = await UserModal.deleteOne({_id:id});
    console.log(user,"delete");
    if(!user) return res.status(404).json({message:"User Not Found "})
   return res.json({message:"User Found successfully",user:user})
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

exports.deleteUser = deleteUser


