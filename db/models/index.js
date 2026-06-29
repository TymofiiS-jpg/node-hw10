import sequelize from "../connections.js";
import User from "./user.js";

const db = {
  sequelize,
  User,
};

export default db;
