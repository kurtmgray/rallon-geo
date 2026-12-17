// Minimal static server for Heroku: serves index.html with no dependencies.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const page = fs.readFileSync(path.join(__dirname, "index.html"));

http.createServer((req, res) => {
  if (req.url === "/" || req.url.startsWith("/?") || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" });
    return res.end(page);
  }
  res.writeHead(302, { Location: "/" });
  res.end();
}).listen(PORT, () => console.log(`Rallon geo calculator on :${PORT}`));
