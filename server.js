const express = require("express");
const bodyparser = require("body-parser");
const path = require("path");
const {exeQuery} = require("./db");




const app = express();
const PORT =  8089;
console.log("heooo")

app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json());
app.use(express.static("public"));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.get("/",async(req,res)=>{
    try{
        const products = await exeQuery("SELECT * FROM products ORDER BY created_at DESC");
        res.render("index",{products});
    }catch (err){
        console.error("WE HAVE ERROR",err);
        res.status(500).send("Error fatching products");
    }
});


app.get("/add",(req,res)=>{
    res.render("add-product");
})
app.post("/products",async(req,res)=>{
    try{
        const {name,description,price,category,image_url} = req.body;

        await exeQuery(
            "INSERT INTO products (name,description,price,category,image_url) VALUES(?,?,?,?,?)",
            [name,description,parseFloat(price),category,image_url]
        );
        res.redirect("/");
    }catch(err){
        console.error("Error adding product",err);
        res.status(500).send("Error adding product");
    }
})
app.get("/edit/:id",async(req,res)=>{
    try{
        const product = await exeQuery("SELECT * FROM products WHERE id =?",
            [req.params.id]);
        if (product.length === 0){
            return res.status(404).send("product not found");
        }
        res.render("edit-product",{product: product[0]});
    }catch (err){
        console.error("Error fatching product",err);
        res.status(500).send("Error fatching product");
    }
})

app.post("/products/:id",async(req,res)=>{
    try {
        const {name,description,price,category,image_url} = req.body;
        await exeQuery(
        "UPDATE products SET name = ? ,description = ? , price = ? , category = ? , image_url = ? WHERE id = ?",
            [name,description,parseFloat(price),category,image_url,req.params.id]
        );
        res.redirect("/");
    }catch(err){
        console.error("Error updating product",err);
        res.status(500).send("Error updating product");

    }
})


app.post("/products/:id/:delete",async(req,res)=>{
    try {
        await exeQuery("DELETE FROM products WHERE id = ?",[req.params.id]);
        res.redirect("/")
    }catch(err){
        console.error("Error deleting product",err);
        res.status(500).send("Error deleting product");
    }
})


app.listen(PORT,()=>{
    console.log(`http://localhost${PORT}`)
})
console.log("heooo")
