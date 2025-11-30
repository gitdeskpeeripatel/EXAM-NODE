const { default: mongoose } = require("mongoose");

const db=async()=>{
    try {
        await mongoose.connect('mongodb+srv://phpatelsd21_db_user:12345@cluster0.kvd80yr.mongodb.net/exam-task-pr');
        console.log("Database connected!");
    } catch (error) {
        console.log(error.message);
    }
}

module.exports=db;