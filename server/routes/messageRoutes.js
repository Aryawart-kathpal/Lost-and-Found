const express = require('express');
const router = express.Router();

const {authenticateUser,authorizePermissions} = require('../middleware/authentication');
const {sendRequest,acceptRequest,sendMessage,getMessages}= require('../controllers/messageController');

router.route('/acceptRequest').patch(authenticateUser,acceptRequest);
// take id, from body and accept or deny the request
router.route('/sendRequest').patch(authenticateUser,sendRequest);
router.route('/send').post(authenticateUser,sendMessage);
router.route('/getMessages').post(authenticateUser,getMessages);

module.exports = router;