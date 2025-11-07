const http = require("node:http");
const server = http.createServer((req, res) => {
	res.end("<h1>Hello world from osman amaliaat web site</h1>");
});
server.listen(process.env.PORT || 3000, () => console.log("server running"));;