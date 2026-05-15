const express = require("express");
const app = express();
const PORT = 4000;

let collegeDetails = [];
app.use(express.json());
app.post("/add-college", (req, res) => {
    const newcollege = {
        clgName: req.body.clgName,
        clgCode: req.body.clgCode,
        clgAddress: req.body.clgAddress,
        clgContact: req.body.clgContact,
        clgEmail: req.body.clgEmail,

    };
    collegeDetails.push(newcollege);
    res.status(200).json({ message: "college added successfully", newcollege })
});
app.get("/get-college", (req, res) => {
    res.status(200).json({collegeDetails })
})


app.delete("/delete-college/:clgCode", (req, res) => {
    const clgCode = req.params.clgCode;
    collegeDetails = collegeDetails.filter((college) => college.clgCode !== clgCode);
    res.status(200).json({ message: "college deleted successfully" })
});





app.listen(PORT, () => {
    console.log("Server is running on port", PORT);

})