import { useNavigate, useLocation } from "react-router-dom";

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 현재 경로가 탭의 경로와 일치하는지 확인하는 헬퍼 함수
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-4 py-3 pb-7 flex justify-around items-center z-50 shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.05)]">
      {/* 1. 홈 탭 */}
      <button
        onClick={() => navigate("/home")}
        className="flex flex-col items-center gap-1.5 w-16"
      >
        <svg
          className={`w-6 h-6 ${isActive("/home") ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
          <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
        </svg>
        <span
          className={`text-[10px] ${isActive("/home") ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          홈
        </span>
      </button>

      {/* 2. 기웃허브 탭 (팀원 찾기 화면으로 연결) */}
      <button
        onClick={() => navigate("/team/search")}
        className="flex flex-col items-center gap-1.5 w-16"
      >
        <svg
          className={`w-6 h-6 ${isActive("/team/search") ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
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
          className={`text-[10px] ${isActive("/team/search") ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          기웃허브
        </span>
      </button>

      {/* 3. 채팅 탭 */}
      <button
        onClick={() => navigate("/chat")}
        className="flex flex-col items-center gap-1.5 w-16"
      >
        <svg
          className={`w-6 h-6 ${isActive("/chat") ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span
          className={`text-[10px] ${isActive("/chat") ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          채팅
        </span>
      </button>

      {/* 4. 마이 탭 */}
      <button
        onClick={() => navigate("/my")}
        className="flex flex-col items-center gap-1.5 w-16"
      >
        <svg
          className={`w-6 h-6 ${isActive("/my") ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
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
          className={`text-[10px] ${isActive("/my") ? "font-bold text-blue-600" : "font-medium text-gray-400"}`}
        >
          마이페이지
        </span>
      </button>
    </div>
  );
};
