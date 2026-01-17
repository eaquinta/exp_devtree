
import { Router } from 'express';
import { body } from 'express-validator';

import { createAccount, login } from '../handlers';
import { handleValidation } from '../middleware/Validations';

const router = Router();

router.get("/", async (req, res) => {
    res.send("Api is working");
});
// Routing
router.get('/auth/register',
    body('handle').isString().trim().toLowerCase().isLength({ min: 3, max: 20 }).withMessage('Handle must be between 3 and 20 characters'),
    body('name').isString().trim().isLength({ min: 3, max: 20 }).withMessage('Name must be between 3 and 20 characters'),
    body('email').isEmail().trim().toLowerCase().withMessage('Email is not valid'),
    body('password').isString().trim().isLength({ min: 6, max: 20 }).withMessage('Password must be between 6 and 20 characters'),
    handleValidation,
    createAccount
);

router.get('/auth/login',
    body('email').isEmail().trim().toLowerCase().withMessage('Email is not valid'),
    body('password').isString().trim().isLength({ min: 6, max: 20 }).withMessage('Password must be between 6 and 20 characters'),
    login
);


export default router;