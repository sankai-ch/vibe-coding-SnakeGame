const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4000;
const publicDir = path.join(__dirname, "public");

function resolvePath(urlPath) {
  const cleanPath = urlPath.split("?")[0].replace(/\/+$/, "") || "/";
  const relativePath = cleanPath === "/" ? "/index.html" : cleanPath;
  const candidate = path.join(publicDir, relativePath);

  return candidate.startsWith(publicDir) ? candidate : null;
}

const server = http.createServer((req, res) => {
  const filePath = resolvePath(req.url);
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "application/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8",
      ".svg": "image/svg+xml"
    };

    res.writeHead(200, { "Content-Type": contentTypes[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Dev server running on http://localhost:${PORT}`);
});
