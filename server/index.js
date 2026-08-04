const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const expressFileUpload = require("express-fileupload");
app.use(expressFileUpload());

const cr = require("./route/category_r");
app.use("/cat", cr);

app.get("/", (req, res) => {
	res.send("I am server");
});

app.listen(2000, () => {
	console.log("Server running on port 2000");
});
