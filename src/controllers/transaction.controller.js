
import { prisma } from "../config/prisma.js";

export const createTransaction = async (req, res) => {
  const data = await prisma.transaction.create({
    data: { ...req.body, userId: req.user.id }
  });
  res.json(data);
};

export const getTransactions = async (req, res) => {
  const { type, category, page = 1 } = req.query;

  const data = await prisma.transaction.findMany({
    where: {
      type: type || undefined,
      category: category || undefined
    },
    skip: (page - 1) * 10,
    take: 10
  });

  res.json(data);
};

export const updateTransaction = async (req, res) => {
  const data = await prisma.transaction.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(data);
};

export const deleteTransaction = async (req, res) => {
  await prisma.transaction.delete({ where: { id: req.params.id } });
  res.json({ message: "Deleted" });
};