import "dotenv/config";
import express, {
	type Request,
	type Response
} from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import expressFileUpload from "express-fileupload";
import categoriesRouter from "./routes/category.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(expressFileUpload());

app.use("/categories", categoriesRouter);

app.get("/health", (_req: Request, res: Response) => {
	res.status(200).json({
        message: "Server is alive",
	});
});

app.listen(PORT, () => {
	console.log("Server started!");
	console.log(`Server running on port ${PORT}`);
});
