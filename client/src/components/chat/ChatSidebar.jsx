import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiMessageSquare,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const ChatSidebar = () => {

  const navigate = useNavigate();

  const location = useLocation();

  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);

  /*
  =====================================
  Load Chats
  =====================================
  */

  useEffect(() => {

    loadChats();

  }, []);

  const loadChats = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(

        `${API_URL}/api/chats`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      const data =
        await response.json();

      if (data.success) {

        setChats(data.chats);

      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  /*
  =====================================
  New Chat
  =====================================
  */

  const handleNewChat = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await fetch(

        `${API_URL}/api/chats`,

        {

          method: "POST",

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      const data =
        await response.json();

      if (!data.success) return;

      setChats((prev) => [

        data.chat,

        ...prev,

      ]);

      navigate(`/chat/${data.chat._id}`);

    } catch (error) {

      console.error(error);

    }

  };

  /*
  =====================================
  Delete Chat
  =====================================
  */

  const handleDelete = async (
    id
  ) => {

    try {

      const token =
        localStorage.getItem("token");

      await fetch(

        `${API_URL}/api/chats/${id}`,

        {

          method: "DELETE",

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      setChats((prev) =>
        prev.filter(
          (chat) =>
            chat._id !== id
        )
      );

      if (
        location.pathname ===
        `/chat/${id}`
      ) {

        navigate("/chat");

      }

    } catch (error) {

      console.error(error);

    }

  };  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col"
    >

      {/* Top */}

      <div className="p-5 border-b border-slate-800">

        <button
          onClick={handleNewChat}
          className="
            w-full
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            py-3
            font-semibold
            transition
            hover:scale-[1.02]
          "
        >

          <FiPlus />

          New Chat

        </button>

      </div>

      {/* Chat List */}

      <div className="flex-1 overflow-y-auto px-5 py-5">

        <p className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-5">

          Recent Chats

        </p>

        {/* Loading */}

        {loading && (

          <div className="space-y-3">

            {[1,2,3,4].map((item)=>(

              <div
                key={item}
                className="
                  h-12
                  rounded-xl
                  bg-slate-900
                  animate-pulse
                "
              />

            ))}

          </div>

        )}

        {/* Empty */}

        {!loading &&
          chats.length === 0 && (

          <div className="text-center mt-12">

            <FiMessageSquare
              size={40}
              className="mx-auto text-slate-600"
            />

            <p className="mt-4 text-slate-400">

              No chats yet

            </p>

            <p className="text-xs mt-2 text-slate-500">

              Click "New Chat" to start.

            </p>

          </div>

        )}

        {/* Chats */}

        {!loading &&
          chats.length > 0 && (

          <div className="space-y-3">

            {chats.map((chat) => {

              const active =
                location.pathname ===
                `/chat/${chat._id}`;

              return (

                <div
                  key={chat._id}
                  onClick={() =>
                    navigate(`/chat/${chat._id}`)
                  }
                  className={`
                    group
                    cursor-pointer
                    rounded-xl
                    p-3
                    transition
                    flex
                    items-center
                    justify-between
                    ${
                      active
                        ? "bg-blue-600"
                        : "bg-slate-900 hover:bg-slate-800"
                    }
                  `}
                >

                  <div className="flex items-center gap-3 overflow-hidden">

                    <FiMessageSquare
                      className="flex-shrink-0"
                    />

                    <span className="truncate text-sm">

                      {chat.title}

                    </span>

                  </div>

                  <button
                    onClick={(e) => {

                      e.stopPropagation();

                      handleDelete(chat._id);

                    }}
                    className="
                      opacity-0
                      group-hover:opacity-100
                      transition
                      text-red-400
                      hover:text-red-300
                    "
                  >

                    <FiTrash2 size={17} />

                  </button>

                </div>

              );

            })}

          </div>

        )}

      </div>      {/* Footer */}

      <div className="border-t border-slate-800 p-5">

        <div className="rounded-xl bg-slate-900 p-4">

          <div className="flex items-center justify-between">

            <div>

              <p className="font-semibold text-white">
                StudyAI Pro
              </p>

              <p className="text-gray-400 text-sm mt-1">
                AI-powered learning platform
              </p>

            </div>

            <div className="text-right">

              <p className="text-xs text-slate-500">
                Chats
              </p>

              <p className="text-lg font-bold text-blue-400">
                {chats.length}
              </p>

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
};

export default ChatSidebar;