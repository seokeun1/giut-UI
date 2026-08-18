// import React from "react";
import { useNavigate } from "react-router-dom";

export const OnboardingScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-between h-screen bg-white px-6 py-8 max-w-md mx-auto relative shadow-lg">
      <div className="flex flex-col items-center mt-20">
        <div className="text-5xl text-blue-600 mb-5 font-extrabold tracking-tighter">
          기웃
        </div>
        <h1 className="text-gray-500 text-sm font-medium text-center leading-relaxed">
          서울시 대학생을 위한
          <br />
          공모전 팀빌딩 앱
        </h1>
      </div>

      <div className="flex-1 flex items-center justify-center w-full my-8">
        <div className="w-64 h-64 bg-blue-50 rounded-full flex items-center justify-center text-blue-300 text-sm border border-blue-100">
          [일러스트 이미지 영역]
        </div>
      </div>

      <div className="w-full flex flex-col gap-5 mb-8">
        <button
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors shadow-sm"
          onClick={() => navigate("/profile")}
        >
          시작하기
        </button>
        <div className="text-center text-sm text-gray-500">
          이미 계정이 있으신가요?{" "}
          <button className="text-blue-600 font-semibold hover:underline ml-1">
            로그인
          </button>
        </div>
      </div>
    </div>
  );
};
