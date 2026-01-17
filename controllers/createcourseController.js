const Course = require('../models/Course');

exports.createCourse = async (req,res)=> {
    try{
        const {title, description, price} = req.body;

        // basic Validation
        if(!title || !description){
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        // Create Course (OwnerShip Comes from token not from client)

        const coursePrice = price ? Number(price) : 0

        const course = await Course.create({
            title,
            description,
            price: coursePrice || 0,
            isPaid: coursePrice>0,
            instructor: req.user._id
        });

        //response
        res.status(201).json({
            success: true,
            message: "Course created successfully",
            data: course
        });

    }
    catch(error){
         console.error("Create course error:", error)

         res.status(500).json({
            success: false,
            message: "Internal server error"
         });
    }
}