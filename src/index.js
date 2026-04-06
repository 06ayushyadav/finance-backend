import express from "express";
import dotenv from "dotenv";

import authRoutes from "./routers/auth.routes.js"
import dashboardRoute from "./routers/dashboard.routes.js";
import transactionRoute from "./routers/transaction.routes.js"

dotenv.config();

const app=express();

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/v1", dashboardRoute);
app.use("/api/v1", transactionRoute);

app.listen(process.env.PORT ,()=>{
    console.log(`Server is running on port http://localhost:${process.env.PORT}`)
})
