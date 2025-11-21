import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcryptjs'

export const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false,
    },
    securityQuestion: {
        question: { type: String, required: true },
        answerHash: { type: String, required: true },
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
}, {
    timestamps: true,
    toJSON: {
        transform: (doc, ret) => {
            delete ret.password

            return ret
        }
    }
})

userSchema.methods.compareSecurityAnswer = async (answer) => {
  return await bcrypt.compare(answer, this.securityQuestion.answerHash);
}


export default mongoose.model("User", userSchema)