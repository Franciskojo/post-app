import { Router } from 'express';
import auth from '../middleware/auth.js';
import { createPost, getMyPosts } from '../controllers/post.js';
import { validate } from '../middleware/validate.js';
import { createPostSchema, getPostsSchema } from '../validators/post.js';


const postRouter = Router();

postRouter.use(auth)

postRouter.post('/', validate(createPostSchema), createPost)
postRouter.get('/', validate(getPostsSchema), getMyPosts)
postRouter.get('/me', getMyPosts)

export default postRouter;