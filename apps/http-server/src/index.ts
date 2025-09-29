import express from "express";

const app = express();

app.get("/signup", (req, res) => {
  res.send("Hello from the chat app")
})

app.get("/signin", (req, res) => {
  res.send("Hello from the chat app");
});

app.get("/chats", (req, res) => {
  res.send("Hello from the chat app");
});

app.listen(3001, () => {
  console.log(`App listening on port 3001`)
})