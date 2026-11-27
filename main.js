const express=require("express");
const app=express();
app.use(express.json())
const notesRouter=require('./routes/notes.routes');

app.use("/api/notes",notesRouter);

app.listen(8081,()=>{
    console.log("server is  running")
});