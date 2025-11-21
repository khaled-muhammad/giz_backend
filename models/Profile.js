import mongoose, { Schema } from "mongoose";
import { userSchema } from "./User.js";

const profileSchema = new mongoose.Schema({
    user: userSchema,
    phone: {
        type: String,
        required: false,
        trim: true,
    },
    mailing_list: {
        type: Boolean,
        required: true,
        default: false,
    },
    preferred_method: {
        type: String,
        required: true,
        default: 'delivery',
        enum: ['delivery', 'pickup']
    }
}, {
    timestamps: true,
})

export default mongoose.model("Profile", profileSchema)