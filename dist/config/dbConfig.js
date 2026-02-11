import mongoose from 'mongoose';
export const connectDb = async () => {
    try {
        const connect = await mongoose.connect(`${process.env.CONNECTION_STRING}`);
        console.log(`MongoDB connected: ${(connect.connection.host, connect.connection.name)}`);
    }
    catch (error) {
        console.log(`Error: ${error}`);
        // process.exit(1);
    }
};
//# sourceMappingURL=dbConfig.js.map