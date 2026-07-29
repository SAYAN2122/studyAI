import { useState, useRef, useEffect } from "react";
import { FiBell, FiSearch } from "react-icons/fi";
import {
  FiUser,
  FiLogOut,
  FiSettings,
  FiBookOpen,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const DashboardHeader = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const userName = user?.name || "Student";

  const userEmail = user?.email || "";

  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-between px-8 py-6 border-b border-slate-800 bg-slate-950">

      {/* Left */}

      <div>
        <h1 className="text-3xl font-bold text-white">
          Welcome back 👋
        </h1>

        <p className="text-slate-400 mt-2">
          Continue learning with StudyAI
        </p>
      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 w-80">

          <FiSearch className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none w-full text-white placeholder:text-slate-500"
          />

        </div>

        {/* Notification */}

        <button className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 transition">

          <FiBell size={20} />

        </button>

        {/* Profile */}

        <div
          className="relative"
          ref={dropdownRef}
        >
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 hover:border-blue-500 transition"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white">

              {initial}

            </div>

            <div className="text-left">

              <h3 className="font-semibold text-white">

                {userName}

              </h3>

              <p className="text-xs text-slate-400">

                Student

              </p>

            </div>
          </button>

          {open && (

            <div className="absolute right-0 mt-4 w-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 shadow-2xl z-50">

              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">

                    {initial}

                  </div>

                  <div>

                    <h2 className="text-lg font-bold text-white">

                      {userName}

                    </h2>

                    <p className="text-blue-100">

                      {userEmail}

                    </p>

                  </div>

                </div>

              </div>

              <button
                onClick={() => navigate("/dashboard")}
                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-800 transition text-white"
              >
                <FiBookOpen />
                Dashboard
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-800 transition text-white"
              >
                <FiUser />
                Profile
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-800 transition text-white"
              >
                <FiSettings />
                Settings
              </button>

              <div className="border-t border-slate-700" />

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-red-500/20 text-red-400 transition"
              >
                <FiLogOut />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
};

export default DashboardHeader;