import app from './src/app.js';
import connectDB from './src/config/db.js';
import http from 'http';
import connectToSocket from './src/sockets/index.js';
import authRoute from './src/router/authRoute/authRoute.js';

const server=http.createServer(app);

const io=connectToSocket(server);

connectDB();

app.use('/api/auth',authRoute);
server.listen(process.env.PORT||3000,()=>{
    console.log('Server is listening on port', process.env.PORT||3000)
})