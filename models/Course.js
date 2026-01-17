const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
    },

    description: {
        type: String,
        required: true,
        trim: true,
    },

    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usser",
        required: true,
    },

    status:{
        type: String,
        enum: ["draft", "published", "archived"],
        default: "draft",
    },

    price: {
        type: Number,
        default: 0,
        min:0,
    },

    isPaid: {
        type: Boolean,
        default: false
    },

},
{
    timestamps: true,
}
);

module.exports = mongoose.model("Course", courseSchema)