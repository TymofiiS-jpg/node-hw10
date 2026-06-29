import jwt from "jsonwebtoken";
import { Router } from "express";
import User from "../../db/models/user.js";
import authMiddleware from "../../middlewares/authMiddleware.js";
import adminMiddleware from "../../middlewares/adminMiddleware.js";

const router = Router();
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

const publicUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
});

const createToken = (user) =>
  jwt.sign(
    {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: JWT_EXPIRES_IN,
    }
  );

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      where: { username },
    });

    if (!user || !(await user.checkPassword(password))) {
      return res.status(400).json({
        message: "Неверный логин или пароль",
      });
    }

    return res.json({
      message: "Вход выполнен",
      token: createToken(user),
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/update-email", authMiddleware, async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Новый email обязателен",
      });
    }

    req.user.email = email;
    await req.user.save();

    return res.json({
      message: "Email успешно обновлен",
      user: publicUser(req.user),
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
});

router.delete("/delete-account", authMiddleware, async (req, res) => {
  try {
    await req.user.destroy();

    return res.json({
      message: "Аккаунт успешно удален",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});

router.patch("/update-role", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({
        message: "userId и role обязательны",
      });
    }

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({
        message: "Роль должна быть user или admin",
      });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "Пользователь не найден",
      });
    }

    user.role = role;
    await user.save();

    return res.json({
      message: "Роль успешно обновлена",
      user: publicUser(user),
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/refresh-token", authMiddleware, async (req, res) => {
  try {
    return res.json({
      message: "Токен обновлен",
      token: createToken(req.user),
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
