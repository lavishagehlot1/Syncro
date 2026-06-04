import httpStatus from "http-status";
import { user } from "../../models/auth.model.js";
import { generateToken } from "../../services/generateToken.js";
export const registerUser = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        if (!userName || !email || !password) {
            return res.status(httpStatus.BAD_REQUEST).json({
                message: "All fields are required"
            });
        }

        const existingUser = await user.findOne({ email });

        if (existingUser) {
            return res.status(httpStatus.CONFLICT).json({
                message: "User already exists"
            });
        }

        const newUser = await user.create({
            userName,
            email,
            password
        });

        return res.status(httpStatus.CREATED).json({
            message: "User registered successfully",
            newUser
        });

    } catch (err) {
        console.log(err.name);
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: "Server error"
        });
    }
};

export const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        if(!email||!password){
            return res.status(httpStatus.BAD_REQUEST).json({message:"All fields are required"});
        }
        
        const users=await user.findOne({email});
        if(!users){
            return res.status(httpStatus.NOT_FOUND).json({message:`User with email ${email} not found`});
        }

        const token=generateToken({
            payload:{
                id:users._id,
                email:users.email
            }
        });

        return res.status(httpStatus.OK).json({message:`User logged in successfully`, token});
    }catch(err){
        console.log(err.name);
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message:"Server error"});
    }
}