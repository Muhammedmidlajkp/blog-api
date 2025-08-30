const express = require("express");
const postRoutes = require("./routes/router");

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api", postRoutes);



app.listen(5000, () => {
  console.log(" Server running at http://localhost:5000");
});
