// name,type['positive','negative','suggestion'],description,user
const mongoose = require('mongoose');

const feedbackSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,'Please provide name'],
        maxlength:[30,"Name can't be more than 30 characters"],
    },
    email:{
        type:String,
        required:[true,'Please provide email'],
    },
    type:{
        type:String,
        enum:{
            values:['positive','negative','feedback'],
            message:'{VALUE} is not supported',
        },
        required:[true,'Please provide Feedback type'],
    },
    description:{
        type:String,
        required:[true,'Please provide description'],
        maxlength:[300,"Description can't be more than 300 words"],
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:[true,'Please provide the user linked'],
    },
},{ timestamps : true });

module.exports = mongoose.model('Feedback',feedbackSchema);