const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();
const app = express();

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));
app.set("view engine", "ejs");

// Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const db = require("./config/database");

app.use("/", authRoutes);
app.use("/tasks", taskRoutes);


const PORT = 8081;

app.listen(PORT,(err)=>{
    if(!err){
        db();
        console.log('http://localhost:'+PORT);
        
    }

})
