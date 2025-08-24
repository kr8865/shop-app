
//product schema --capital for constructor purpose 
const mongoose=require('mongoose');
const ProductSchema= new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true
    },
    img:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    desc:{
        type:String,
    }

});


let Product=mongoose.model('Product',ProductSchema);
module.exports=Product;