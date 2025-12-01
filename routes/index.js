const { Router } = require("express");
const queryRouter = require("./queries");

const router = Router();
router.use("/query",queryRouter );

module.exports = router;    