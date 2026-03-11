import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
    username: {
        type:String,
        required: true,
        minlength:5,
        unique:true,
        trim:true
        }, 
    
        password: {
            type:String,
            unique:true,
            required:true,
            minLength: 5,
            maxLength:30
        },

        email: {
            type:String,
            unique:true,
            required:true,
            minLength: 5,
            maxLength:30
        }
        
        
}, {timestamps: true})
const User = mongoose.model('users', userSchema)
export default User;