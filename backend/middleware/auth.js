import jwt from 'jsonwebtoken'


const authUser = async (req,res,next)=>{
    const {token} = req.headers;
    if(!token){
        return res.json({success:false,message:"Not authorised login again"})
    }
    try {
        const decodedToken = jwt.verify(token,process.env.JWT_SECRET);
        console.log("AHA")
        req.body.userId = decodedToken.id;
        next()
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

export default authUser