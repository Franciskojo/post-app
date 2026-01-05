import { Router } from 'express'
import { login, me, refreshToken, setPassword } from '../controllers/auth.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, setPasswordSchema } from '../validators/auth.js';
import auth from '../middleware/auth.js'; 


const userRouter = Router()

userRouter.post('/login', validate(loginSchema), login)
userRouter.post('/set-password', validate(setPasswordSchema), setPassword)
userRouter.post('/refresh', refreshToken)
userRouter.get('/me', auth, me)

export default userRouter;