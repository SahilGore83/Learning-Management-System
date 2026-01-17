const express = require('express');
const router = express.Router();
const authorize = require('../middlewares/roleMiddleware')
const protect = require('../middlewares/authMiddlerware')


router.post(
    "/courses",
    protect,
    authorize("instructor")
)

router.patch(
    "/users/:id/approve",
    protect,
    authorize("admin")
)

router.post(
    "/course/:id/enroll",
    protect,
    authorize("student")
)