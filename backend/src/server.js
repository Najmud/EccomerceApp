import express from 'express';
import path from "path"
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';
import { clerkMiddleware } from '@clerk/express'
const  app = express();

const _dirname = path.resolve()

app.use(clerkMiddleware());

app.get("/api/health", (req, res) => {
  // req.userId ? console.log("Authenticated user with ID:", req.userId) : console.log("Unauthenticated request");
  res.status(200).json({message:'Hello, World!'});

}
);


//// 
if (ENV.NODE_ENV === "production"){
  app.use(express.static(path.join(_dirname, "../admin/dist")))
  app.get("/{*any}", (reg,res)=>{
    res.sendFile(path.join(_dirname, "../admin", "dist" , "index.html"));
  })
}

app.listen(ENV.PORT, () => {
  console.log('Server is running  feon http://localhost:3000');
  connectDB();
});
