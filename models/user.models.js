import mongoose from 'mongoose';
import { DB_URI } from '../config/env.js';
import { Timestamp } from 'mongodb';
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'username is required'],
        unique: true,
        minlength: [3, 'Username must be at least 3 characters long'],
    
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    },
    password: {
        type: String,
        required: true, 
        minlength: [6, 'Password must be at least 6 characters long']
        }, options:{timestamps:true}
    })
export default mongoose.model('User', userSchema);