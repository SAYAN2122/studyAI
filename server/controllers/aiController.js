import Chat from "../models/Chat.js";
import { generateAIResponse } from "../services/aiService.js";

export const chatWithAI = async (req, res) => {
  try {
    const { prompt, chatId } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required.",
      });
    }

    let chat;

    /*
    =====================================
    Existing Chat
    =====================================
    */

    if (chatId) {
      chat = await Chat.findOne({
        _id: chatId,
        user: req.user.id,
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found.",
        });
      }
    }

    /*
    =====================================
    New Chat
    =====================================
    */

    else {
      chat = await Chat.create({
        user: req.user.id,
        title: "New Chat",
        messages: [],
      });
    }

    /*
    =====================================
    Save User Message
    =====================================
    */

    chat.messages.push({
      role: "user",
      content: prompt,
    });

    /*
    =====================================
    Auto Title
    =====================================
    */

    if (
      chat.title === "New Chat" &&
      chat.messages.length === 1
    ) {
      let title = prompt.trim();

      if (title.length > 40) {
        title = title.substring(0, 40) + "...";
      }

      chat.title = title;
    }

    /*
    =====================================
    Generate AI Reply
    =====================================
    */

    const reply = await generateAIResponse(prompt);

    /*
    =====================================
    Save AI Message
    =====================================
    */

    chat.messages.push({
      role: "assistant",
      content: reply,
    });

    /*
    =====================================
    Save Chat
    =====================================
    */

    await chat.save();

    /*
    =====================================
    Response
    =====================================
    */

    res.status(200).json({
      success: true,
      chatId: chat._id,
      title: chat.title,
      reply,
      messages: chat.messages,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};