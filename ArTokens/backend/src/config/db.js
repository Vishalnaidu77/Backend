import 'dotenv/config'
import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('DB Connected');
    } catch (err) {
        throw new Error(`Error while connecting DB: ${err}`);
    }
}

export default connectDB;