const express = require("express");
const app = express();

// GET-запит на /api повертає JSON з масивом користувачів
app.get("/api", (req, res) => {
  res.json({ users: ["userOne", "userTwo", "userThree"] });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
