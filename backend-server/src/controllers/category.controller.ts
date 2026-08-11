import type { 
	Request,
	Response,
	NextFunction
} from "express";
import Category from "../models/category.model.js";

export const createCategory = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const { categoryName } = req.body;
		const category = await Category.create({
			categoryName
		});

		res.status(201).json({
			message: "Category created successfully",
			statusCode: 201,
			category
		});
	} catch (err) {
		next(err);
	}
}

export const getCategories = async (
	_req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const categories = await Category.find();
		res.status(200).json({
			message: "Categories fetched successfully",
			statusCode: 200,
			categories
		});
	} catch (err) {
		next(err);
	}
}
