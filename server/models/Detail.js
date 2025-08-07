import mongoose from "mongoose";

const DetailSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required : true,
        },
        description : {
            type : String,
        },
        price : {
            type : Number,
            required : true,
        },
        imageUrl : String,
    }, 
    {
        timestamps : true,
    },
);

export default mongoose.model('Detail', DetailSchema);