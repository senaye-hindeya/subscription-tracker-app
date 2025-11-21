import {Router} from 'express'
const userRouter = Router()

userRouter.get('/users',(req,res)=>res.send({Title:'send all users'}))
userRouter.post('/users',(req,res)=>res.send({title:'post a user'}))
userRouter.put('/:id',(req,res)=>res.send({title:'get user details  '}))

export default userRouter;