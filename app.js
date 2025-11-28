const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  if (req.url === "/") {
    res.write(`<html>
      <body>
        <h1>ENTER YOUR DETAILS</h1>
        <form action="/DETAILS" method="GET">
          <input type="text" placeholder="ENTER YOUR NAME" name="USERNAME"><br>
          <h1>ENTER YOUR AGE</h1>
          <label for="MALE">MALE</label>
          <input type="radio" name="gender" id="MALE" value="MALE">
          <label for="FEMALE">FEMALE</label>
          <input type="radio" name="gender" id="FEMALE" value="FEMALE">
          <input type="submit" value="Submit">
        </form>
      </body>
    </html>`);
    return res.end();
  } else if (req.url == "/DETAILS") {
    res.write(`<html>
      <body>
        <h1>DETAILS RECEIVED</h1>
        <p>Hello, this is your Node server!</p>
      </body>
    </html>`);
    return res.end();
  } else {
    res.end("<h1>404 Not Found</h1>");
  }
});

server.listen(2025, () => {
  console.log("The server is running on port 2025");
});

