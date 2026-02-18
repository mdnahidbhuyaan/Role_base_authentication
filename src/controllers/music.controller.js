const musicModel = require("../model/music.model");
const jwt = require('jsonwebtoken');


async function createMusic(req,res){
const token = req.cookies.token;

if(!token){
    return res.status(401).json({
        message:"Unauthorized"
    })
}
try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, )
    if(decoded.role !== "artist"){
        return res.status(403).json({message:"You don'g have access to create an music"})
    }

} catch (error) {
    return res.status(401).json({
        message:"Unauthorized"
    })
}
const {title} = req.body
const {uri} = req.file

}