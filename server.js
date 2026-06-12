const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

let properties = [

{
    title:"Luxury Villa",
    location:"Mumbai",
    price:"₹2.5 Crore",
    image:"https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    seller:"Rahul Sharma",
    phone:"9876543210",
    description:"Luxury villa with swimming pool and garden.",
    bedroom:4,
    bathroom:3
},

{
    title:"Modern Apartment",
    location:"Pune",
    price:"₹45,000/month",
    image:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    seller:"Priya Patel",
    phone:"9876500000",
    description:"Beautiful apartment near city center.",
    bedroom:2,
    bathroom:2
}

];

app.post("/signup",(req,res)=>{

    users.push(req.body);

    res.json({
        message:"Signup Successful"
    });

});

app.post("/login",(req,res)=>{

    const {email,password} = req.body;

    const user = users.find(
        u=>u.email===email &&
        u.password===password
    );

    if(user){

        res.json({
            success:true,
            message:"Login Successful"
        });

    }else{

        res.json({
            success:false,
            message:"Invalid Email or Password"
        });

    }

});

app.get("/properties",(req,res)=>{

    res.json(properties);

});

app.post("/add-property",(req,res)=>{

    properties.push(req.body);

    res.json({
        message:"Property Added"
    });

});

app.listen(5000,()=>{

    console.log("Server Running On Port 5000");

});