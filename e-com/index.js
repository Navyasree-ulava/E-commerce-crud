import express from "express";
import cors from "cors";
import { sendPosts } from "./handlers/sendPosts.Handler.js";

const app = express();
app.use(express.json());
app.use(cors());


app.get("/", sendPosts);

app.listen(3001, () => {
  console.log("server started on 3001");
});

export default app;
