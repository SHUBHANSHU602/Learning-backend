const path=require('path');
const express = require("express");
const user = express.Router();
user.get("/", (req, res, next) => {
  console.log(req.url, req.method);
  res.sendFile(path.join(__dirname,'views','home.html'));
  
});

module.exports = user;
