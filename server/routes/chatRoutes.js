import express from "express";

import {
  createChat,
  getChats,
  getChatById,
  renameChat,
  deleteChat,
} from "../controllers/chatController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
=====================================
Protected Routes
=====================================
*/

// Create New Chat
router.post("/", protect, createChat);

// Get All Chats
router.get("/", protect, getChats);

// Get Single Chat
router.get("/:chatId", protect, getChatById);

// Rename Chat
router.put("/:chatId", protect, renameChat);

// Delete Chat
router.delete("/:chatId", protect, deleteChat);

export default router;