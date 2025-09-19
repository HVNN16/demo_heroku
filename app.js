const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>Huynh Van Nghia - ST22B - 100069</h1> - <h2>Demo deploy Heroku</h2>');
});

server.listen(port, () => {
  console.log(`Server running at port ` + port);
});
