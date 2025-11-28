const express = require("express");
const user=require("./user");
const app = express();

// To parse form data (very important)
app.use(express.urlencoded({ extended: true }));

app.use(user);


app.get("/add-home", (req, res) => {
  console.log(req.url, req.method);
  res.send(`
    <h1>REGISTER YOUR HOME</h1>
    <form action="/add-home" method="POST">
      <input type="text" name="houseName" placeholder="ENTER YOUR NAME" />
      <input type="submit" />
    </form>
  `);
});

app.post("/add-home", (req, res) => {
  console.log("RECEIVED BODY =>", req.body);  // This will show the form data
  res.send(`
    <h1>REGISTER DONE BROTHER!</h1>
    <a href="/">GO TO HOME</a>
  `);
});

app.listen(3039, () => {
  console.log("SERVER RUNNING ON ADDRESS 3039");
});