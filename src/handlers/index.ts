 import colors from 'colors';
 import User from '../models/User';
 import slug from 'slug';
 import { Request, Response } from 'express';
 import { checkPassword, hashPassword } from '../utils/auth';
 import { validationResult } from 'express-validator';

 export const createAccount = async (req: Request, res: Response) => {
    try {
        const { handle, name, email, password } = req.body;
    
        const slugHandle = slug(handle,'_');

        const handleExist = await User.findOne({ handle: slugHandle });
        if (handleExist) {
            return res.status(409).json({ message: 'Handle already registered' });
        }

        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        const hashedPassword = await hashPassword(password);
        await User.create({ handle: slugHandle, name, email, password: hashedPassword });
        return res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        console.error(colors.red.italic('Registration failed:'), error.message);
        return res.status(500).json({ message: 'Registration failed' });
    }
}
export const login = async (req: Request, res: Response) => {
    const {email, password } = req.body;  

    const userExist = await User.findOne({ email });
    if (!userExist) {
        return res.status(404).json({ message: 'Email not registered' });
    }
    const isPasswordValid = await checkPassword(password, userExist.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid password' });
    }
}
