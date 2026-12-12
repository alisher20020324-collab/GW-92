import { Router } from "express";

import { isAdmin, verifyToken } from "../middlewares/authMiddleware.js";
import { createProduct, deleteProduct, getAllProduct, getProduct, updateProduct } from "../controllers/productController.js";

let route = Router();

route.post("/product", verifyToken, isAdmin, createProduct);
route.get("/product", getAllProduct);
route.get("/product/:id", getProduct);
route.put("/product/:id", verifyToken, isAdmin, updateProduct);
route.delete("/product/:id", verifyToken, isAdmin, deleteProduct);

export default route;
