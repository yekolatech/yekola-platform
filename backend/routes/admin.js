const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const { getPlatformOverview, getAllUsers, updateUser } = require('../controllers/adminController');

const router = express.Router();

// All routes require super admin access
router.use(authenticate, authorize('super_admin'));

router.get('/overview', getPlatformOverview);
router.get('/users', getAllUsers);
router.patch('/users/:userId', updateUser);

module.exports = router;