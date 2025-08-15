import express from "express";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();

const app = express();

app.use(rateLimiter);
app.use(express.json());

// app.use((req,res,next)=>{
//     console.log("Hey we hit a req, the method is", req.method);
//     next();
// })

const PORT = process.env.PORT || 5001;





app.use("/api/transactions", transactionsRoute)



// Initialize database first, then start server
initDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is up and running on PORT:", PORT);
    });
}).catch(error => {
    console.error("Failed to initialize database:", error);
    process.exit(1);
});