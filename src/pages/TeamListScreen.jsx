import { useState } from "react";

const categories = ["전체", "IT/과학", "기획/아이디어", "디자인", "마케팅"];

const mockTeams = [
  {
    id: 1,
    name: "AI로 세상을 이롭게",
    category: "IT/과학",
    currentCount: 4,
    maxCount: 5,
    positions: [
      { name: "백엔드", isOpen: false },
      { name: "프론트엔드", isOpen: false },
      { name: "기획", isOpen: true },
    ],
  },
  {
    id: 2,
    name: "그린 아이디어즈",
    category: "기획/아이디어",
    currentCount: 3,
    maxCount: 5,
    positions: [
      { name: "백엔드", isOpen: false },
      { name: "프론트엔드", isOpen: false },
      { name: "기획", isOpen: true },
    ],
  },
  {
    id: 3,
    name: "캠퍼스 브랜드 제작소",
    category: "디자인",
    currentCount: 2,
    maxCount: 4,
    positions: [
      { name: "백엔드", isOpen: true },
      { name: "프론트엔드", isOpen: true },
      { name: "기획", isOpen: false },
    ],
  },
];

export const TeamListScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  return (
    <>
      <div className="px-5 pt-6 pb-4">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            팀 리스트
          </h1>
          <div className="flex gap-4">
            <button className="text-gray-800">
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button className="text-gray-800">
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
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 mb-4">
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
        {mockTeams.map((team) => (
          <div
            key={team.id}
            className="border border-gray-100 rounded-3xl p-5 mb-4 shadow-sm bg-white cursor-pointer hover:border-blue-300 transition-colors"
          >
            <div className="flex justify-between items-start mb-1">
              <h2 className="text-lg font-bold text-gray-900">{team.name}</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>
            </div>

            <p className="text-sm text-gray-500 font-medium mb-4">
              {team.category} · {team.currentCount}/{team.maxCount}명
            </p>

            <div className="flex gap-2">
              {team.positions.map((pos, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    pos.isOpen
                      ? "border border-blue-400 text-blue-600 bg-white"
                      : "bg-gray-50 text-gray-400 border border-transparent"
                  }`}
                >
                  {pos.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
