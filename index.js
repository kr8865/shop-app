const express=require('express');//return function
const app=express();//return object
const path=require('path');
const mongoose=require('mongoose');
const seed=require("C:\\Users\\ACER\\OneDrive\\Desktop\\ecommerce_p\\seed.js");
const productRoute=require("./routes/product");
const ejsMate=require('ejs-mate');
app.use(express.urlencoded({extended:true}));
const methodOverride=require('method-override');
app.use(methodOverride('_method'));

app.engine('ejs',ejsMate); //ejs ka engine set kiya h 
app.set('view engine','ejs');//tells that view engine has to run ejs
app.set('views',path.join(__dirname,'views')); //tells that where is view folder located -ab humari js ko pta h view khn h


app.use(express.static(path.join(__dirname,'public')));//yeh humne btaya js ko ki humara public folder kidhr h


//seed();
mongoose.connect("mongodb://127.0.0.1:27017/shop-app")//it returns a promise
.then(()=>{
    console.log("connected db");

})
.catch((err)=>{
    console.log("error");


})
app.use(productRoute);//hr incoming req pr chlega






app.listen(8080,()=>{
    console.log("connected port");
})
