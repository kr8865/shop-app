const express=require('express');
const router=express.Router();//mini router kiunki main srf index.js k pss h
const Product=require("../models/Product"); //db m se find krnge product toh model jimmedar hga
router.use(express.urlencoded({ extended: true }));

router.get('/products',async (req,res)=>{
    let products=await Product.find({});
    res.render('index',{products});

})
router.get('/product/new',(req,res)=>{
    res.render("new");
})
router.post('/products',async (req,res)=>{
    let{name,img,price,desc}=req.body;
    await Product.create({name,img,price,desc});
    res.redirect("/products");


})
router.get('/products/:id',async (req,res)=>{
    let {id}=req.params;
    let foundproduct=await Product.findById(id);
    res.render('show',{foundproduct});


})
router.get('/products/:id/edit',async (req,res)=>{
    let {id}=req.params;
    let foundproduct=await Product.findById(id);
    res.render('edit',{foundproduct});


})
router.patch('/products/:id',async (req,res)=>{
    let{id}=req.params;
    let{name,img,price,desc}=req.body;
    await Product.findByIdAndUpdate(id,{name,img,price,desc});
    res.redirect(`/products/${id}`);
})
router.delete('/products/:id',async (req,res)=>{
    let{id}=req.params;
    let{name,img,price,desc}=req.body;
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
    
})

module.exports=router;