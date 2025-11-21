import  {Router} from 'express'
const authRouter = Router()

authRouter.post('/signin',(req,res)=>res.send('signin'))
authRouter.post('/signup',(req,res)=>res.send('signup'))
authRouter.post('/signout',(req,res)=>res.send('signout'))
export default authRouter;
