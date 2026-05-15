const express = require("express");
const app = express();
const PORT = 4000;
const connection=require("./config/db");
app.use(express.json())

connection();
 const studentRouter=require("./routes/StudentRouter"); 
const collegeRouter=require("./routes/collegeRouter");

 app.use("/students",studentRouter);
 app.use("/colleges",collegeRouter);



app.listen(PORT, () => {
    console.log("Server is running on port", PORT);

})