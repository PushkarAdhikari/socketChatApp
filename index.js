import http from 'node:http';
import { Server } from 'socket.io';
import path from 'path';
import express from 'express';



async function main() {
    const app = express();
    app.use(express.static(path.resolve('./public')));

    const server = http.createServer(app);
    const io = new Server(server);


    io.on('connection', (socket) => {
        console.log('A new socket has connected:', socket.id);

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });

        socket.on('user:message', (data) => {
            console.log('Message from socket:', data.message);
            // Broadcast the message to all connected clients
            socket.broadcast.emit('server:message', data);
        });

        socket.on('user:typing', (data) => {
            console.log('User is typing:', data.text);// do not send data.text to clients
            socket.broadcast.emit('server:typing', { socketId: socket.id });
        });

    });


    server.listen('9000', () => {
        console.log('Http server is running on port 9000');
    });

}

main();