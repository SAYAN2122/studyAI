import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FiPlus,
  FiTrash2,
  FiMessageSquare,
} from "react-icons/fi";

import {
  getChats,
  createChat,
  deleteChat,
} from "../../api/chatApi";
const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "🏠",
  },
  {
    name: "AI Chat",
    path: "/chat",
    icon: "🤖",
  },
  {
    name: "PDF Workspace",
    path: "/pdf",
    icon: "📄",
  },
  {
    name: "My Study Sessions",
    path: "/study-sessions",
    icon: "📚",
  },
  {
    name: "Profile",
    path: "/profile",
    icon: "👤",
  },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      const res = await getChats();
      setChats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = async () => {
    try {
      const res = await createChat();

      setChats((prev) => [res.data, ...prev]);

      navigate(`/chat/${res.data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteChat(id);

      setChats((prev) =>
        prev.filter((chat) => chat._id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <aside className="w-72 h-screen bg-slate-900 border-r border-slate-800 flex flex-col">

      {/* Logo */}

      <div className="px-6 py-8 border-b border-slate-800">

        <h1 className="text-3xl font-bold text-blue-500">
          StudyAI Pro
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          AI Learning Platform
        </p>

        <button
          onClick={handleNewChat}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 text-white font-semibold"
        >
          <FiPlus />
          New Chat
        </button>

      </div>      {/* Navigation */}

      <nav className="px-4 py-6 space-y-2">

        {menuItems.map((item) => {

          const active =
            location.pathname === item.path;

          return (

            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                active
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >

              <span className="text-xl">
                {item.icon}
              </span>

              <span className="font-medium">
                {item.name}
              </span>

            </Link>

          );

        })}

      </nav>

      {/* Recent Chats */}

      <div className="flex-1 overflow-y-auto border-t border-slate-800 px-4 py-5">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">

            Recent Chats

          </h2>

          <span className="text-xs text-slate-500">

            {chats.length}

          </span>

        </div>

        {loading ? (

          <div className="space-y-3">

            <div className="h-10 rounded-lg bg-slate-800 animate-pulse"></div>

            <div className="h-10 rounded-lg bg-slate-800 animate-pulse"></div>

            <div className="h-10 rounded-lg bg-slate-800 animate-pulse"></div>

          </div>

        ) : chats.length === 0 ? (

          <div className="mt-6 text-center">

            <FiMessageSquare
              size={36}
              className="mx-auto text-slate-600"
            />

            <p className="mt-3 text-slate-400">

              No chats yet

            </p>

            <p className="text-xs text-slate-500 mt-1">

              Click "New Chat" to start learning.

            </p>

          </div>

        ) : (

          <div className="space-y-2">

            {chats.map((chat) => {

              const active =
                location.pathname === `/chat/${chat._id}`;

              return (

                <div
                  key={chat._id}
                  className={`group flex items-center justify-between rounded-xl px-3 py-3 transition cursor-pointer ${
                    active
                      ? "bg-blue-600"
                      : "hover:bg-slate-800"
                  }`}
                  onClick={() =>
                    navigate(`/chat/${chat._id}`)
                  }
                >

                  <div className="flex items-center gap-3 overflow-hidden">

                    <FiMessageSquare
                      className="text-blue-400 flex-shrink-0"
                    />

                    <span className="truncate text-sm text-white">

                      {chat.title}

                    </span>

                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(chat._id);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition text-red-400 hover:text-red-300"
                  >

                    <FiTrash2 size={16} />

                  </button>

                </div>

              );

            })}

          </div>

        )}

      </div>      {/* Footer */}

      <div className="border-t border-slate-800 px-6 py-5 bg-slate-900">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm font-semibold text-slate-300">
              StudyAI Pro
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Version 2.0
            </p>

          </div>

          <div className="text-right">

            <p className="text-xs text-slate-500">
              Chats
            </p>

            <p className="text-lg font-bold text-blue-500">
              {chats.length}
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;