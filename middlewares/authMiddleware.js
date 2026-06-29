import jwt from "jsonwebtoken";
import User from "../db/models/user.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Токен отсутствует",
      });
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({
        message: "Неверный формат токена",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Пользователь не найден",
      });
    }

    req.user = user;
    req.token = token;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Неверный или просроченный токен",
    });
  }
};

export default authMiddleware;
