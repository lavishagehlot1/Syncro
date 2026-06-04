import httpStatus from 'http-status';
import { verifyToken } from '../services/generateToken';

export const authMiddleware=(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        console.log('Auth Header:', authHeader); // Debugging line to check the auth header
        if(!authHeader||!authHeader.startsWith('Bearer')){
            return res.status(httpStatus.UNAUTHORIZED).json({message:"No token provided"});
        };
        const token=authHeader.split(' ')[1];
        const decode=verifyToken(token);
        req.user=decode.payload;
        next();


    }catch(err){
            console.log(err.name);
            return res.status(httpStatus.UNAUTHORIZED).json({message:"Unauthorized"});
    }
};