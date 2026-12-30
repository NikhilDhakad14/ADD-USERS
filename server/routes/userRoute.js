
import express from "express";

import {
  createUsers,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById
} from "../controller/userController.js";

const route = express.Router();

route.post("/user", createUsers);
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/user/:id", updateUserById);
route.delete("/user/:id", deleteUserById);

export default route;
