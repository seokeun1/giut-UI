import { useLocation, useNavigate } from "react-router-dom";

export const TeamDetailScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 이전 화면에서 넘겨준 팀 데이터를 받아옵니다.
  const team = location.state?.team;

  // 만약 새로고침 등으로 데이터가 유실되면 뒤로 돌려보냅니다.
  if (!team) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <p className="text-gray-500 mb-4">팀 정보를 불러올 수 없습니다.</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* --- 1. 상단 네비게이션 헤더 --- */}
      <div className="bg-white px-5 pt-6 pb-4 flex items-center shrink-0">
        <button
          onClick={() => navigate(-1)}
          aria-label="뒤로 가기"
          className="mr-2 p-2 text-gray-800"
        >
          <svg
            className="h-5 w-5"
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
        <h1 className="text-lg font-bold text-gray-900 truncate">
          {team.name}
        </h1>
      </div>

      {/* --- 2. 상세 정보 스크롤 영역 --- */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* 기본 정보 섹션 */}
        <div className="bg-white px-5 py-6 mb-2 border-b border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-2xl font-extrabold text-gray-900">
              {team.name}
            </h2>
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
              {team.currentCount}/{team.maxCount}명
            </span>
          </div>
          <p className="text-sm text-gray-500 font-medium mb-6">
            {team.category || "공모전 팀"}
          </p>

          <h3 className="text-xs font-bold text-gray-400 mb-2">모집 포지션</h3>
          <div className="flex flex-wrap gap-2">
            {team.positions?.map((pos, idx) => (
              <span
                key={idx}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                  pos.isOpen
                    ? "border border-blue-400 text-blue-600 bg-white"
                    : "bg-gray-50 text-gray-400 border border-transparent"
                }`}
              >
                {pos.name} {pos.isOpen ? "모집중" : "마감"}
              </span>
            ))}
          </div>
        </div>

        {/* 팀 세부 정보 섹션 */}
        <div className="bg-white px-5 py-6 space-y-6 border-y border-gray-100">
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">활동 방식</h3>
            <p className="text-sm text-gray-700 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
              {team.activityMode || "온라인 + 오프라인"}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">팀 소개</h3>
            <div className="text-sm text-gray-700 bg-gray-50 px-4 py-4 rounded-xl border border-gray-100 min-h-[120px] whitespace-pre-wrap">
              {team.introduction || "아직 등록된 소개글이 없습니다."}
            </div>
          </div>
        </div>
      </div>

      {/* --- 3. 하단 고정 지원하기 버튼 --- */}
      <div className="absolute bottom-0 w-full bg-white px-5 py-4 border-t border-gray-100 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => {
            alert("지원이 완료되었습니다!");
            navigate(-1);
          }}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          팀 지원하기
        </button>
      </div>
    </div>
  );
};
