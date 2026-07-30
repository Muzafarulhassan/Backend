//fundamental of js:
//array and object 
//function.return
//async js coding



// var array=[1,2,3,4,5];
// //forech map filter find indexOf 
// array.forEach(function(val){

//     console.log("helo",val)
// })


// var arr=[1,2,3,4,5];  // map is use to create a new arrary by appling a functioin to each original element of array  
//  var  newarr= arr .map (function(val){
//     return val
   
// })
//  console.log("array",newarr)


// var arr= [1,2,3,4,5]
// var newarr=  arr.filter(function(val){
//     if(val >= 3){return true}
//     else return false;
// })
// console.log("arr",newarr)



// var arr=[1,2,3,4,5,12 ]
// var newarr=arr.find(function(val){
//     if(val ===12 ){return val}
// })
// console.log("arr",newarr)



// object

// var obj={
//     name:"muzafar",
//     age:25
// }
// Object.freeze(obj)
// obj.age=12


// function abs(){
// return 12
// }
// var ans= abs()
// console.log("fwe",ans)







// async function abd() {
// var blod= await fetch(`https://randomuser.me/api/`);
// var ans =  blod.json();
// console.log(ans)
// }
// abd();


//jason ki file bana na ka liay terminal ma ga ka npm init kar ka enter enter karna ha 


// writefile     file banata ha
// appendfile    file ma type karta ha
// copyfile      file ko copy kartaha
// rename        file ko rename karta ha
// unlink        file ko delete karta ha
// rmdir         empty folder delete karta ha
// rm            fill folder delete karta ha
// http          server banataha

// const fs = require('fs');

// const fs = require('fs');

// fs.appendFile("hey.txt"," hey hi",function(err){
//     if(err)console.error(err)
//         else console.log("don")
// })


// fs.rename("hey.txt","hlo.txt",function(err){
//          if(err)console.error(err)
//         else console.log("don")
// })
 
// fs.copyFile("hlo.txt","./copy/chacha.txt",function(err){
//     if(err)console.error(err)
//         else console.log("done")
// })




// fs.unlink("hlo.txt", function(err){
//     if(err)console.error(err)
//         else console.log("done")
// })

// fs.rmdir("img",function(err){
//     if(err)console.error(err)
//         else console.log("remove")
// })


// fs.rm("copy",{recursive:true},function(err){
//     if(err)console.error(err)
//         else console.log("remove")
// })



// const http=require('node:http')
// const server= http.createServer(function(req,res){
//     res.end("hlo world")
// })
// server.listen(3000);






//npm under standing

// installing &unistalling anykhing basics & advance      install ka liay browser par ga ka npm search karna ha or npm ma joke search ka ka one-lone-joke ko open kat ka install paga ka copy kar ka terminal par past karna ha

//install ka liay npm i name

//uninstall ka liay uninstall name

//dependencies  packiges ki dependenices

//devdependencies  aisy packige go  developing ma cam ay ga







//express.js framework
//inrtoduction to express.js express.js aik npm packige ha , framework ha ,manage everything receving the request snd give the response


//setting up a basic express application 
//routing
//miidleleware    request ko modify karta ha
//request & response handling
//error handling
















// const express= require("express")
// const app = express()

// app.get('/', (req, res) => {
//   res.send('Hello World')
// })

// app.listen(3000,)


//  const express = require('express');
// const app = express();
// app.use(express.json())

// app.use(express.urlencoded({extended:true}))

// app.use(function(req,res,next){
//     console.log("middlewere chla")
//     next()
// })
// app.use(function(req,res,next){
//     console.log("middlewere chla aik bar or" )
//     next()
// })
// app.get("/", function(req,res){
//     res.send("champion mare noor");
// })

// app.get("/about", function(req,res){
//     res.send("about chal");
// })

//     app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something broke!');
// });


// app.listen(5000);







// form handling  and working with the  form 




// data storage
// types of DBS 
// what & way
// terminologies-s-collrction,document,schemas,key, models   mean first create data base -> second create collection ->  third  create  documenr




//mongodb installation
//mongodb connection
//schema
//modle
//create read update delete








// authantication & authrization 




