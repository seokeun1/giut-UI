import { useNavigate } from "react-router-dom";

const teams = [
  { id: "seoul-data", name: "서울 데이터 공모전 팀", members: 4, message: "회의 시간은 오늘 저녁 8시로 할까요?", time: "오후 3:31", unread: 2, color: "bg-blue-100 text-blue-600" },
  { id: "esg-campaign", name: "ESG 캠페인 프로젝트", members: 3, message: "디자인 시안 확인 부탁드려요!", time: "어제", unread: 0, color: "bg-emerald-100 text-emerald-600" },
  { id: "fintech-hackathon", name: "핀테크 해커톤 팀", members: 5, message: "기획안 초안을 공유했어요.", time: "월요일", unread: 0, color: "bg-violet-100 text-violet-600" },
];

export const ChatListScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-gray-50">
      <header className="border-b border-gray-100 bg-white px-5 pt-6 pb-4">
        <h1 className="text-xl font-extrabold text-gray-900">채팅</h1>
        <p className="mt-1 text-xs text-gray-500">내가 참여 중인 팀의 대화를 확인하세요</p>
      </header>

      <main className="px-5 py-5">
        <p className="mb-3 text-sm font-semibold text-gray-700">내 팀 <span className="text-blue-600">{teams.length}</span></p>
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {teams.map((team, index) => (
            <button
              key={team.id}
              type="button"
              onClick={() => navigate(`/chat/${team.id}`)}
              className={`flex w-full items-center gap-3 p-4 text-left hover:bg-gray-50 ${index !== teams.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold ${team.color}`}>
                팀
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="truncate text-sm font-bold text-gray-900">{team.name}</h2>
                  <span className="shrink-0 text-[11px] text-gray-400">{team.time}</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <p className="truncate text-xs text-gray-500">{team.message}</p>
                  {team.unread > 0 && <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">{team.unread}</span>}
                </div>
                <p className="mt-1 text-[11px] text-gray-400">멤버 {team.members}명</p>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};
