import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await prisma.user.findUnique({
      where: { email: email },
    });

    if (userExists) {
      return res.status(400).json({
        error: "User already exists with this email",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
      },
    });

    res.status(201).json({
      message: "Registered successfully.",
      data: user,
    });
  } catch (error) {
    console.error("User registeration error", error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExists = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!userExists) {
      return res.status(400).json({
        error: "Invalid email",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, userExists.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        error: "Invalid password",
      });
    }
    const token = generateToken(userExists?.id);
    res.status(200).json({
      message: "Logged in  successfully.",
      data: userExists,
      token: token,
    });
  } catch (error) {
    console.error("User login error", error);
  }
};
export const logout = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExists = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!userExists) {
      return res.status(400).json({
        error: "Invalid email",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, userExists.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        error: "Invalid password",
      });
    }
    const token = generateToken(userExists?.id);
    res.status(200).json({
      message: "Logged in  successfully.",
      data: userExists,
      token: token,
    });
  } catch (error) {
    console.error("User login error", error);
  }
};
