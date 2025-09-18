const express = require('express');
const router = express.Router();

const {authenticateUser,authorizePermissions}=require('../middleware/authentication');
const {getAllReports,getSingleReport,deleteReport} = require('../controllers/reportController');

router.route('/').get([authenticateUser,authorizePermissions('admin')],getAllReports);
router.route('/:id').get([authenticateUser,authorizePermissions('admin')],getSingleReport).delete([authenticateUser,authorizePermissions('admin')],deleteReport);

module.exports=router;