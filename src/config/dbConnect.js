import mongoose from 'mongoose'

const dbConnect = async ()=>{
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
        console.log(`Connect to Database! ${connectionInstance.connection.host}`)
    }catch(err){
        console.error(`Connection failed`,err)
        process.exit(1)
    }
}
export default dbConnect;