import { useNavigate } from "react-router-dom";

const mockMembers = [
  {
    id: 1,
    name: "김민재",
    department: "컴퓨터공학부 · 3학년",
    tags: [
      { text: "백엔드", isPrimary: true },
      { text: "AI/ML", isPrimary: false },
      { text: "클린코드", isPrimary: false },
    ],
    description: "협업과 문제 해결을 즐깁니다!",
  },
  {
    id: 2,
    name: "이서연",
    department: "경영학과 · 3학년",
    tags: [
      { text: "기획", isPrimary: true },
      { text: "서비스 기획", isPrimary: false },
      { text: "시장분석", isPrimary: false },
    ],
    description: "사용자 중심 기획을 좋아해요.",
  },
  {
    id: 3,
    name: "박지훈",
    department: "디자인학과 · 2학년",
    tags: [
      { text: "디자인", isPrimary: true },
      { text: "Figma", isPrimary: false },
      { text: "브랜딩", isPrimary: false },
    ],
    description: "깔끔한 디자인으로 소통해요.",
  },
  {
    id: 4,
    name: "임어진",
    department: "컴퓨터과학부 · 3학년",
    tags: [
      { text: "프론트엔드", isPrimary: true },
      { text: "React", isPrimary: false },
      { text: "JavaScript", isPrimary: false },
    ],
    description: "실무 중심의 프로젝트를 선호합니다.",
  },
];

export const TeamMemberSearchScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-gray-100 shrink-0">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-800 text-2xl font-light"
          >
            &lt;
          </button>
          <h1 className="text-lg font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">
            팀원 찾기
          </h1>
          <button className="text-sm font-semibold text-blue-600">필터</button>
        </div>

        <div className="relative">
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
            className="w-full bg-gray-100 text-sm text-gray-900 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="이름, 학과, 포지션 검색"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 scrollbar-hide">
        {mockMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
          >
            <div className="flex gap-4 mb-3">
              <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 overflow-hidden flex-shrink-0 flex items-center justify-center text-xl">
                🧑‍💻
              </div>

              <div className="flex-1 pt-1">
                <div className="flex items-end gap-2 mb-2">
                  <h3 className="font-bold text-gray-900 text-lg leading-none">
                    {member.name}
                  </h3>
                  <span className="text-xs text-gray-500 leading-none pb-0.5">
                    {member.department}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {member.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold ${
                        tag.isPrimary
                          ? "bg-blue-50 text-blue-500"
                          : "bg-gray-50 text-gray-500"
                      }`}
                    >
                      {tag.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-4 px-1">
              {member.description}
            </p>

            <div className="flex justify-end">
              <button className="px-4 py-1.5 border border-blue-500 text-blue-600 font-bold rounded-lg text-sm hover:bg-blue-50 transition-colors">
                제안 보내기
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
