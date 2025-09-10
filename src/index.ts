import http from "http";
import { WebSocketServer, WebSocket } from "ws";

const server = http.createServer();

type Users = {
  username: string;
  roomId: string;
  ws: WebSocket;
};



const wsServer = new WebSocketServer({ server });
wsServer.on("connection", (connection, request) => {
  connection.on("message", (data) => {
  connection.send("hi there")
  });
  connection.on("close", () => {
    connection.send("closed");
  });
});

server.listen(8080, () => {
  console.log("server is listening on port 8080");
});
