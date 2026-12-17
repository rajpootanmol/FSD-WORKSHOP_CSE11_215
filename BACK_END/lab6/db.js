import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri || mongoUri.includes("<") || mongoUri.includes(">")) {
            console.log("MongoDB is not configured:");
            return;
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
};
export default connectDB;

