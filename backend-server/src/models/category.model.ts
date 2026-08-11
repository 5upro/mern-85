import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICategory extends Document {
	categoryName: string;
}

const CategorySchema: Schema<ICategory> = new Schema(
	{
		categoryName: {
			type: String,
			required: true,
			trim: true,
			unique: true,
		},
	},
	{ timestamps: true }
);

const Category: Model<ICategory> =
	mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);

export default Category;
