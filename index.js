// const fs = require('fs');

// try {
//     const data = fs.readFileSync('file.txt', 'utf8');
//     console.log("This is the content to be read", data);
// } catch (err) {
//    console.error(err); 
// }

// //creating a simple server
// const http = require('http');

// const server = http.createServer((req, res) =>{

//   const url = req.url;

//   if(url === '/'){
//      res.writeHead(
//     200,
//     {
//       'content-type': 'text/plain'
//     }
//   );

//   res.end('Hello, this is your response');
//   }

//    else if(url === '/signup'){
//      res.writeHead(
//     200,
//     {
//       'content-type': 'text/plain'
//     }
//   );

//   res.end('this is signup route');
//   }

//   else if(url === '/login'){
//      res.writeHead(
//     200,
//     {
//       'content-type': 'text/plain'
//     }
//   );

//   res.end('this is login route');
//   }

//   else{
//      res.writeHead(
//     404,
//     {
//       'content-type': 'text/plain'
//     }
//   );

//   res.end(`${url} route does not exist on this server`);
//   }
 
// });


// const port = 5000;

// server.listen(port, () =>{
//   console.log(`Server is running on port ${port}...`);

  //Update your index.js file

const app = require('./App');
const mongoose=require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.DATABASE_URI).then(()=>{
  console.log("Database Connection Successful");
}).catch((err)=>{
  console.log(err)
})




const port = 5000;

app.listen(port, () =>{
  console.log(`Server is running on port ${port}...`);
});


