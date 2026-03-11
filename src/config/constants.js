import dotenv from 'dotenv'
dotenv.config({
    path: './.env'
})
const MONGODB_NAME = 'backend-intro';
console.log(process.env.PORT)
console.log(process.env.MONGODB_URI)