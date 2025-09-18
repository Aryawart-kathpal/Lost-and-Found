const mongoose = require('mongoose');

//making reports controller
const reportSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,'Enter your name'],
        maxlength:[30,"Name can't be more than 30 words"],
    },
    email:{
        type:String,
        required:[true,'Please provide email'],
    },
    issue:{
        type:String,
        required:[true,'Write the issue'],
        maxlength:[30,"Issue length can't be greater than 30 words"],
    },
    description:{
        type:String,
        required:[true,"Please write the description"],
        maxlength:[300,"Description can't be more than 300 words"],
    },
    type:{
        type:String,
        enum:['item','user'],
        required:[true,'Please tell the type of report'],
    },
    reportedUser:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
    },
    item:{
        type:mongoose.Schema.ObjectId,
        ref:'LostAndFound',
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:[true,'Provide the user id'],
    },
}, {timestamps : true});

module.exports=mongoose.model('Report',reportSchema);