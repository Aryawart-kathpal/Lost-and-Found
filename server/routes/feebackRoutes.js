const express = require('express');
const router = express.Router();

const {getAllFeedbacks,getSingleFeedback,deleteFeedback,createFeedback}=require('../controllers/feedbackController');
const {authenticateUser,authorizePermissions} = require('../middleware/authentication');

router.route('/').get([authenticateUser,authorizePermissions('admin')],getAllFeedbacks);
router.route('/create').post(authenticateUser,createFeedback);
router.route('/:id').get([authenticateUser,authorizePermissions('admin')],getSingleFeedback).delete([authenticateUser,authorizePermissions('admin')],deleteFeedback);

module.exports=router;