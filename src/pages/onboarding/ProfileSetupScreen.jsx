import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const ProfileSetupScreen = () => {
  const navigate = useNavigate();

  const [department, setDepartment] = useState("컴퓨터과학부");
  const [studentId, setStudentId] = useState("20221234");
  const [gender, setGender] = useState("남성");

  const [experiences, setExperiences] = useState(["공모전 참여"]);
  const [interests, setInterests] = useState(["AI/ML"]);

  const toggleExperience = (exp) => {
    setExperiences((prev) =>
      prev.includes(exp) ? prev.filter((item) => item !== exp) : [...prev, exp],
    );
  };

  const toggleInterest = (interest) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest],
    );
  };

  const getTagStyle = (isSelected) => {
    return isSelected
      ? "px-4 py-2 rounded-full text-sm font-semibold border-2 border-blue-400 text-blue-500 bg-blue-50 transition-all"
      : "px-4 py-2 rounded-full text-sm font-medium border border-gray-200 text-gray-500 bg-white transition-all";
  };

  return (
    <div className="flex flex-col h-screen bg-white px-6 py-6 pb-10">
      <div className="flex justify-between items-center mb-10">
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
        <h1 className="text-lg font-bold text-gray-900">프로필 설정</h1>
        <button
          onClick={() => navigate("/home")}
          className="text-sm text-blue-500 font-semibold"
        >
          건너뛰기
        </button>
      </div>

      <div className="flex justify-center mb-10">
        <div className="relative w-28 h-28">
          <div className="w-full h-full rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
            <span className="text-gray-400 text-sm font-semibold">사진</span>
          </div>

          <button className="absolute bottom-0 right-0 translate-x-1 translate-y-1 bg-white p-2.5 rounded-full shadow-md border border-gray-100 flex items-center justify-center z-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-7 overflow-y-auto pb-4 scrollbar-hide">
        <div className="flex items-center">
          <label className="text-sm font-bold text-gray-800 w-20">학과</label>
          <div className="flex-1 relative">
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-700 appearance-none bg-transparent focus:outline-none focus:border-blue-500"
            >
              <option value="컴퓨터과학부">컴퓨터공학부</option>
              <option value="경영학부">경영학부</option>
              <option value="디자인학과">디자인학과</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <label className="text-sm font-bold text-gray-800 w-20">학번</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="flex-1 border border-gray-200 rounded-xl p-3 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center">
          <label className="text-sm font-bold text-gray-800 w-20">성별</label>
          <div className="flex-1 flex gap-3">
            <button
              onClick={() => setGender("남성")}
              className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${gender === "남성" ? "bg-blue-600 text-white" : "bg-white text-gray-400 border border-gray-200"}`}
            >
              남성
            </button>
            <button
              onClick={() => setGender("여성")}
              className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${gender === "여성" ? "bg-blue-600 text-white" : "bg-white text-gray-400 border border-gray-200"}`}
            >
              여성
            </button>
          </div>
        </div>

        <div className="pt-2">
          <label className="text-sm font-bold text-gray-800 block mb-4">
            활동 경험
          </label>
          <div className="flex flex-wrap gap-2.5">
            {["공모전 참여", "동아리", "인턴"].map((exp) => (
              <button
                key={exp}
                onClick={() => toggleExperience(exp)}
                className={getTagStyle(experiences.includes(exp))}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <label className="text-sm font-bold text-gray-800 block mb-4">
            관심 분야
          </label>
          <div className="flex flex-wrap gap-2.5 items-center">
            {["AI/ML", "웹 서비스", "디자인"].map((interest) => (
              <button
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={getTagStyle(interests.includes(interest))}
              >
                {interest}
              </button>
            ))}
            <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:bg-gray-50">
              +
            </button>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <button
          onClick={() => navigate("/home")}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          저장하기
        </button>
      </div>
    </div>
  );
};
