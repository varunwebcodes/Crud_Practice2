const express = require("express");
const app = express()
const mongoose = require("mongoose")
const path = require("path")
const methodOverride = require("method-override");
const Student = require("./model/students")


app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"))

main()
.then(()=>{
    console.log("connection successful")
}).catch((err)=>{
    console.log(err)
})

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/student');
}

//Index route
app.get("/students",async(req,res)=>{
    let students = await Student.find()
    res.render("index.ejs",{students})
})

//view route
app.get("/students/:id/view",async(req,res)=>{
    const {id} = req.params;
    const student = await Student.findById(id);
    if(!student){
        return res.send("Student not Found");
    }
    res.render("view.ejs", { student })
});

//Edit route
app.get("/students/:id/edit",async(req,res)=>{
    const {id} = req.params;
    const student = await Student.findById(id)
     if(!student){
        return res.send("Student not Found");
    }
    res.render("edit.ejs",{student})
})

//Update Route After Edit btn
app.put("/students/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Student.findByIdAndUpdate(id, req.body, { runValidators: true });
    // Redirect to the view page after update
    res.redirect(`/students/${id}/view`);
  } catch (err) {
    res.send("Error updating student: " + err.message);
  }
});

//Delete route
app.delete("/students/:id", async(req,res)=>{
    const {id} = req.params;
    await Student.findByIdAndDelete(id);
    res.redirect("/students")
})

app.get("/",(req,res)=>{
    res.send("working root")
})

app.listen(3000,()=>{
    console.log("server is listing port on port 3000");
})