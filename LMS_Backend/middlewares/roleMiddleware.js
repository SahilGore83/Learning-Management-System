const authorize = (...roles) => {
    return (req,res,next) => {

        //check role

        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                message: "Access Denided: insufficient permission"
            });
        }

        //Special Case: Instructor approval

        if(req.user.role === "instructor" && !req.user.isApproved){
            return res.status(403).json({
                message: "Instructor not approved by Admin"
            });
        }
        next();
    };
};

module.exports = authorize;