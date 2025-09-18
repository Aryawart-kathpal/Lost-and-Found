const Report = require('../models/Report');
const {StatusCodes} = require('http-status-codes');
const CustomError = require('../errors');

const getAllReports = async(req,res)=>{
    const reports = await Report.find({});

    res.status(StatusCodes.OK).json({reports});   
}

const getSingleReport = async(req,res)=>{
    const {id} = req.params;
    const report = await Report.find({_id:id});

    res.status(StatusCodes.OK).json({report});
}

const deleteReport = async(req,res)=>{
    const {id} = req.params;
    const report = await Report.findOneAndDelete({_id:id});
    if(!report){
        throw new CustomError.BadRequestError(`No item found with id : ${id}`);
    }
    res.status(StatusCodes.OK).json({msg:"Successful report deletion"});
}

module.exports={getAllReports,getSingleReport,deleteReport};