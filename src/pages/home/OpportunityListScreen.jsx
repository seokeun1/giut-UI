import { useNavigate, useParams } from "react-router-dom";

const opportunityLists = {
  contests: {
    title: "인기 공모전",
    tagClass: "bg-blue-50 text-blue-600",
    items: [
      { id: 1, tag: "IT/과학", title: "2024 서울시 데이터 활용 공모전", organizer: "서울특별시", dday: "D-15" },
      { id: 2, tag: "기획", title: "대학생 환경 아이디어 챌린지", organizer: "환경부", dday: "D-3" },
      { id: 3, tag: "디자인", title: "디자인으로 만드는 ESG 캠페인", organizer: "한국디자인진흥원", dday: "D-10" },
      { id: 4, tag: "개발", title: "제 12회 핀테크 해커톤", organizer: "금융위원회", dday: "D-21" },
      { id: 5, tag: "영상", title: "청년 콘텐츠 크리에이터 공모전", organizer: "한국콘텐츠진흥원", dday: "D-28" },
    ],
  },
  activities: {
    title: "추천 대외활동",
    tagClass: "bg-green-50 text-green-600",
    items: [
      { id: 1, tag: "서포터즈", title: "현대자동차 대학생 서포터즈 10기", organizer: "현대자동차", dday: "D-5" },
      { id: 2, tag: "봉사", title: "카카오 임팩트 IT 교육 봉사단", organizer: "카카오 임팩트", dday: "D-7" },
      { id: 3, tag: "마케팅", title: "글로벌 브랜드 실무 체험단", organizer: "글로벌 브랜드", dday: "D-14" },
      { id: 4, tag: "서포터즈", title: "대학생 금융 콘텐츠 에디터", organizer: "금융교육협회", dday: "D-19" },
      { id: 5, tag: "교육", title: "AI 커리어 부트캠프", organizer: "AI 교육센터", dday: "D-30" },
    ],
  },
};

export const OpportunityListScreen = () => {
  const navigate = useNavigate();
  const { type } = useParams();
  const list = opportunityLists[type] ?? opportunityLists.contests;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center border-b border-gray-100 bg-white px-4 py-3 shadow-sm">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="뒤로 가기"
          className="p-2 text-gray-800"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="flex-1 pr-9 text-center text-lg font-bold text-gray-900">{list.title}</h1>
      </header>

      <main className="space-y-3 px-5 py-5">
        {list.items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => type === "contests" && item.id === 1 && navigate("/detail")}
            className={`flex w-full items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-sm ${
              type === "contests" && item.id === 1 ? "cursor-pointer" : "cursor-default"
            }`}
          >
            <div className="min-w-0 pr-3">
              <span className={`inline-block rounded px-2 py-1 text-[10px] font-bold ${list.tagClass}`}>
                {item.tag}
              </span>
              <p className="mt-2 truncate text-sm font-medium text-gray-900">{item.title}</p>
              <p className="mt-1 text-xs text-gray-400">주최 · {item.organizer}</p>
            </div>
            <span className="shrink-0 rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-bold text-red-500">{item.dday}</span>
          </button>
        ))}
      </main>
    </div>
  );
};
