const express = require("express");
var bodyParser = require("body-parser");
const dotenv = require("dotenv");
require("colors");
require("./models");
const userController = require("./controllers/userController");

dotenv.config();

const app = express();

app.use(bodyParser.json());

app.get("/", function (req, res) {
  res.send("Hello World");
});
app.get("/add", userController.addUser);
app.get("/users", userController.getUsers);
app.get("/users/:id", userController.getUser);
app.post("/users", userController.postUser);
app.delete("/users/:id", userController.deleteUser);
app.patch("/users/:id", userController.patchUser);
app.post("/query", userController.queryUser);
app.get("/query", userController.getQueryUser);

app.get("/finders", userController.findersUser);

app.get("/get-set-virtual", userController.getSetVirtualUser);

app.get("/validate", userController.validateUser);

app.get("/raw-queries", userController.rawQueriesUser);

app.get("/one-to-one", userController.oneToOneUser);

app.get("/one-to-many", userController.oneToManyUser);

// User.sync({ force: true });
// Contact.sync({ force: true });
// User.drop();

const Port = process.env.PORT;
app.listen(Port, () => {
  console.log(`Server Started At Port ${Port}`.bgBlue);
});
