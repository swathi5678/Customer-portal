import jwt from 'jsonwebtoken';
import { unauthorized } from '../utils/errors.js';

export const requireAuth = (req, _res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return next(unauthorized('Missing token'));
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (_error) {
    return next(unauthorized('Invalid or expired token'));
  }
};
