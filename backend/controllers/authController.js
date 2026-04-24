import jwt from 'jsonwebtoken';
import { loginWithSap } from '../services/sapService.js';
import { badRequest, unauthorized } from '../utils/errors.js';

export const login = async (req, res, next) => {
  try {
    const { customerId, password } = req.body;
    if (!customerId || !password) {
      throw badRequest('customerId and password are required');
    }

    const auth = await loginWithSap({ customerId, password });
    if (!auth.isValid) {
      throw unauthorized(auth.message || 'Invalid credentials');
    }

    const token = jwt.sign({ customerId }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, customerId, message: auth.message || 'Login successful' });
  } catch (error) {
    next(error);
  }
};
