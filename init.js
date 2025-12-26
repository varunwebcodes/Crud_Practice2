const mongoose = require("mongoose");
const Student = require("./model/students")

main()
.then(()=>{
    console.log("connection successful")
}).catch((err)=>{
    console.log(err)
});

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/student')
}

const allStudents = [
  {
    name: "Amit Sharma",
    email: "amit.sharma@gmail.com",
    college: "Delhi University",
    phone: "9876543210",
    pincode: "110001"
  },
  {
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    college: "Amity University",
    phone: "9123456789",
    pincode: "201301"
  },
  {
    name: "Rahul Singh",
    email: "rahul.singh@gmail.com",
    college: "IIT Delhi",
    phone: "9988776655",
    pincode: "110016"
  },
  {
    name: "Neha Gupta",
    email: "neha.gupta@gmail.com",
    college: "Jamia Millia Islamia",
    phone: "9871234560",
    pincode: "110025"
  },
  {
    name: "Rohit Kumar",
    email: "rohit.kumar@gmail.com",
    college: "NSIT Delhi",
    phone: "9898989898",
    pincode: "110078"
  },
  {
    name: "Anjali Mehta",
    email: "anjali.mehta@gmail.com",
    college: "Manipal University",
    phone: "9765432109",
    pincode: "576104"
  },
  {
    name: "Vikas Yadav",
    email: "vikas.yadav@gmail.com",
    college: "Chandigarh University",
    phone: "9812345678",
    pincode: "140413"
  },
  {
    name: "Pooja Nair",
    email: "pooja.nair@gmail.com",
    college: "Mumbai University",
    phone: "9090909090",
    pincode: "400098"
  },
  {
    name: "Suresh Reddy",
    email: "suresh.reddy@gmail.com",
    college: "Osmania University",
    phone: "9444455555",
    pincode: "500007"
  },
  {
    name: "Kavya Jain",
    email: "kavya.jain@gmail.com",
    college: "Christ University",
    phone: "9877001122",
    pincode: "560029"
  }
];

Student.insertMany(allStudents)

//Esko start karna na bhulna node init.js