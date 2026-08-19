import { useState } from "react";
import { useNavigate } from "react-router-dom";

const mockContests = [
  {
    id: 1,
    title: "2024 서울시 데이터 활용 공모전",
    tags: ["IT/과학", "서울시"],
    deadline: "2024.06.30 (일)",
    recruitingCount: 120,
    views: "2.1K",
  },
  {
    id: 2,
    title: "대학생 환경 아이디어 챌린지",
    tags: ["기획/아이디어", "환경"],
    deadline: "2024.06.18 (화)",
    recruitingCount: 68,
    views: "1.2K",
  },
  {
    id: 3,
    title: "디자인으로 만드는 ESG 캠페인",
    tags: ["디자인", "ESG"],
    deadline: "2024.06.25 (화)",
    recruitingCount: 54,
    views: "980",
  },
];

const categories = ["전체", "IT/과학", "기획/아이디어", "디자인", "마케팅"];

export const ContestBoardScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const navigate = useNavigate();
  return (
    <>
      <div className="px-5 pt-6 pb-2">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-extrabold text-blue-600 tracking-tight">
            기웃
          </h1>
          <button
            onClick={() => navigate("/notifications")}
            className="text-gray-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
              />
            </svg>
          </button>
        </div>

        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            className="w-full bg-gray-50 text-sm text-gray-900 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="공모전, 키워드 검색"
          />
        </div>
      </div>

      <div className="px-5 mb-2">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                selectedCategory === category
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-500 border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5">
        {mockContests.map((contest) => (
          <div
            key={contest.id}
            onClick={() => navigate("/detail")}
            className="border border-gray-100 rounded-2xl p-5 mb-4 shadow-sm bg-white"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              {contest.title}
            </h2>

            <div className="flex gap-2 mb-4">
              {contest.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-blue-50 text-blue-500 text-xs font-semibold rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-red-500">
                ~ {contest.deadline} 마감
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500 font-medium">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    {contest.recruitingCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    {contest.views}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
