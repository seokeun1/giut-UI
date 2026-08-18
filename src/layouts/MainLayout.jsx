import { Outlet } from "react-router-dom";
import { BottomNav } from "../components/BottomNav";

export const MainLayout = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white h-screen flex flex-col relative shadow-xl">
        <div className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
          <Outlet />
        </div>

        <BottomNav />
      </div>
    </div>
  );
};
