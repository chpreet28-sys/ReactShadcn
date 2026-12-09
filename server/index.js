import http from "node:http";

const PORT = process.env.PORT || 3001;

const server = http.createServer(async (req, res) => {
  // CORS headers (useful when testing from the Vite dev server)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Server is running" }));
    return;
  }

  if (req.method === "POST" && req.url === "/api/test") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;

      // Basic guard against very large payloads (1MB)
      if (body.length > 1_000_000) {
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Payload too large" }));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (res.writableEnded) return;

      let data = null;
      if (body) {
        try {
          data = JSON.parse(body);
        } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Invalid JSON body" }));
          return;
        }
      }

      console.log("Received POST /api/test:", data);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: true,
          message: "POST request received",
          received: data,
        }),
      );
    });

    req.on("error", () => {
      if (res.writableEnded) return;
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Error reading request body" }));
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`POST endpoint: http://localhost:${PORT}/api/test`);
});
