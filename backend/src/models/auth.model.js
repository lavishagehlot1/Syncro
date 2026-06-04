import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
});
userSchema.pre('save',async function(){
    if(this.isModified('password')){
        const salt=await bcrypt.genSalt(12);
        this.password=await bcrypt.hash(this.password,salt);
    }
})

userSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
}

export const user=mongoose.model('User',userSchema);
