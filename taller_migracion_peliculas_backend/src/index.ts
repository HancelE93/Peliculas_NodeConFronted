import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js"
import { swaggerDocs } from "./swagger.js";

const app = express();
const PORT = 3001;

app.use(cors())

app.use(express.json())

app.use("/auth",authRouter)

app.listen(PORT,()=>{
    console.log("SERVIDOR LEVANTADO EN EL PUERTO: ",PORT);
    swaggerDocs(app,PORT);
})