import mongoose from "mongoose";
const dbConnection = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb://localhost:27017/testDatabase"
    );
    console.log(`Database is Connection Success :${conn.connection.host}`);
  } catch (error) {
    console.log("Database Connection Fail:", error.message);
  }
};

export default dbConnection;
