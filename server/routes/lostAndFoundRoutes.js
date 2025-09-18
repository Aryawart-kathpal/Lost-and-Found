const express = require('express');
const router=express.Router();

const {getAllItems,getSingleItem,createItem,updateItem,deleteItem,reportItem,imageUpload}=require('../controllers/lostAndFoundController');
const{authenticateUser,authorizePermissions}=require('../middleware/authentication');

router.route('/').get(getAllItems).post(authenticateUser,createItem);
router.route('/upload').post(authenticateUser,imageUpload);
router.route('/report/:id').post(authenticateUser,reportItem);//report user can also be added
router.route('/:id').get(authenticateUser,getSingleItem).delete(authenticateUser,deleteItem).patch(authenticateUser,updateItem);// check permissions

module.exports=router;