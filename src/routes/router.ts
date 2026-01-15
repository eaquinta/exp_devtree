
import { Router } from 'express';
import { body } from 'express-validator';

import { createAccount } from '../handlers';

const router = Router();

// Routing
router.post('/auth/register',
    body('handle').isString().trim().toLowerCase().isLength({ min: 3, max: 20 }).withMessage('Handle must be between 3 and 20 characters'),
    body('name').isString().trim().isLength({ min: 3, max: 20 }).withMessage('Name must be between 3 and 20 characters'),
    body('email').isEmail().trim().toLowerCase().withMessage('Email is not valid'),
    body('password').isString().trim().isLength({ min: 6, max: 20 }).withMessage('Password must be between 6 and 20 characters'),
    createAccount);

export default router;