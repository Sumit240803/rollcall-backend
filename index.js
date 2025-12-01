const express= require('express');
const router = require('./routes');
const app = express();
const cors = require("cors");
app.use(cors(
    {
        origin: "*",
    }
));
const port = 3000;

app.use(express.json());
app.use("/api/v1", router);
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});