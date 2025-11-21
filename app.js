import express from 'express'
const app = express();
import authRouter from './routes/auth.routes.js'
import userRouter from './routes/users.routes.js';
import subscriptionsRouter from './routes/subscriptions.routes.js'
import {PORT} from './config/env.js'
import connectToDatabase from './database/mongodb.js'

app.use('/api/v1/auth',authRouter)
app.use('/api/v1/users',userRouter)
app.use('/api/v1/subscriptions',subscriptionsRouter)

app.get('/',(req,res)=>{
    res.send('From the express server')
})
app.listen(PORT, async ()=> {

        console.log(`server started on ${PORT}`)
            await connectToDatabase()    
    })
















// var path = require('path');
// var cookieParser = require('cookie-parser');
// var logger = require('morgan');

// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');


// app.use(logger('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

// app.use('/', indexRouter);
// app.use('/users', usersRouter);

// module.exports = app;
