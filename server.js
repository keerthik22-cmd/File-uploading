const express = require("express");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);

app.listen(3000, () => {
    console.log("server rnning on port 3000");
});