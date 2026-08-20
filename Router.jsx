import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { EmptyLayout } from "./src/layouts/EmptyLayout";
import { MainLayout } from "./src/layouts/MainLayout";
import { HomeScreen } from "./src/pages/home/HomeScreen";
import { HomeSearchScreen } from "./src/pages/home/HomeSearchScreen";
import { OnboardingScreen } from "./src/pages/onboarding/OnboardingScreen";
import { ProfileSetupScreen } from "./src/pages/onboarding/ProfileSetupScreen";
import { ContestDetailScreen } from "./src/pages/home/ContestDetailScreen";
import { TeamCreateScreen } from "./src/pages/teams/TeamCreateScreen";
import { TeamMemberSearchScreen } from "./src/pages/teams/TeamMemberSearchScreen";
import { ChatScreen } from "./src/pages/ChatScreen";
import { MyPageScreen } from "./src/pages/MyPageScreen";
import { NotificationScreen } from "./src/pages/NotificationScreen";
import { TeamDetailScreen } from "./src/pages/teams/TeamDetailScreen";

export const Router = () => {
  useEffect(() => {
    const clearDataOnRefresh = () => {
      localStorage.removeItem("teamList"); // 팀 데이터 삭제
    };

    // 브라우저가 새로고침되거나 탭이 닫히기 직전에 함수를 실행합니다.
    window.addEventListener("beforeunload", clearDataOnRefresh);

    // 컴포넌트가 사라질 때 이벤트 리스너도 깔끔하게 정리합니다.
    return () => {
      window.removeEventListener("beforeunload", clearDataOnRefresh);
    };
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<EmptyLayout />}>
          <Route path="/" element={<OnboardingScreen />} />
          <Route path="/profile" element={<ProfileSetupScreen />} />
          <Route path="/detail" element={<ContestDetailScreen />} />
          <Route path="/team/create" element={<TeamCreateScreen />} />
          <Route path="/team/detail" element={<TeamDetailScreen />} />
          <Route path="/notifications" element={<NotificationScreen />} />
          <Route path="/search" element={<HomeSearchScreen />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/team/search" element={<TeamMemberSearchScreen />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/my" element={<MyPageScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
