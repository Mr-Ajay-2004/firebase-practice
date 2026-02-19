const express=require('express');

const db=require('../config/fb')


const batchfile=async(req,res)=>{
 try{
       const batch=db.batch(); 
        const newuser=db.collection('user').doc();
        const updateuser=db.collection('user').doc(req.params.id);
        const deleteuser=db.collection('user').doc(req.body.deleteId); 
        
        batch.set(newuser,{
            movie:"leo",
            availabelseats:22,
        })
        batch.update(updateuser,{age:21});
        batch.delete(deleteuser);
        
      await  batch.commit();
       res.status(200).json({
      message: "Batch operation successful",
      createdId: newuser.id,
      updatedId: updateuser.id,
      deletedId: deleteuser.id
    });
    }
    catch(err){
        console.error(err);
        
    }
}
module.exports=batchfile