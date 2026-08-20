import { useMemo, useState } from "react";

const profiles = [
  {
    id: 1,
    name: "김민재",
    department: "컴퓨터공학과 · 3학년",
    role: "개발",
    skills: ["AI/ML", "프론트엔드"],
    description: "아이디어를 실제 서비스로 만드는 일을 좋아해요.",
    initial: "김",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    name: "이서연",
    department: "경영학과 · 3학년",
    role: "기획",
    skills: ["서비스 기획", "시장 분석"],
    description: "사용자 관점에서 문제를 발견하고 해결합니다.",
    initial: "이",
    color: "bg-violet-100 text-violet-600",
  },
  {
    id: 3,
    name: "박지윤",
    department: "디자인학과 · 2학년",
    role: "디자인",
    skills: ["Figma", "브랜딩"],
    description: "명확하고 즐거운 경험을 디자인하고 싶어요.",
    initial: "박",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 4,
    name: "최우진",
    department: "컴퓨터공학과 · 3학년",
    role: "개발",
    skills: ["React", "JavaScript"],
    description: "팀과 함께 빠르게 제품을 만들어 보는 것을 선호합니다.",
    initial: "최",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 5,
    name: "한유진",
    department: "미디어커뮤니케이션학과 · 2학년",
    role: "마케팅",
    skills: ["콘텐츠", "SNS"],
    description: "좋은 프로젝트가 더 많은 사람에게 닿게 만들어요.",
    initial: "한",
    color: "bg-amber-100 text-amber-600",
  },
];

const filters = ["전체", "기획", "디자인", "개발", "마케팅"];

export const TeamMemberSearchScreen = () => {
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("전체");
  const filteredProfiles = useMemo(
    () =>
      profiles.filter((profile) => {
        const matchesFilter =
          selectedFilter === "전체" || profile.role === selectedFilter;
        const searchableText = [
          profile.name,
          profile.department,
          profile.role,
          ...profile.skills,
        ].join(" ");
        return (
          matchesFilter &&
          searchableText.toLowerCase().includes(query.toLowerCase())
        );
      }),
    [query, selectedFilter],
  );

  return (
    <div className="min-h-full bg-gray-50 pb-5">
      <header className="border-b border-gray-100 bg-white px-5 pt-6 pb-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">기웃허브</h1>
            <p className="mt-1 text-xs text-gray-500">
              함께 프로젝트할 사람을 찾아보세요
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2.5">
          <svg
            className="h-5 w-5 shrink-0 text-gray-400"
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
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="이름, 학과, 스킬 검색"
            aria-label="프로필 검색"
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto bg-white px-5 py-3 scrollbar-hide">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setSelectedFilter(filter)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${selectedFilter === filter ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <main className="px-5 py-5">
        <p className="mb-3 text-sm font-semibold text-gray-700">
          공개 프로필{" "}
          <span className="text-blue-600">{filteredProfiles.length}</span>명
        </p>
        <div className="space-y-5">
          {filteredProfiles.map((profile) => (
            <article
              key={profile.id}
              className="rounded-2xl border border-gray-100 bg-white px-2 pt-4 pb-2 shadow-sm"
            >
              <div className="flex gap-4">
                <div className="mt-1 ml-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4.5 21a7.5 7.5 0 0115 0"
                    />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 leading-5">
                    <h2 className="font-bold text-gray-900">{profile.name}</h2>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold leading-none text-blue-600">
                      {profile.role}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-5 text-gray-500">
                    {profile.department}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {profile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-gray-50 px-2 py-0.5 text-[11px] font-medium leading-4 text-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-700">
                {profile.description}
              </p>
              <div className="mt-2 flex items-center justify-between border-t border-gray-50 pt-1.5">
                <span className="text-xs font-medium text-green-600">
                  ● 팀원 모집 중
                </span>
                <button
                  type="button"
                  className="rounded-lg border border-blue-500 px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50"
                >
                  프로필 보기
                </button>
              </div>
            </article>
          ))}
        </div>
        {filteredProfiles.length === 0 && (
          <p className="py-12 text-center text-sm text-gray-400">
            조건에 맞는 공개 프로필이 없어요.
          </p>
        )}
      </main>
    </div>
  );
};
