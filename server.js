const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve everything in the "public" folder as a website
app.use(express.static("public"));

// Runs every time a new browser connects
io.on("connection", (socket) => {
  console.log("A user connected");

  // When this user sends a message, pass it on to EVERYONE
  socket.on("chat message", (data) => {
    io.emit("chat message", data);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});