
import { prisma } from "../config/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, password: hash }
  });

  const {password: _, ...safeUser}=user;

  res.status(201).json(safeUser);
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);

   const {password: _, ...safeUser}=user; 

  res.json(
    {token}
  );
};


export const updateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, password } = req.body;

    let data = {};

    if (name) data.name = name;

    if (password) {
      data.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data
    });

    res.json({
      success: true,
      data: updatedUser
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: req.params.id }
    });

    res.json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  res.json({
    success: true,
    message: "Logout successful (client should delete token)"
  });
};


export const getAllUsers = async (req, res) => {
  const users = await prisma.user.findMany();

  res.json({
    success: true,
    data: users
  });
};

export const changeRole = async (req, res) => {
  const { role } = req.body;

  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { role }
  });

  res.json({
    success: true,
    data: user
  });
};

export const toggleStatus = async (req, res) => {
  const { isActive } = req.body;

  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { isActive }
  });

  res.json({
    success: true,
    data: user
  });
};