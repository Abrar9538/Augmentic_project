const jwt = require("jsonwebtoken");
const User = require("../models/User");

let ioInstance;

const initSocket = (io) => {
  ioInstance = io;

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Authentication token missing"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("_id name email");
      if (!user) return next(new Error("Authenticated user not found"));

      socket.user = user;
      next();
    } catch (error) {
      next(new Error("Socket authentication failed"));
    }
  });

  io.on("connection", (socket) => {
    socket.join(socket.user._id.toString());
  });
};

const emitToUser = (userId, eventName, payload) => {
  if (!ioInstance) return;
  ioInstance.to(userId.toString()).emit(eventName, payload);
};

module.exports = { initSocket, emitToUser };
