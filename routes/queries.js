const { Router } = require("express");
const { postQuery, getQueries } = require("../controllers/query.controller");

const queryRouter = Router();
queryRouter.post("/query",postQuery);
queryRouter.get("/queries",getQueries);

module.exports = queryRouter;