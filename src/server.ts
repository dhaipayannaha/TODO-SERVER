import { connectDb } from '@/config/dbConfig';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { MongoClient, ServerApiVersion, Collection, ObjectId } from 'mongodb';
import cors from 'cors';
import type { User } from './Types/types';
dotenv.config();

const port = process.env.PORT || 5001;

const app = express();
app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI || `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ufh2ric.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run(): Promise<void> {
  try {
    await client.connect();

    const database = client.db('todo-ts-withServer');
    const userCollections: Collection<User> = database.collection<User>('users');

    app.get('/users', async (req: Request, res: Response) => {
      const cursor = userCollections.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    app.get('/users/:id', async (req: Request, res: Response) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id as string) };
      const result = await userCollections.findOne(query);
      res.send(result);
    })

    app.post('/users', async (req: Request, res: Response) => {
      console.log('data in the server', req.body);
      const newUser: User = req.body;
      const result = await userCollections.insertOne(newUser);
      res.send(result);
    })

    app.put('/users/:id', async (req: Request, res: Response) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id as string) };
      const user: Partial<User> = req.body;
      const updatedFields: Partial<User> = {};

      if (user.working !== undefined) {
        updatedFields.working = user.working;
      }

      if (user.point !== undefined) {
        updatedFields.point = user.point;
      }

      if (user.achivement !== undefined) {
        updatedFields.achivement = user.achivement;
      }

      if (user.deleted !== undefined) {
        updatedFields.deleted = user.deleted;
      }
      if (user.completed !== undefined) {
        updatedFields.completed = user.completed;
      }
      if (user.name !== undefined) {
        updatedFields.name = user.name;
      }

      if (user.workPosition !== undefined) {
        updatedFields.workPosition = user.workPosition;
      }

      if (user.projectName !== undefined) {
        updatedFields.projectName = user.projectName;
      }
      if (user.workingStartTime !== undefined) {
        updatedFields.workingStartTime = user.workingStartTime;
      }
      if (user.workingEndTime !== undefined) {
        updatedFields.workingEndTime = user.workingEndTime;
      }
      if (user.totalWorkingTime !== undefined) {
        updatedFields.totalWorkingTime = user.totalWorkingTime;
      }
      if (user.workHistory !== undefined) {
        updatedFields.workHistory = user.workHistory;
      }

      const updatedDoc = {
        $set: updatedFields
      }
      const options = { upsert: true };
      const result = await userCollections.updateOne(query, updatedDoc, options);
      res.send(result);
    })

    app.put('/users', async (req: Request, res: Response) => {
      const { ids, working, achivement, deleted, completed, workingStartTime, workHistory }: { ids: string[], working?: boolean, achivement?: boolean, deleted?: boolean, completed?: boolean, workingStartTime?: string, workHistory?: any[] } = req.body;
      const objectIds = ids.map((id: string) => new ObjectId(id));
      const query = { _id: { $in: objectIds } };

      const setFields: any = {};
      if (working !== undefined) setFields.working = working;
      if (achivement !== undefined) setFields.achivement = achivement;
      if (deleted !== undefined) setFields.deleted = deleted;
      if (completed !== undefined) setFields.completed = completed;
      if (workingStartTime !== undefined) setFields.workingStartTime = workingStartTime;

      const updateDoc: any = { $set: setFields };

      // If we're starting work, we might want to push a session
      if (working === true && workingStartTime) {
        updateDoc.$push = { workHistory: { start: workingStartTime } };
      }

      const options = { upsert: true };
      const result = await userCollections.updateMany(query, updateDoc, options);
      res.send(result);
    })

    app.delete('/users/:id', async (req: Request, res: Response) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id as string) };
      const result = await userCollections.deleteOne(query);
      res.send(result);
    })



    await client.db('admin').command({ ping: 1 });
    console.log('Pinged your deployment. You successfully connected to MongoDB!');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

run().catch(console.log);

app.get('/', (req: Request, res: Response): void => {
  res.send('Hello World i am TS!!!!!!!!!');
});

app.listen(port, (): void => {
  console.log(`Example app listening on port ${port}`);
});
