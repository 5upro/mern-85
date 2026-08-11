import { Router } from "express";
import * as categoryController from "../controllers/category.controller.js";

const router: Router = Router();

router.post("/", 
	categoryController.createCategory
);

router.get("/", 
    categoryController.getCategories
);

export default router;
