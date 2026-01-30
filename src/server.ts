import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import contentRoutes from './routes/contentRoutes';
import categoryRoutes from './routes/categoryRoutes';
import authorRoutes from './routes/authorRoutes';


dotenv.config();

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase";


mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB ချိတ်ဆက်မှု အောင်မြင်သည်"))
  .catch((err: any) => console.error("ချိတ်ဆက်မှု မအောင်မြင်ပါ", err));

app.use("/api/contents", contentRoutes);

// Category Routes
app.use('/api/categories', categoryRoutes);
app.use('/api/categories', categoryRoutes);

// Author Routes
app.use('/api/authors', authorRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
