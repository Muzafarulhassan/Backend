const express=require('express')

const app = express();

const path =require('path')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname ,'public')))

app.set('view engin', 'ejs')

app.get("/", function(req,res){
    res.render("index.ejs")
})

app.get("/profile/:username", function(req, res){
    res.send(`welcom ${req.params.username}`)

})


app.get("/auther/:username/:age", function(req, res){
    res.send(`welcom ${req.params.username}  ${req.params.age} `)

})

app.listen(3000, function(){
    console.log("its running")
})