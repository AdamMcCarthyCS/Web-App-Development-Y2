import { userStore } from "../models/mongo/user-store"
import { candidateStore } from "../models/mongo/candidate-store";
import { donationStore } from "../models/mongo/donation-store";

export type Db = {
  userStore: typeof userStore | null;
  candidateStore: typeof candidateStore | null;
  donationStore: typeof donationStore | null;
};