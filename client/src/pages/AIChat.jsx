import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ChatBox from "../components/ChatBox";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatHeader from "../components/chat/ChatHeader";
import TypingIndicator from "../components/chat/TypingIndicator";

const API_URL = import.meta.env.VITE_API_URL;

const AIChat = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const [prompt, setPrompt] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const [chatId, setChatId] = useState(id || null);

  const bottomRef = useRef(null);

  /*
  =====================================
  Scroll to Bottom
  =====================================
  */

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  /*
  =====================================
  Load Existing Chat
  =====================================
  */

  useEffect(() => {

    if (!id) return;

    fetchChat(id);

  }, [id]);

  /*
  =====================================
  Fetch Chat
  =====================================
  */

  const fetchChat = async (chatID) => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(

        `${API_URL}/api/chats/${chatID}`,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      );

      const data = await response.json();

      if (!data.success) return;

      setChatId(data.chat._id);

      const convertedMessages =
        data.chat.messages.map((msg) => ({

          sender:
            msg.role === "assistant"
              ? "ai"
              : "user",

          message: msg.content,

        }));

      setMessages(convertedMessages);

    } catch (error) {

      console.error(error);

    }

  };  /*
  =====================================
  Send Message
  =====================================
  */

  const handleSend = async () => {

    if (!prompt.trim() || loading) return;

    const question = prompt.trim();

    setPrompt("");

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        message: question,
      },
    ]);

    setLoading(true);

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(

        `${API_URL}/api/ai/chat`,

        {
          method: "POST",

          headers: {

            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,

          },

          body: JSON.stringify({

            prompt: question,

            chatId,

          }),

        }

      );

      const data = await response.json();

      if (!data.success) {

        throw new Error(data.message);

      }

      /*
      =====================================
      New Chat Created
      =====================================
      */

      if (!chatId) {

        setChatId(data.chatId);

        navigate(`/chat/${data.chatId}`, {
          replace: true,
        });

      }

      /*
      =====================================
      Add AI Reply
      =====================================
      */

      setMessages((prev) => [

        ...prev,

        {

          sender: "ai",

          message: data.reply,

        },

      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [

        ...prev,

        {

          sender: "ai",

          message:
            "❌ Something went wrong. Please try again.",

        },

      ]);

    } finally {

      setLoading(false);

    }

  };  return (
    <div className="flex h-screen bg-slate-950 text-white">

      {/* Sidebar */}

      <ChatSidebar />

      {/* Main Content */}

      <div className="flex flex-1 flex-col">

        <ChatHeader />

        {/* Messages */}

        <div className="flex-1 overflow-y-auto p-8">

          {messages.length === 0 && !loading && (

            <div className="flex h-full items-center justify-center">

              <div className="max-w-2xl text-center">

                <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">

                  Welcome to StudyAI 👋

                </h2>

                <p className="mt-6 text-lg text-slate-400 leading-8">

                  Ask me anything about

                  <span className="text-blue-400">
                    {" "}Programming
                  </span>

                  ,

                  <span className="text-purple-400">
                    {" "}DSA
                  </span>

                  ,

                  <span className="text-green-400">
                    {" "}College Subjects
                  </span>

                  ,

                  PDFs,

                  Interview Preparation,

                  and much more.

                </p>

              </div>

            </div>

          )}

          {/* Messages */}

          {messages.map((msg, index) => (

            <ChatBox
              key={index}
              sender={msg.sender}
              message={msg.message}
            />

          ))}

          {/* Typing */}

          {loading && <TypingIndicator />}

          <div ref={bottomRef} />

        </div>

        {/* Input */}

        <div className="border-t border-slate-800 bg-slate-950 p-5">

          <div className="flex items-center gap-4">

            <input
              type="text"
              value={prompt}
              placeholder="Ask StudyAI anything..."
              onChange={(e) =>
                setPrompt(e.target.value)
              }
              onKeyDown={(e) => {

                if (
                  e.key === "Enter" &&
                  !e.shiftKey
                ) {

                  e.preventDefault();

                  handleSend();

                }

              }}
              className="
                flex-1
                rounded-xl
                border
                border-slate-700
                bg-slate-900
                px-5
                py-4
                outline-none
                transition
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/30
              "
            />

            <button
              onClick={handleSend}
              disabled={
                loading ||
                !prompt.trim()
              }
              className="
                rounded-xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                transition
                hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:bg-slate-700
              "
            >

              {loading
                ? "Thinking..."
                : "Send"}

            </button>

          </div>

        </div>

      </div>

    </div>
  );

};

export default AIChat;