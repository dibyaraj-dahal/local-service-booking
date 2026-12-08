import express from "express";
import healthcheckRouter from "./routes/healthcheck.routes.js";
const app= express();//create application
app.use(express.json());
app.use("/api/v1/healthcheck",healthcheckRouter);
   

export default app;