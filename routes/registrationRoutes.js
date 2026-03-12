const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');

router.post('/events/:id/register', registrationController.registerForEvent);
router.get('/my-registrations', registrationController.getMyRegistrations);
router.delete('/registrations/:id', registrationController.cancelRegistration);

module.exports = router;