import jsonServer from "json-server";
import path from "path";

const server = jsonServer.create();

// Vercel needs to find the db.json file relative to the root or the api folder.
// We use path.join to ensure it finds the file in the project root.
const router = jsonServer.router(path.join(process.cwd(), "db.json"));

const middlewares = jsonServer.defaults();

server.use(middlewares);

// Add custom rules if needed (e.g., rewrites)
// This ensures /api/projects is treated as /projects internally
server.use(
  jsonServer.rewriter({
    "/api/*": "/$1",
  }),
);

server.use(router);

// For Vercel, we export the server as a handler
export default server;
