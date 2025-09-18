require('dotenv').config();
require('express-async-errors');

const express = require('express');
const app = express();
const passport = require('passport');
const session = require('express-session');

require('./controllers/passport');

// other packages
const morgan = require('morgan');
const fileUpload = require('express-fileupload');

const cloudinary = require('cloudinary').v2;
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,  
});

//socket connection
const http = require('http');
const server = http.createServer(app);
const {Server} = require('socket.io');
const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:5173",
        credentials: true,
    }
});
//db
const connectDB = require('./db/connect');

// redis client
const client = require('./client');

//middlewares
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimiter = require('express-rate-limit');
const errorHandlerMiddleware = require('./middleware/error-handler');
const notFoundMiddleware = require('./middleware/not-found');

//routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const itemsRoutes = require('./routes/itemsRoutes');
const messageRoutes = require('./routes/messageRoutes');

// using middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
}));
app.use(helmet());
app.use(mongoSanitize());
// app.use(rateLimiter({
//     windowMs: 15 * 60 * 1000,
//     max: 100
// }));

app.use(cookieParser(process.env.JWT_SECRET));
app.use(express.json());
app.use(morgan('tiny'));
app.use(session({ secret: process.env.JWT_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());
app.use(fileUpload({ useTempFiles: true }));

//using all other routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/items', itemsRoutes);
app.use('/api/v1/messages', messageRoutes);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

const start = async()=>{
    try {
        await connectDB(process.env.MONGO_URI);
        console.log("Successfully connected to the database");
        server.listen(port,()=>console.log(`Server is listening on port ${port}...`)); // Use `server.listen`
    } catch (error) {
        console.log(error);
    }
}

start();

io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('joinRoom', (roomId) => {
        socket.join(roomId);
        console.log(`User joined room : ${roomId}`);
    });

    socket.on('leaveRoom', (roomId) => {
        socket.leave(roomId);
        console.log(`User left room : ${roomId}`);
    });

    socket.on('sendMessage', async({ roomId, userId, message }) => {
        // const msg= {message,}
        // const messages =await  client.get(`messages:${roomId}`);
        io.to(roomId).emit('receiveMessage', { userId, message });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});



// require('dotenv').config();
// require('express-async-errors');

// const express = require('express');
// const app = express();
// const passport = require('passport');
// const session = require('express-session');

// require('./controllers/passport');

// // other packages
// const morgan = require('morgan');
// const fileUpload = require('express-fileupload');

// const cloudinary = require('cloudinary').v2;
// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.CLOUD_API_KEY,
//     api_secret: process.env.CLOUD_API_SECRET,  
// });

// //socket connection
// const http = require('http');
// const server = http.createServer(app);
// const {Server} = require('socket.io');
// const io= new Server(server,{
//     cors:{
//         origin : process.env.FRONTEND_URL || "http://localhost:5173",
//         credentials:true,
//     }
// });


// //db
// const connectDB = require('./db/connect');

// //middlewares
// const cookieParser = require('cookie-parser');
// const cors = require('cors');
// const helmet = require('helmet');
// const mongoSanitize = require('express-mongo-sanitize');
// const rateLimiter = require('express-rate-limit');
// const errorHandlerMiddleware = require('./middleware/error-handler');
// const notFoundMiddleware = require('./middleware/not-found');

// //routes
// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');
// const itemsRoutes = require('./routes/itemsRoutes');
// const messageRoutes = require('./routes/messageRoutes');
// const { log } = require('console');

// // using middlewares
// app.use(cors({
//     origin: process.env.FRONTEND_URL || "http://localhost:5173",
//     credentials: true,
// }));
// app.use(helmet());
// app.use(mongoSanitize());
// // app.use(rateLimiter({
// //     windowMs: 15 * 60 * 1000,
// //     max: 100
// // }));

// app.use(cookieParser(process.env.JWT_SECRET));
// app.use(express.json());
// app.use(morgan('tiny'));
// app.use(session({secret:process.env.JWT_SECRET,resave:false,saveUninitialized:false}));
// app.use(passport.initialize());
// app.use(passport.session());
// app.use(fileUpload({useTempFiles:true}));

// //using all other routes

// app.use('/api/v1/auth',authRoutes);
// app.use('/api/v1/users',userRoutes);
// app.use('/api/v1/items',itemsRoutes);
// app.use('/api/v1/messages',messageRoutes);

// app.use(notFoundMiddleware);
// app.use(errorHandlerMiddleware);

// const port = process.env.PORT || 5000;

// const start = async()=>{
//     try {
//         await connectDB(process.env.MONGO_URI);
//         console.log("Successfully connected to the database");
//         app.listen(port,()=>console.log(`Server is listening on port ${port}...`));
//     } catch (error) {
//         console.log(error);
//     }
// }

// start();

// io.on('connection',(socket)=>{
//     console.log('A user connected');

//     socket.on('joinRoom',(roomId)=>{
//         socket.join(roomId);
//         console.log(`User joined room : ${roomId}`);
//     });

//     socket.on('leaveRoom',(roomId)=>{
//         socket.leave(roomId);
//         console.log(`User left room : ${roomId}`);
//     })

//     socket.on('sendMessage',({roomId,userId,message})=>{
//         io.to(roomId).emit('receiveMessage',{userId,message});
//     })

//     socket.on('disconnect',()=>{
//         console.log('User disconnected');
//     })

// });