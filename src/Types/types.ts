import { ObjectId } from "mongodb";

export type WorkSession = {
  start: string;
  end?: string;
  duration?: number;
};

export interface User {
  _id?: ObjectId;
  id: string;
  name: string;
  date: string;
  point: number;
  completed: boolean;
  createdAt: string;
  workPosition: string;
  gender: string;
  projectName: string;
  working: boolean;
  achivement: boolean;
  deleted: boolean;
  workingStartTime?: string;
  workingEndTime?: string;
  totalWorkingTime?: number;
  workHistory?: WorkSession[];
}