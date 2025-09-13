const express = require("express");
const path = require("path");
const posts = require('./routes/posts.js')

const app = express();

// robust port fallback
const port = parseInt(process.env.PORT, 10) || 8000;

// static files
// app.use(express.static(path.join(__dirname, "public")));

app.use('/api/posts',posts);

// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "public", "index.html"));
// });

// app.get("/about", (req, res) => {
//   res.sendFile(path.join(__dirname, "public", "about.html"));
// });



// bind + error logging
const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening at http://localhost:${port}`);
});
server.on("error", (err) => {
  console.error("Failed to start server:", err);
});
