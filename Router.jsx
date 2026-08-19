import { BrowserRouter, Routes, Route } from "react-router-dom";

import { EmptyLayout } from "./src/layouts/EmptyLayout";
import { MainLayout } from "./src/layouts/MainLayout";

import { OnboardingScreen } from "./src/pages/OnboardingScreen";
import { ProfileSetupScreen } from "./src/pages/ProfileSetupScreen";
import { ContestBoardScreen } from "./src/pages/ContestBoardScreen";
import { ContestDetailScreen } from "./src/pages/ContestDetailScreen";
import { TeamCreateScreen } from "./src/pages/TeamCreateScreen";
import { TeamListScreen } from "./src/pages/TeamListScreen";
import { TeamMemberSearchScreen } from "./src/pages/TeamMemberSearchScreen";
import { ChatScreen } from "./src/pages/ChatScreen";
import { MyPageScreen } from "./src/pages/MyPageScreen";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<EmptyLayout />}>
          <Route path="/" element={<OnboardingScreen />} />
          <Route path="/profile" element={<ProfileSetupScreen />} />
          <Route path="/detail" element={<ContestDetailScreen />} />
          <Route path="/team/create" element={<TeamCreateScreen />} />
          <Route path="/team/search" element={<TeamMemberSearchScreen />} />
          <Route path="/chat" element={<ChatScreen />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/home" element={<ContestBoardScreen />} />
          <Route path="/team" element={<TeamListScreen />} />
          <Route path="/my" element={<MyPageScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
