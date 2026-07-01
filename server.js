const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(404); res.end("Not found");
});
server.listen(4000, () => console.log("listening on 4000"));
