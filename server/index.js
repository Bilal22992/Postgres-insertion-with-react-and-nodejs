import express from "express";
import cors from "cors";
import pg from "pg";

let data ={};
let number =0;
const app = express();
app.use(cors());
app.use(express.json());

const db = new pg.Client({
    host:"localhost",
    database:"country",
    port :5432,
    user:"postgres",
    password:"root"

})

db.connect();

db.query("select * from sample",(err,res)=>{

    if(err){
        console.log(err.stack);
    }
   console.log( res.rows);
   number=res.rows.length;
})
app.post("/",(req,res)=>{
     data =req.body;
     
    db.query("insert into sample (id,name) values ($1,$2)",[number+1,data.name])
    res.json({ success: true});
})
console.log(data);

app.listen("5000",()=>{
    console.log("Server running successfully");
})