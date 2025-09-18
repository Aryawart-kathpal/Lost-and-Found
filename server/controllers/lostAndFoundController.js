//getAll getSingle Create Update Delete 
// Claim model
// claim process : when user is about to delete the request, we will ask him if the purpose got solved or not, if purpose got solved, then we will add it in claim model and then delete it from the lost-and-found model, then will ask for the feedback form(in success case) them, in which there will be status success and failure
// also add the user rating step at success
// feedback form model

// rating issue handle partner user
// average rating and count
// report route
// api/item/:id/report for report item
const LostAndFound = require(`../models/LostAndFound`);
const {StatusCodes} = require(`http-status-codes`);
const customError = require(`../errors`);
const cloudinary = require(`cloudinary`).v2;
const fs = require(`fs`);
const Report = require('../models/Report');
const User = require(`../models/User`);

const getAllItems = async(req,res)=>{
    const items = await LostAndFound.find({});
    res.status(StatusCodes.OK).json({items, count: items.length});
}

const createItem = async(req,res)=>{
    const {name, description, category, location, phone, status, images} = req.body;
    user = req.user.userId;
    if(!name || !description || !category || !location || !phone || !status || !images) {
        throw new customError.BadRequestError('Please provide all the credentials');
    }
    const item = await LostAndFound.create({name, description, category, location, phone, status, images, user});
    res.status(StatusCodes.OK).json({item});
}

const getSingleItem = async(req,res)=>{
    const {id} = req.params;
    const item = await LostAndFound.findOne({_id: id});
    if(!item) {
        throw new customError.notFoundError('No item found');
    }
    res.status(StatusCodes.OK).json({item});
}

const updateItem = async(req,res)=>{
    // name,description,category,location,phone,status,images,user
    const{id}=req.params;
    const{name,description,category,location,phone,images,user,status}=req.body;

    // images ka link here if uploaded

    if(!name && !description && !category && !location && !phone && !images && !user && !status)
    {
        throw new customError.BadRequestError('Please provide some value to update');
    }
    const item = await LostAndFound.findOne({_id: id});
    if(!item){
        throw new customError.notFoundError(`No item with id : ${id}`);
    }

    const updatedImages = [...item.images, ...images]
    item.images = updatedImages;
    await item.save();
    
    res.status(StatusCodes.OK).json({item});
    
}

const deleteItem = async(req,res)=>{
    console.log("delete item");
}

// iska frontend bnaana hai ya nhi baad mein dekhnege
const reportItem = async(req,res)=>{
    // email khud daal database se
    // name,issue,description,item,user,email
    const {name,issue,description,type} =req.body;
    const {id :itemId} = req.params;
    req.body.user=req.user.userId;

    const user = await User.findOne({_id: req.user.userId});
    req.body.email = user.email;

    const item = await LostAndFound.findOne({_id:itemId});
    if(!item){
        throw new customError.notFoundError(`No item exists with id : ${itemId}`);
    }
    req.body.item=itemId;
    const report = await Report.create({name,issue,description,type:'item',item:itemId,email:user.email,user:user._id});
    res.status(StatusCodes.CREATED).json({msg:"Item reported successfully"});
}

const imageUpload = async(req,res)=>{
    console.log("Start");
    if (!req.files/* || !req.files.image || !req.files.image.tempFilePath*/) {
        throw new customError.BadRequestError("Invalid file upload request");
    }
    console.log(req.files);
    const result = await cloudinary.uploader.upload(req.files.image.tempFilePath, {
        use_filename: true,
        folder: 'Lost-And-Found'
    });
    console.log(result);
    fs.unlinkSync(req.files.image.tempFilePath);
    // console.log(result); //  ->throgh this we know that using cloudinary our image is located at the link result.secure_url
    return res.status(StatusCodes.OK).json({image: {src: result.secure_url}});
}

module.exports={getAllItems,createItem,getSingleItem,updateItem,deleteItem,reportItem,imageUpload};
