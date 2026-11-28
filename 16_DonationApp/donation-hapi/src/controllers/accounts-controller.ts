import { Request, ResponseToolkit } from "@hapi/hapi"
import { db } from "../models/db.js";
import { Session } from "../types/donation-types.js"

export const accountsController = {
  index: {
    auth: false,
    handler: function (request: Request, h: ResponseToolkit) {
      return h.view("main", { title: "Welcome to Donation" });
    },
  },
  showSignup: {
    auth: false,
    handler: function (request: Request, h: ResponseToolkit) {
      return h.view("signup", { title: "Sign up for Donation" });
    },
  },
  signup: {
    auth: false,
    handler: async function (request: Request, h: ResponseToolkit) {
      const user = request.payload as any;
      const userStore = db.userStore;
      if (!userStore) {
        throw new Error("Database is not connected");
      }
      await userStore.add(user);
      return h.redirect("/");
    },
  },
  showLogin: {
    auth: false,
    handler: function (request: Request, h: ResponseToolkit) {
      return h.view("login", { title: "Login to Donation" });
    },
  },
  login: {
    auth: false,
    handler: async function (request: Request, h: ResponseToolkit) {
      const { email, password } = request.payload as any;
      const userStore = db.userStore;
      if (!userStore) {
        throw new Error("Database is not connected");
      }
      const user = await userStore.findBy(email);
      if (!user || user.password !== password) {
        return h.redirect("/");
      }
      request.cookieAuth.set({ id: user._id });
      return h.redirect("/donate");
    },
  },
  logout: {
    handler: function (request: Request, h: ResponseToolkit) {
      request.cookieAuth.clear();
      return h.redirect("/");
    },
  },

  async validate(request: Request, session: Session) {
    const userStore = db.userStore;
    if (!userStore) {
      return { isValid: false };
    }
    const user = await userStore.findOne(session.id);
    if (!user) {
      return { isValid: false };
    }
    return { isValid: true, credentials: user };
  },
};
