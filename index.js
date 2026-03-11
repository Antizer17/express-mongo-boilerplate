import app from './src/config/app.js'
import dbConnect from './src/config/dbConnect.js'
async function connectServer(){
try{
await dbConnect()
app.on('error',(err)=>{
throw err
console.error('Error',err)
})
app.listen(process.env.PORT || 3500,()=>console.log(`Listening on port ${process.env.PORT}`))
}catch(error){
console.error("Server error!")
}
}
connectServer();