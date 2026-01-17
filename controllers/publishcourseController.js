const Course = require('../models/Course');

exports.publishCourse = async (req,res) => {
    try{
        const courseId = req.params.id;

        //Find Course

        const course = await Course.findById(courseId);

        if(!course){
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        //Ownership check (Contextual authorization)

        if(!course.instructor.equals(req.user._id)){
            return res.status(403).json({
                success: false,
                message: "You are not allowed to publish this course"
            });

        }

        //lifecycle Check

        if(course.status !== "draft"){
            return res.status(400).json({
                success: false,
                message: "only draft one can be published"
            });
        }

        //publish Course

        course.status = "published";
        await course.save();

        //response

        res.status(200).json({
            success: true,
            message: "Course Published Successfully",
            data: course
        });
    }
    catch(error){
        console.error("Publish course error:",error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}