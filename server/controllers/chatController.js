import Chat from "../models/Chat.js";

/*
=========================================
Create New Chat
=========================================
*/

export const createChat = async (req, res) => {
  try {
    const chat = await Chat.create({
      user: req.user.id,
      title: "New Chat",
      messages: [],
    });

    res.status(201).json({
      success: true,
      chat,
    });
  } catch (error) {
    console.error("Create Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create chat.",
    });
  }
};

/*
=========================================
Get All Chats of Logged In User
=========================================
*/

export const getChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      user: req.user.id,
    })
      .select("_id title updatedAt")
      .sort({
        updatedAt: -1,
      });

    res.status(200).json({
      success: true,
      chats,
    });
  } catch (error) {
    console.error("Get Chats Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch chats.",
    });
  }
};

/*
=========================================
Get Single Chat
=========================================
*/

export const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      user: req.user.id,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found.",
      });
    }

    res.status(200).json({
      success: true,
      chat,
    });
  } catch (error) {
    console.error("Get Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch chat.",
    });
  }
};

/*
=========================================
Rename Chat
=========================================
*/

export const renameChat = async (req, res) => {
  try {
    const { title } = req.body;

    const chat = await Chat.findOne({
      _id: req.params.chatId,
      user: req.user.id,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found.",
      });
    }

    chat.title = title;

    await chat.save();

    res.status(200).json({
      success: true,
      chat,
    });
  } catch (error) {
    console.error("Rename Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to rename chat.",
    });
  }
};

/*
=========================================
Delete Chat
=========================================
*/

export const deleteChat = async (req, res) => {
  try {
    const deleted = await Chat.findOneAndDelete({
      _id: req.params.chatId,
      user: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Chat not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Chat deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete chat.",
    });
  }
};