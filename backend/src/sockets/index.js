// Frontend connects
//         │
//         ▼
// io.on("connection")
//         │
//         ▼
// socket created
//         │
//  ┌──────┼────────┐
//  ▼      ▼        ▼

// signal  chat   accept-call
//         │
//         ▼
// disconnect


// io      -> Entire Socket.IO server
// socket  -> One connected user

// io.emit()         -> Send to everyone
// socket.emit()     -> Send to this user
// io.to(id).emit()  -> Send to one specific user


import { Server } from "socket.io";

// Stores connected users and their socket ids
let connections = {};

// Stores chat messages
let messages = {};

// Stores the time when users came online
let timeOnline = {};

// Function to initialize Socket.IO with the HTTP server
const connectToSocket = (server) => {

    // Create a Socket.IO server instance
    const io = new Server(server);

    // Runs whenever a new client connects
    io.on("connection", (socket) => {

        console.log("User connected:", socket.id);

        // Listens for call acceptance from a user
        socket.on("accept-call", (path) => {

            // Handle call acceptance logic here

        });

        // Used for WebRTC signaling between two users
        socket.on("signal", (toId, messages) => {

            // Forward signaling data to the target socket
            io.to(toId).emit(
                "signal",
                socket.id,
                messages
            );

        });

        // Listens for incoming chat messages
        socket.on("chat-message", (data, sender) => {

            // Handle chat message logic here

        });

        // Runs automatically when a user disconnects
        socket.on("disconnect", () => {

            console.log("User disconnected:", socket.id);

            // Remove user from connection list
            // Update online status
            // Notify other users if needed

        });

    });

    // Return Socket.IO instance for use elsewhere
    return io;
};

export default connectToSocket;