import { Outlet } from "react-router-dom";

export const EmptyLayout = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white h-screen overflow-y-auto relative shadow-xl">
        <Outlet />
      </div>
    </div>
  );
};
