import { useNavigate } from "react-router-dom";

export const MyPageScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          마이페이지
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-6 scrollbar-hide">
        <div className="bg-white px-5 py-6 mb-2">
          <div
            onClick={() => navigate("/profile")}
            className="flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-3xl">
                🧑‍💻
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-0.5">
                  이루매
                </h2>
                <p className="text-sm text-gray-500">컴퓨터과학부</p>
              </div>
            </div>

            <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white px-5 py-5 mb-2 flex justify-between text-center border-y border-gray-100">
          <div className="flex-1 cursor-pointer hover:bg-gray-50 rounded-lg py-2 transition-colors">
            <span className="block text-xl font-bold text-blue-600 mb-1">
              2
            </span>
            <span className="text-xs font-medium text-gray-500">지원한 팀</span>
          </div>
          <div className="w-px bg-gray-100 my-2"></div>
          <div className="flex-1 cursor-pointer hover:bg-gray-50 rounded-lg py-2 transition-colors">
            <span className="block text-xl font-bold text-gray-900 mb-1">
              5
            </span>
            <span className="text-xs font-medium text-gray-500">스크랩</span>
          </div>
          <div className="w-px bg-gray-100 my-2"></div>
          <div className="flex-1 cursor-pointer hover:bg-gray-50 rounded-lg py-2 transition-colors">
            <span className="block text-xl font-bold text-gray-900 mb-1">
              1
            </span>
            <span className="text-xs font-medium text-gray-500">내 팀</span>
          </div>
        </div>

        <div className="bg-white border-y border-gray-100 mb-2">
          <div className="px-5 py-4 border-b border-gray-50 font-bold text-xs text-gray-400">
            나의 활동
          </div>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">
              내가 작성한 글
            </span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">
              받은 제안 내역
            </span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="bg-white border-y border-gray-100 mb-8">
          <div className="px-5 py-4 border-b border-gray-50 font-bold text-xs text-gray-400">
            설정 및 고객센터
          </div>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">알림 설정</span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">공지사항</span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">
              고객센터 / 도움말
            </span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <button className="w-full flex justify-between items-center px-5 py-4 hover:bg-gray-50 transition-colors">
            <span className="text-sm font-medium text-gray-800">버전 정보</span>
            <span className="text-xs font-semibold text-gray-400">v1.0.0</span>
          </button>
        </div>

        <div className="flex justify-center gap-4 pb-8">
          <button className="text-xs text-gray-400 font-medium hover:text-gray-600 underline underline-offset-2">
            로그아웃
          </button>
          <span className="text-gray-300">|</span>
          <button className="text-xs text-gray-400 font-medium hover:text-gray-600 underline underline-offset-2">
            회원탈퇴
          </button>
        </div>
      </div>
    </div>
  );
};
