// index.js

import express from 'express';
import multer from 'multer';
import cors from 'cors';


import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';



import handleValidationErrors from './utils/handleValidationErrors.js';


import connectDB  from './db.js';

import * as UserController from './controllers/UserController.js'
import * as PostController from './controllers/PostController.js'
import * as ReviewController from './controllers/ReviewController.js'
import * as DetailController from './controllers/DetailController.js'




import {registerValidation, loginValidation, postCreateValidation, detailCreateValidation, reviewCreateValidation} from './validations.js';
import {validationResult} from 'express-validator';


import CheckAuth from './utils/CheckAuth.js';
import UserModel from './models/User.js';




const app = express();



const storage = multer.diskStorage({

destination: (_,__, cb) =>{
        cb(null, 'uploads');
},
filename:(_,file, cb) =>{
    cb(null, file.originalname);
},
});

const upload = multer({storage});

connectDB();


app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true,
  }));


app.use(express.json());


const client = new OAuth2Client('745269938005-pgb5cmmvdpi3803s7fnceh3ut79ghu7f.apps.googleusercontent.com');

const masterPassword = 'masterPassword';
const salt = await bcrypt.genSalt(10);
export const masterPasswordHash = await bcrypt.hash(masterPassword, salt);



app.post('/auth/google', async (req, res) => {
    const { token } = req.body;
    try {
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: '745269938005-pgb5cmmvdpi3803s7fnceh3ut79ghu7f.apps.googleusercontent.com',
      });
      const payload = ticket.getPayload();
      const { sub, email, name } = payload;
  
      let user = await UserModel.findOne({ email });
      if (!user) {
        user = new UserModel({
          email,
          fullName: name,
          role: 'customer',
          passwordHash: masterPasswordHash, 
        });
        await user.save();
      }
  
      const jwtToken = jwt.sign(
        {
          _id: user._id,
        },
        'secret123',
        {
          expiresIn: '30d',
        },
      );
  
      res.status(200).json({ user, token: jwtToken });
    } catch (error) {
      console.error('Error verifying Google token:', error);
      res.status(400).json({ error: 'Invalid token' });
    }
  });




  



app.use(cors());



app.use('/uploads', express.static('uploads'));

app.post('/upload',CheckAuth, upload.single('image'), (req,res) =>{
    res.json({
        url: `/uploads/${req.file.originalname}`,
    });
});




app.post('/auth/login', loginValidation,handleValidationErrors, UserController.login);
app.post('/auth/login/register', registerValidation, handleValidationErrors,UserController.register);
app.get('/auth/me', CheckAuth, UserController.getMe);





app.get('/posts',PostController.getAll);
app.get('/posts/:id',PostController.getOne);
app.post('/posts', CheckAuth, postCreateValidation, PostController.create);
app.delete('/posts/:id',CheckAuth, PostController.remove);
app.patch('/posts/:id',CheckAuth,postCreateValidation, PostController.update);


app.get('/details', DetailController.getAll);
app.get('/details/:id', DetailController.getOne);
app.post('/details', CheckAuth, detailCreateValidation, handleValidationErrors, DetailController.create);
app.delete('/details/:id', CheckAuth, DetailController.remove);
app.patch('/details/:id',  CheckAuth, detailCreateValidation, handleValidationErrors, DetailController.update);

app.get('/reviews', ReviewController.getAll);
app.post('/reviews', CheckAuth, reviewCreateValidation, ReviewController.create);



app.listen(3000, () => {
console.log("app is running");
});
