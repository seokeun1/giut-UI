import { useNavigate, useLocation } from "react-router-dom";

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-2 pb-6 flex justify-between items-center z-50">
      <button
        onClick={() => navigate("/home")}
        className="flex flex-col items-center gap-1"
      >
        <svg
          className={`w-6 h-6 ${location.pathname === "/home" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
          <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
        </svg>
        <span
          className={`text-[10px] ${location.pathname === "/home" ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          홈
        </span>
      </button>

      <button
        onClick={() => navigate("/team")}
        className="flex flex-col items-center gap-1"
      >
        <svg
          className={`w-6 h-6 ${location.pathname === "/team" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <span
          className={`text-[10px] ${location.pathname === "/team" ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          팀
        </span>
      </button>

      <div className="relative -top-2">
        <button className="bg-blue-600 text-white rounded-full p-2.5 shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors">
          <svg
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>

      <button
        onClick={() => navigate("/notifications")}
        className="flex flex-col items-center gap-1"
      >
        <svg
          className={`w-6 h-6 ${location.pathname === "/notifications" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        <span
          className={`text-[10px] ${location.pathname === "/notifications" ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          알림
        </span>
      </button>

      <button
        onClick={() => navigate("/my")}
        className="flex flex-col items-center gap-1"
      >
        <svg
          className={`w-6 h-6 ${location.pathname === "/my" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <span
          className={`text-[10px] ${location.pathname === "/my" ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          마이
        </span>
      </button>
    </div>
  );
};
