import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config.js";
import User from "./models/User.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:5174"], // both frontend URLs
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  // Socket authentication middleware
io.use(async (socket, next) => {
  try {
    // 1. The server tries to find a JWT token from the connecting client
    const token = socket.handshake.auth.token || socket.handshake.headers.cookie?.split('token=')[1]?.split(';')[0];
    
    // 2. If no token is found, the connection is REJECTED
    if (!token) {
      return next(new Error("Authentication error"));
    }

    // 3. If a token is found, it's verified. If verification fails, the connection is REJECTED
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return next(new Error("Authentication error"));
    }

    // 4. Only if the token is valid does the connection succeed
    socket.userId = user._id.toString();
    socket.userRole = user.role;
    next();
  } catch (err) {
    next(new Error("Authentication error"));
  }
});

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.userId} (${socket.userRole})`);

    // Join user to their personal room
    socket.join(socket.userId);

    // Join admin users to admin room
    if (socket.userRole === "admin" || socket.userRole === "department") {
      socket.join("admin");
    }

    // Handle joining specific rooms (like department rooms)
    socket.on("join", (room) => {
      socket.join(room);
      console.log(`User ${socket.userId} joined room: ${room}`);
    });

    // Handle leaving rooms
    socket.on("leave", (room) => {
      socket.leave(room);
      console.log(`User ${socket.userId} left room: ${room}`);
    });

    // Handle report updates
    socket.on("report-update", (data) => {
      // Broadcast to relevant rooms
      socket.to("admin").emit("report-updated", data);
      if (data.userId) {
        socket.to(data.userId).emit("report-updated", data);
      }
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.userId}`);
    });
  });

  return io;
};
