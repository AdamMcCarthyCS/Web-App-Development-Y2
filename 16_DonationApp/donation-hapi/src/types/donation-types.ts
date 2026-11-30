import { userStore } from "../models/mongo/user-store"
import { candidateStore } from "../models/mongo/candidate-store"
import { donationStore } from "../models/mongo/donation-store";

export type User = {
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  _id: string,
};

export type Candidate = {
  firstName: string,
  lastName: string,
  office: string, 
  _id: string,
};

export interface Donation {
  amount: number;
  method: string;
  candidate: Candidate | string;
  donor: User | string;
  lat: number;
  lng: number;
};

export type Session = {
  id: string,
}