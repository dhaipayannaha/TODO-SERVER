import { connectDb } from '@/config/dbConfig';
import dotenv from 'dotenv';
import express, {} from 'express';
import { MongoClient, ServerApiVersion, Collection } from 'mongodb';
import cors from 'cors';
dotenv.config();
const port = process.env.PORT || 5001;
const app = express();
app.use(cors());
app.use(express.json());
const uri = "mongodb+srv://todo-ts-withServer:kRAkJNzC6WzhHHnj@cluster0.ufh2ric.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});
async function run() {
    try {
        await client.connect();
        const database = client.db('todo-ts-withServer');
        const userCollections = database.collection('users');
        app.post('/users', async (req, res) => {
            console.log('data in the server', req.body);
            const newUser = req.body;
            const result = await userCollections.insertOne(newUser);
            res.send(result);
        });
        await client.db('admin').command({ ping: 1 });
        console.log('Pinged your deployment. You successfully connected to MongoDB!');
    }
    catch (error) {
        console.error('MongoDB connection error:', error);
    }
}
run().catch(console.log);
//# sourceMappingURL=server.js.map