import express from "express";
import { engine } from "express-handlebars";
import produtosRouter from "./routes/produtos.js";

const app = express();

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", 'src/views');

app.use("/produtos", produtosRouter)

export { app };