import colors from 'colors';
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {    
    const url = process.env.MONGO_URL || '';
    const {connection} = await mongoose.connect(url, {dbName: 'db_devtree'});
    console.log(colors.blue.italic(`MongoDB connected to ${connection.host}:${connection.port}`));
  } catch (error) {
    console.error(colors.red.italic('MongoDB connection failed:'), error.message);
    process.exit(1);
  }
}