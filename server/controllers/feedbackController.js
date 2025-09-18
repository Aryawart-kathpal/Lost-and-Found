const Feedback = require('../models/Feedback');
const {StatusCodes} = require('http-status-codes');
const User = require('../models/User');
const CustomError=require('../errors');

const getAllFeedbacks = async(req,res)=>{
    const feedbacks = await Feedback.find({});
    res.status(StatusCodes.OK).json({feedbacks,count:feedbacks.length});
}

const getSingleFeedback = async(req,res)=>{
    const {id} = req.params;
    const feedback = await Feedback.findOne({_id:id});
    if(!feedback){
        throw new CustomError.BadRequestError(`No feedback exists with id : ${id}`);
    }
    res.status(StatusCodes.OK).json({feedback});
}

const createFeedback = async(req,res)=>{
    // name,email,type,description,user
    const {type,description}=req.body;
    const user= await User.findOne({_id:req.user.userId});
    const feedback = await Feedback.create({name:user.name,email:user.email,user:req.user.userId,type,description});

    res.status(StatusCodes.CREATED).json({msg:"Feedback created successfully"});
}

const deleteFeedback= async(req,res)=>{
    const {id}=req.params;
    const feedback =await Feedback.findOneAndDelete({_id:id});
    if(!feedback){
        throw new CustomError.BadRequestError(`No feedback exists with id : ${id}`);
    }
    res.status(StatusCodes.OK).json({msg:"Feedback deleted successfully"});   
}

module.exports ={getAllFeedbacks,getSingleFeedback,createFeedback,deleteFeedback};