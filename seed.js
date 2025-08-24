const mongoose=require('mongoose');
const Product=require("./models/Product");
const products=[
    {
        name:"iphone",
        img:"https://m.media-amazon.com/images/I/61zwK7mmLtL._UF1000,1000_QL80_.jpg",
        price:13000,
        desc:"bahut mhnga h yrr"
    },
    {
        name:"book",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp_SN-AeblwZVqA_q8THnP_uvHxtmwnHbcBQ&s",
        price:"250",
        desc:"ise pdho yeh bahut imp h"
    },
    {
        name:"pen",
        img:"https://cdn.dribbble.com/userupload/23806508/file/original-6f33cdcaabb9ddffebc596a7643f6269.jpg?format=webp&resize=400x300&vertical=center",
        price:"20",
        desc:"jaduai pen h "
    },
    {
        name:"pencil",
        img:"https://cdn.dribbble.com/userupload/23806508/file/original-6f33cdcaabb9ddffebc596a7643f6269.jpg?format=webp&resize=400x300&vertical=center",
        price:"40",
        desc:"pencil h"
    }
];
async function seedDB(){
    await Product.deleteMany({});
    await Product.insertMany(products); //model ko seed krnge with array
    //insertmany returns a promise
    console.log("inserted scueesfully");
}
module.exports=seedDB;