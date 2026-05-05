import express from 'express';
import cors from 'cors'; 
import helmet from 'helmet';
import ratelimit from 'express-rate-limit';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(ratelimit((windows: 60000, max: 100)));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
 
app.use(errorHandler);

app.listen(3000, () => console.log("Server running on port 3008"));
