import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const TeamCreateScreen = () => {
  const navigate = useNavigate();

  const [teamName, setTeamName] = useState("");
  const [positions, setPositions] = useState(["백엔드", "프론트엔드", "기획"]);
  const [activityMode, setActivityMode] = useState("온라인 + 오프라인");
  const [introduction, setIntroduction] = useState("");

  const handleCreateTeam = () => {
    if (!teamName.trim()) {
      alert("팀명을 입력해주세요!");
      return;
    }

    // 새로 만들어진 팀 데이터 객체 조립
    const newTeam = {
      id: Date.now(), // 고유 아이디 생성
      name: teamName,
      category: "IT/과학", // (기본값 설정)
      currentCount: 1, // 방장은 포함이므로 1명
      maxCount: 5,
      // 선택한 포지션들을 모집 중(isOpen: true) 상태로 변환
      positions: positions.map((pos) => ({ name: pos, isOpen: true })),
    };

    // 기존 localStorage에 저장된 팀 목록을 불러옴 (없으면 빈 배열)
    const existingTeams = JSON.parse(localStorage.getItem("teamList")) || [];

    // 새 팀을 맨 앞에 추가해서 다시 저장
    localStorage.setItem(
      "teamList",
      JSON.stringify([newTeam, ...existingTeams]),
    );

    // 완료 알림 후 팀 리스트(6번) 화면으로 이동
    alert("팀이 성공적으로 등록되었습니다!");
    navigate("/detail");
  };
  const togglePosition = (pos) => {
    if (positions.includes(pos)) {
      setPositions(positions.filter((p) => p !== pos));
    } else {
      if (positions.length >= 3) {
        alert("모집 포지션은 최대 3개까지만 선택할 수 있습니다.");
        return;
      }
      setPositions([...positions, pos]);
    }
  };

  const handleIntroductionChange = (e) => {
    const text = e.target.value;
    if (text.length <= 100) {
      setIntroduction(text);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white px-5 py-6">
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          aria-label="뒤로 가기"
          className="p-2 text-gray-800"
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
        <h1 className="text-lg font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">
          팀 만들기
        </h1>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-6 pb-20">
        <div>
          <label className="text-sm font-bold text-gray-900 block mb-2">
            팀명
          </label>
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="팀 이름을 입력하세요"
            className="w-full border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <div className="flex justify-between items-end mb-2">
            <label className="text-sm font-bold text-gray-900">
              모집 포지션
            </label>
            <span className="text-xs text-gray-400 font-medium">
              최대 3개 선택
            </span>
          </div>
          <div className="flex gap-2">
            {["백엔드", "프론트엔드", "기획", "디자인"].map((pos) => {
              const isSelected = positions.includes(pos);
              return (
                <button
                  key={pos}
                  onClick={() => togglePosition(pos)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border border-blue-400 text-blue-600 bg-blue-50"
                      : "border border-gray-200 text-gray-500 bg-white"
                  }`}
                >
                  {pos}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-900 block mb-2">
            활동 방식
          </label>
          <div className="relative">
            <select
              value={activityMode}
              onChange={(e) => setActivityMode(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 appearance-none bg-white focus:outline-none focus:border-blue-500"
            >
              <option value="온라인">온라인</option>
              <option value="오프라인">오프라인</option>
              <option value="온라인 + 오프라인">온라인 + 오프라인</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-900 block mb-2">
            소개
          </label>
          <div className="relative">
            <textarea
              value={introduction}
              onChange={handleIntroductionChange}
              placeholder="팀을 소개해주세요 (최대 100자)"
              className="w-full border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 h-32 resize-none"
            />
            <div className="absolute bottom-3 right-4 text-xs text-gray-400 font-medium">
              {introduction.length}/100
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-4 pb-2">
        <button
          onClick={handleCreateTeam}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          팀 등록하기
        </button>
      </div>
    </div>
  );
};
