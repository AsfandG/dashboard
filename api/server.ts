// api/server.ts
import jsonServer from "json-server";
import path from "path";
import fs from "fs";

const server = jsonServer.create();

// This helps Vercel "see" the file during the build process
const filePath = path.join(__dirname, "../db.json");
const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
const router = jsonServer.router(data);

const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(
  jsonServer.rewriter({
    "/api/*": "/$1",
  }),
);
server.use(router);

export default server;
