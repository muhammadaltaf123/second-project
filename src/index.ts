import mongoose from "mongoose";
import app from "./app";

mongoose.connect("mongodb://127.0.0.1:27017/crud_ts")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
