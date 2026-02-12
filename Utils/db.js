const mongoose = require("mongoose");
// const DB = "mongodb+srv://samarthpansala:Samarth_0645@cluster0.n8jvrme.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const DB = "mongodb://localhost:27017/OneStepPawHome";
 

const connectDb = async() => {
try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected.");
  } catch (error) {
    console.error("Connection Failed:", error.message);
    process.exit(1);
  }

};

module.exports = connectDb;
