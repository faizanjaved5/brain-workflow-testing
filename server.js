const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(404); res.end("Not found");
});
server.listen(3000, () => console.log("listening on 3000"));
