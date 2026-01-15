import mongoose from 'mongoose';

export interface IUser {
    handle: string;
    name: string;
    email: string;
    password: string;
}

const userSchema = new mongoose.Schema({
    handle: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
});

export default mongoose.model<IUser>('User', userSchema);