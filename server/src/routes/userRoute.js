import { Router } from "express";
import { Signup } from "../auth/Signup.js";
import { Login } from "../auth/Login.js";
import { getAllUsers } from "../controllers/userController.js";

let route = Router();

route.post("/signup", Signup);
route.post("/login", Login);
route.get("/users", getAllUsers);

export default route;
