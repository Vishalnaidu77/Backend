import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true
    },
    password: {
        type: String
    },
    refreshToken: {
        type: String
    }
}, { timestamps: true })

const userModel = mongoose.model('users', userSchema);

export default userModel;