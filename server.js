import express from "express";
import sequelize from "./db/connection.js";
import bookRouter from "./src/routes/bookRouter.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/books", bookRouter);

try {
  await sequelize.authenticate();
  console.log("Database connected");
} catch (error) {
  console.error("DB error:", error);
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
