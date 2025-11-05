const express = require("express");
const app = express();
const port = 5000;

const projectsRouter = require("./projects");

app.use(express.static("public"));

app.use("/projects", projectsRouter);

app.listen(port, () => {
  console.log(`App rodando na porta:${port}`);
});
