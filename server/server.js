const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

const workspaceRoutes = require("./routes/workspaceRoutes");

app.use("/api/workspaces", workspaceRoutes);

const projectRoutes = require("./routes/projectRoutes");

app.use("/api/projects",projectRoutes
);

const taskRoutes =
  require("./routes/taskRoutes");

app.use(
  "/api/tasks",
  taskRoutes
);


const messageRoutes =
  require("./routes/messageRoutes");

  app.use(
  "/api/messages",
  messageRoutes
);

const http =
  require("http");

const {
  Server,
} = require("socket.io");

const server =
  http.createServer(app);

const io = new Server(
  server,
  {
    cors: {
      origin:
        "http://localhost:5173",
    },
  }
);

const initializeChat =
  require(
    "./sockets/chatSocket"
  );

initializeChat(io);




server.listen(
  PORT,
  () => {
    console.log(
      `Server running on ${PORT}`
    );
  },

 
 
);


