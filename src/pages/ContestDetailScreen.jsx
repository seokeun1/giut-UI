import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- 1. 목업(Mock) 데이터 ---
const contestDetail = {
  tag: "IT/과학",
  title: "2024 서울시 데이터 활용 공모전",
  host: "서울특별시",
  period: "2024.06.01 (토) ~ 06.30 (일)",
  target: "서울 소재 대학 재/휴학생",
  prize: "총 상금 3,000만원",
  link: "https://contest.seoul.go.kr",
};

const mockTeams = [
  {
    id: 1,
    name: "데이터로 서울을",
    currentCount: 3,
    maxCount: 5,
    positions: [
      { name: "백엔드", type: "primary" }, // 파란색 활성 태그
      { name: "프론트엔드", type: "default" }, // 회색 비활성 태그
      { name: "기획", type: "default" },
    ],
  },
];

export const ContestDetailScreen = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("개요"); // 탭 상태 관리

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* --- 2. 상단 네비게이션 헤더 --- */}
      <div className="flex justify-between items-center px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-gray-800 p-1">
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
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
                strokeWidth={1.5}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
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
                strokeWidth={1.5}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* --- 3. 공모전 상세 정보 영역 --- */}
      <div className="px-5 pt-2 pb-6">
        {/* 태그 */}
        <span className="inline-block px-2.5 py-1 mb-3 border border-blue-200 text-blue-500 rounded-md text-xs font-semibold">
          {contestDetail.tag}
        </span>

        {/* 제목 & 주최사 */}
        <h1 className="text-xl font-bold text-gray-900 mb-1">
          {contestDetail.title}
        </h1>
        <p className="text-sm text-gray-500 mb-6">{contestDetail.host}</p>

        {/* 상세 메타 정보 리스트 */}
        <div className="space-y-3">
          {/* 접수 기간 */}
          <div className="flex items-center text-sm">
            <div className="w-24 flex items-center gap-2 text-gray-500">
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              접수 기간
            </div>
            <div className="text-gray-900">{contestDetail.period}</div>
          </div>

          {/* 참가 대상 */}
          <div className="flex items-center text-sm">
            <div className="w-24 flex items-center gap-2 text-gray-500">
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
              참가 대상
            </div>
            <div className="text-gray-900">{contestDetail.target}</div>
          </div>

          {/* 시상 규모 */}
          <div className="flex items-center text-sm">
            <div className="w-24 flex items-center gap-2 text-gray-500">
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
                  d="M5 3v4M19 3v4M5 11h14M5 19h14m-7-8v8m-4-8a4 4 0 008 0"
                />
              </svg>
              시상 규모
            </div>
            <div className="text-gray-900">{contestDetail.prize}</div>
          </div>

          {/* 공식 사이트 */}
          <div className="flex items-center text-sm">
            <div className="w-24 flex items-center gap-2 text-gray-500">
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
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
              공식 사이트
            </div>
            <a
              href="#"
              className="text-blue-600 flex items-center gap-1 hover:underline truncate"
            >
              {contestDetail.link}
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* --- 4. 탭 메뉴 --- */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("개요")}
          className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === "개요" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400"}`}
        >
          개요
        </button>
        <button
          onClick={() => setActiveTab("상세 안내")}
          className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === "상세 안내" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400"}`}
        >
          상세 안내
        </button>
      </div>

      {/* --- 5. 팀 구성하기 & 리스트 영역 --- */}
      <div className="px-5 pt-6 pb-10 flex-1 bg-white">
        {/* 메인 액션 버튼 */}
        <button
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors shadow-sm mb-10"
          onClick={() => navigate("/team/create")}
        >
          팀 구성하기
        </button>

        {/* 모집 중인 팀 헤더 */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-bold text-gray-900">모집 중인 팀</h2>
          <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center">
            전체 보기
            <svg
              className="w-3 h-3 ml-0.5"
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

        {/* 팀 카드 리스트 */}
        <div className="space-y-3">
          {mockTeams.map((team) => (
            <div
              key={team.id}
              className="border border-gray-100 rounded-2xl p-4 shadow-sm bg-white"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-gray-900">{team.name}</h3>
                <span className="text-xs font-semibold text-gray-500">
                  {team.currentCount}/{team.maxCount}명 모집
                </span>
              </div>

              {/* 포지션 슬롯 태그 */}
              <div className="flex gap-2">
                {team.positions.map((pos, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold ${
                      pos.type === "primary"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-gray-50 text-gray-500"
                    }`}
                  >
                    {pos.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
