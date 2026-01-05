import { Router } from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import {
  approvePost,
  createUser,
  rejectPost,
  getAllUsers, // <-- add this
  getAdminPosts
} from '../controllers/admin.js';
import { validate } from '../middleware/validate.js';
import { createUserSchema, rejectPostSchema } from '../validators/admin.js';

const adminRouter = Router();

// All admin routes require auth + ADMIN role
adminRouter.use(auth, role(['ADMIN']))

// USERS
adminRouter.post('/users', validate(createUserSchema), createUser)
// Add this route to fetch all users
adminRouter.get('/users', getAllUsers)  

// POSTS
adminRouter.get('/posts', getAdminPosts)
adminRouter.patch('/posts/:id/approve', approvePost)
adminRouter.patch('/posts/:id/reject', validate(rejectPostSchema), rejectPost)

export default adminRouter;
