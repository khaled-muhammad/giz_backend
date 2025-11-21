import mongoose, { Schema } from "mongoose";

const addressSchema = new mongoose.Schema({
    profile: {type: mongoose.Types.ObjectId, ref: "Profile"},
    governorate: {
        type: String,
        required: true,
        trim: true,
    },
    city: {
        type: String,
        required: true,
        trim: true,
    },
    street: {
        type: String,
        required: true,
        trim: true,
    },
}, {
    timestamps: true,
})

export default mongoose.model("Address", addressSchema)