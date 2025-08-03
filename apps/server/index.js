const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Whiteboard events
  socket.on("draw", (data) => {
    socket.broadcast.emit("draw", data);
  });

  // Chat events
  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", { id: socket.id, text: msg, time: new Date() });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

httpServer.listen(4000, () => console.log("Server running on 4000"));
