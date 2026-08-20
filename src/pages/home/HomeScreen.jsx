import { useNavigate } from "react-router-dom";
import logoSymbol from "../../assets/images/logo-symbol.png";

// --- 1. 화면에 보여줄 간략한 목업 데이터 ---
const contestList = [
  {
    id: 1,
    title: "2024 서울시 데이터 활용 공모전",
    dday: "D-15",
    tag: "IT/과학",
  },
  { id: 2, title: "대학생 환경 아이디어 챌린지", dday: "D-3", tag: "기획" },
  { id: 3, title: "디자인으로 만드는 ESG 캠페인", dday: "D-10", tag: "디자인" },
  { id: 4, title: "제 12회 핀테크 해커톤", dday: "D-21", tag: "개발" },
];

const activityList = [
  {
    id: 1,
    title: "현대자동차 대학생 서포터즈 10기",
    dday: "D-5",
    tag: "서포터즈",
  },
  { id: 2, title: "카카오 임팩트 IT 교육 봉사단", dday: "D-7", tag: "봉사" },
  { id: 3, title: "글로벌 마케팅 실무 체험단", dday: "D-14", tag: "마케팅" },
];

export const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* --- 2. 상단 헤더 --- */}
      <div className="bg-white px-5 pt-6 pb-3 flex justify-between items-center shadow-sm shrink-0">
        {/* 👇 로고 이미지와 '기웃' 텍스트를 하나의 그룹으로 묶고 수평 정렬(items-center) 처리 */}
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-blue-600 tracking-tight">
            기웃
          </h1>
          <img
            src={logoSymbol}
            alt="기웃 심볼"
            // relative: 위치 조절의 기준점
            // -left-1: 왼쪽으로 살짝 이동
            // top-0.5: 아래쪽으로 살짝 이동
            className="w-10 h-10 object-contain relative -left-1 top-0.5"
          />
        </div>
        {/* 우측 아이콘 버튼 영역 */}
        <div className="flex gap-4 text-gray-800">
          <button
            type="button"
            onClick={() => navigate("/search")}
            aria-label="검색 열기"
          >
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
          <button onClick={() => navigate("/notifications")}>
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-5 space-y-5">
        {/* --- 3. 환영 배너 (선택 사항) --- */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-5 text-white shadow-md">
          <h2 className="font-bold text-lg">
            이번 방학엔 어떤 프로젝트를 할까요?
          </h2>
          <p className="text-sm opacity-90 mt-1">
            나에게 딱 맞는 공모전과 팀원을 찾아보세요!
          </p>
        </div>

        {/* --- 4. 공모전 섹션 카드 --- */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-900">🏆 인기 공모전</h3>
            <button
              type="button"
              onClick={() => navigate("/opportunities/contests")}
              className="text-xs text-gray-400 font-medium hover:text-gray-600 flex items-center"
            >
              더보기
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

          <div className="space-y-4">
            {contestList.map((item) => (
              <div
                key={item.id}
                onClick={() => item.id === 1 && navigate("/detail")}
                className={`flex justify-between items-center group ${
                  item.id === 1 ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded shrink-0">
                    {item.tag}
                  </span>
                  <span className="text-sm text-gray-800 truncate group-hover:underline font-medium">
                    {item.title}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-red-500 shrink-0 ml-2 bg-red-50 px-1.5 py-0.5 rounded">
                  {item.dday}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-900">
              ✨ 추천 대외활동
            </h3>
            <button
              type="button"
              onClick={() => navigate("/opportunities/activities")}
              className="text-xs text-gray-400 font-medium hover:text-gray-600 flex items-center"
            >
              더보기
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

          <div className="space-y-4">
            {activityList.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center cursor-pointer group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded shrink-0">
                    {item.tag}
                  </span>
                  <span className="text-sm text-gray-800 truncate group-hover:underline font-medium">
                    {item.title}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-red-500 shrink-0 ml-2 bg-red-50 px-1.5 py-0.5 rounded">
                  {item.dday}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
