const express = require("express");
const router = express.Router();

router.get("/add", (_req, res) => {
	res.json({ 
		msg: "Submitted to node" 
	});
});

module.exports = router;
