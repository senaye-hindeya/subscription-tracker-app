import {Router} from 'express'
const subscriptionsRouter = Router();   

// const subscriptionsController = {
//     getAll: (req, res) => res.send('Get all subscriptions'),
//     getOne: (req, res) => res.send(`Get subscription with ID ${req.params.id}`),
//     create: (req, res) => res.send('Create a new subscription'),
//     update: (req, res) => res.send(`Update subscription with ID ${req.params.id}`),
//     delete: (req, res) => res.send(`Delete subscription with ID ${req.params.id}`)
// };

// REST API routes
subscriptionsRouter.get('/', (req, res) => res.send('Get all subscriptions')); // GET all subscriptions
subscriptionsRouter.get('/:id', (req,res)=>res.send(`Get subscription with ID`)); // GET a single subscription
subscriptionsRouter.post('/',   (req,res)=> res.send('Create a new subscription')); // CREATE a new subscription
subscriptionsRouter.put('/:id',  (req,res)=> res.send(`Update subscription with ID ${req.params.id}`)); // UPDATE a subscription
subscriptionsRouter.delete('/:id', (req,res)=>res.send(`Delete subscription with ID ${req.params.id}`)); // DELETE a subscription

export default subscriptionsRouter;

