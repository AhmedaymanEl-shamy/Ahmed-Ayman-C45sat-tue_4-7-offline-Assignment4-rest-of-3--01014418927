const fs = require("node:fs")
const express = require("express")
const { log } = require("node:console")

const app = express()

const users = JSON.parse(fs.readFileSync("./users.json",{encoding:"utf-8"}))

//POST

app.post("/user",express.json(),(req,res,next)=>{

    const {email} = req.body

      const checker  =  users.find((ele)=>{
           return ele.email === email
        })

        if(checker){

            return res.json({massage:"email already exist"}) 
        }


       return next()
    

},(req,res,next)=>{
    console.log(req.body);
    
    const {email,name,password}=req.body
    users.push({id : users.length + 1,email,name,password})
    console.log(users);
    
    fs.writeFileSync("./users.json",JSON.stringify(users),{encoding:"utf-8"})
    res.json({massage :"user added successfully"})

})

//PATCH

app.patch("/user/:id",express.json(),(req,res,next)=>{

    const id = req.params.id
    console.log(id);
    
    const userIndex = users.findIndex((ele) =>{
        
        
        return ele.id == id
        
    });
    console.log(userIndex);

         if (userIndex == -1) {
            
            return res.status(404).send({massage:"User not found"});
         }
         
         console.log(req.body);
         Object.assign(users[userIndex],req.body)
                fs.writeFileSync('./users.json',JSON.stringify(users),{encoding:'utf-8'})
             res.send({massage:"user updated successfully"})
       
})

// DELETE

app.delete("/user/:id",express.json(),(req,res,next)=>{

    const id = req.params.id
    console.log(id);
    
    const userIndex = users.findIndex((ele) =>{
        
        
        return ele.id == id
        
    });
    console.log(userIndex);

         if (userIndex == -1) {
            
            return res.status(404).send({massage:"User not found"});
         }
         
         console.log(req.body);
                users.splice(userIndex,1)
                fs.writeFileSync('./users.json',JSON.stringify(users),{encoding:'utf-8'})
             res.send({massage:"user deleted successfully"})
       
})

app.get("/user/getByName",(req,res,next)=>{
    
    const {name} = req.query;
     console.log(name);

     const userName = users.find((ele)=>{
     return   ele.name === name
     })

     if(!userName){

        return res.status(404).json({massage:"user not found"})
     }
        


    res.json(userName)
})

app.get("/user",(req,res,next)=>{


      return res.json(users)
})
app.get("/user/filter",(req,res,next)=>{

    const {minAge} = req.query
    
    const userAge = users.filter((ele)=>{
    return ele.age >= minAge
    })
        console.log(!userAge);
        
    if(userAge.length === 0 ){

        return res.status(404).json({massage:"user not found"})
    }

      return res.json(userAge)
})

app.get("/user/:id",(req,res,next)=>{

   const id = req.params.id

    const userById = users.find((ele)=>{
        return ele.id == id
    })

    if(!userById){

        return res.status(404).json({massage:"user not found"})
    }
   

    return res.json(userById)

})

const port = 3000
app.listen(port,()=>{
    console.log("server running on port",port);
    
})

