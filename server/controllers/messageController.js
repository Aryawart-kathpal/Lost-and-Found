const User = require('../models/User');
const CustomError = require('../errors');
const {StatusCodes} = require('http-status-codes');

// grab the other persons userId and just send the request if not already sent
// shouldn't already be friends also
const sendRequest = async(req,res)=>{
    const {userId} = req.body;

    const receiveUser = await User.findOne({_id:userId});
    const sendUser = await User.findOne({_id:req.user.userId});

    if(!receiveUser){
        throw new CustomError.NotFoundError(`No user exists with id : ${userId}`);
    }

    const alreadyFriend = receiveUser.friends.find((user)=>user.equals(sendUser._id));
    if(alreadyFriend){
        throw new CustomError.BadRequestError('You are already friend with that user');
    }

    const alreadySentRequest = receiveUser.requests.find((user)=>user.equals(sendUser._id));
    if(alreadySentRequest){
        throw new CustomError.BadRequestError('You have already sent request to that user');
    }

    receiveUser.requests.push(req.user.userId);
    // notification handle
    await receiveUser.save();

    res.status(StatusCodes.OK).json({msg:'Request sent successfully'});
}

// accept or not
// if already friend
// aapki request mein saamne vala user ho hi naa
const acceptRequest = async(req,res)=>{
    const {userId,status} = req.body;

    if(!status){
        throw new CustomError.BadRequestError('Please provide proper status value!!');
    }

    const receiveUser = await User.findOne({_id:userId});
    const currUser = await User.findOne({_id:req.user.userId});

    if(!receiveUser){
        throw new CustomError.NotFoundError(`No user exists with id : ${userId}`);
    }

    const alreadyFriend = currUser.friends.find((user)=>user.equals(receiveUser._id));

    if(alreadyFriend){
        throw new CustomError.BadRequestError('You are already friend with that user');
    }

    const isRequest = currUser.requests.find((user)=>user.equals(receiveUser._id));
    // console.log(currUser.requests);
    // console.log(isRequest);
    if(!isRequest){
        throw new CustomError.BadRequestError('No request was sent by the user');
    }

    // notification handling down
    if(status && status === true){
        currUser.requests = currUser.requests.filter((request)=> !request.equals(receiveUser._id));
        currUser.friends.push(receiveUser._id);

        receiveUser.friends.push(currUser._id);
        receiveUser.messages.push(
            {
                user:currUser._id,
                messages:[],
            }
        )
        sendUser.messages.push({
            user:receiveUser._id,
            messages:[],  
        })

        await receiveUser.save();
        await currUser.save();
    }
    else{
        currUser.requests = currUser.requests.filter((request)=> !request.equals(receiveUser._id)); 
        await currUser.save();
    }
    
    res.status(StatusCodes.OK).json({msg:'Request accepted successfully'});
}

// The primary issue seems to be with the type comparison when using .find() with Mongoose ObjectIds. Mongoose ObjectIds should be compared using the .equals() method instead of the == or === operators because they are objects, not plain strings.

const sendMessage = async(req,res)=>{
    // what to expect in body -> message and the receiver's id
    const {userId,message} = req.body;
    if(!message){
        throw new CustomError.BadRequestError("Message can't be empty!!");
    }

    // check if they are friends

    // user -> messages[array] -> {user , messages}
    const sendUser = await User.findOne({_id:req.user.userId});
    const receiveUser = await User.findOne({_id:userId});

    if(!receiveUser){
        throw new CustomError.NotFoundError(`No user find with id : ${userId}`);
    }

    const isFriend = receiveUser.friends.find((user)=>user.equals(sendUser._id));

    if(!isFriend){
        throw new CustomError.BadRequestError('Users are not friends to each other');
    }
    
    // cache the messages for further, don't store them in database

    const updateMessages = (user,otherUserId,message,status)=>{
        let userMessages = user.messages.find(msg=>msg.user.equals(otherUserId));

        if(!userMessages){
            userMessages ={user : otherUserId,messages:[]};
            userMessages.messages.push({message,status});
            user.messages.push(userMessages);
        }
        else{
            userMessages.messages.push({message,status});
        }
    }

    updateMessages(sendUser,receiveUser._id,message,'send');
    updateMessages(receiveUser,sendUser._id,message,'receive');



    await sendUser.save();
    await receiveUser.save();

    res.status(StatusCodes.OK).json({msg:'Message sent successfully!!'});
}

// an error I encountered here was, that in get request body is not defined, generally get requests use query for passing data
const getMessages = async(req,res)=>{
    const {userId} = req.body;

    const receiveUser = await User.findOne({_id : userId});
    if(!receiveUser){
        throw new CustomError.NotFoundError(`No user found with id : ${userId}`);
    }
    const currUser = await User.findOne({_id:req.user.userId});

    const isFriend = currUser.friends.find((user)=>user.equals(receiveUser._id));
    if(!isFriend){
        throw new CustomError.BadRequestError('Not a friend with this user');
    }

    const messages = currUser.messages.find((value)=>value.user.equals(receiveUser._id));

    return res.status(StatusCodes.OK).json({messages});
}

// should I let the messages stay in cache only??
module.exports = {sendRequest,acceptRequest,sendMessage,getMessages};