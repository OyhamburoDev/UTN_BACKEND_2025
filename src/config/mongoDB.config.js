import mongoose from "mongoose";
import ENVIRONMENT from "./environment.config.js";

/* 
mongodb://localhost:27017/UTN_CURSO_BACKEND
*/

async function connectMongoDB() {
  try {
    await mongoose.connect(ENVIRONMENT.MONGO_DB_CONNECTION_STRING, {
      timeoutMS: 60000,
      socketTimeoutMS: 60000,
    });
    console.log("La conección con mongoDB fue exitosa");
  } catch (error) {
    console.error("la conección con mongoDB fallo");
    console.log(error);
  }
}

export default connectMongoDB;
