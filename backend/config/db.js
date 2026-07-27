const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB connection failed:");
        console.error(`   Reason : ${error.message}`);
        console.error(`   Code   : ${error.code ?? "N/A"}`);
        process.exit(1);
    }
};

module.exports = connectDB;