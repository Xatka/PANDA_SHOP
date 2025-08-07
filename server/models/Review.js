import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
    {
        text: {
            type: String,
            required: true,
        },
        grade: {
            type: Number,
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,  
            ref: 'User',
            required: true
        },
    },
    {
        timestamps: true,
    },
);

export default mongoose.model('Review', ReviewSchema);
