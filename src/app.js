const express = require('express')
const app=express();
const router=require('./routes/tasks.routes')
const chatRouter=require('./routes/chat.routes')
//app.use means use this function for every incoming request
app.use(express.json())

app.use((req,res,next)=>{
    // console.log("middleware is running");
    // next();
    // res.send("Blocked by Middleware"); 
    // console.log(req)
    console.log("MIDDLEWARE 1 IS RUNNING")
    console.log(`${req.method} ${req.url}`);

    // console.log(req.method);
    // console.log(req.url);
    // console.log(req.headers);

    next();
});
app.use((req,res,next)=>{
    console.log("MIDDLEWARE 2 IS RUNNING");
    console.log(`request receicved at ${new Date().toISOString()}`)

    next();
});
app.use("/tasks",router);
app.use("/chat",chatRouter)


module.exports=app;