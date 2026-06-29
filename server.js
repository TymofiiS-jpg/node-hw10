import express from "express";
import sequelize from "./db/connections.js";
import usersRouter from "./src/routes/userRoutes.js";
import authRouter from "./src/routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/users", usersRouter);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.json({ message: "mysql_sequelize API работает" });
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);

  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully");
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
  }
});
