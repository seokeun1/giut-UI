import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- 1. 목업(Mock) 데이터 ---
const initialNotifications = [
  {
    id: 1,
    type: "proposal",
    title: "새로운 팀 제안",
    message:
      "김민재님이 [데이터로 서울을] 팀에 기획 포지션으로 제안을 보냈습니다.",
    time: "10분 전",
    isRead: false,
  },
  {
    id: 2,
    type: "accept",
    title: "팀 합류 수락",
    message:
      "축하합니다! [AI로 세상을 이롭게] 팀에 합류하셨습니다. 채팅방에서 인사해보세요.",
    time: "2시간 전",
    isRead: false,
  },
  {
    id: 3,
    type: "bookmark",
    title: "스크랩 공모전 마감 임박",
    message: "스크랩하신 [대학생 환경 아이디어 챌린지] 마감이 3일 남았습니다.",
    time: "어제",
    isRead: true,
  },
  {
    id: 4,
    type: "system",
    title: "기웃 업데이트 안내",
    message:
      "기웃 앱이 v1.0.0으로 업데이트 되었습니다. 새로운 기능을 확인해 보세요!",
    time: "2026.08.15",
    isRead: true,
  },
];

export const NotificationScreen = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notif) => ({ ...notif, isRead: true })),
    );
  };

  const getIcon = (type) => {
    switch (type) {
      case "proposal":
        return "📨";
      case "accept":
        return "🎉";
      case "bookmark":
        return "⏰";
      case "system":
        return "📢";
      default:
        return "🔔";
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* --- 2. 상단 헤더 --- */}
      <div className="px-5 pt-6 pb-4 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
        <div className="flex items-center gap-1">
          {/* 👇 채팅창과 동일한 SVG 아이콘으로 교체! (-ml-2를 주어 좌측 여백을 자연스럽게 맞췄습니다) */}
          <button
            onClick={() => navigate(-1)}
            aria-label="뒤로 가기"
            className="text-gray-800 p-2"
          >
            <svg
              className="w-5 h-5"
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
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight ml-1">
            알림
          </h1>
        </div>
        <button
          onClick={markAllAsRead}
          className="text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors"
        >
          모두 읽음
        </button>
      </div>

      {/* --- 3. 알림 리스트 영역 --- */}
      <div className="flex-1 overflow-y-auto bg-white pb-24">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400">
            <svg
              className="w-16 h-16 mb-4 text-gray-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <p className="text-sm font-medium">새로운 알림이 없습니다.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`px-5 py-4 border-b border-gray-50 flex gap-4 cursor-pointer transition-colors ${
                notif.isRead
                  ? "bg-white hover:bg-gray-50"
                  : "bg-blue-50/30 hover:bg-blue-50/50"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl shrink-0 relative">
                {getIcon(notif.type)}
                {!notif.isRead && (
                  <span className="absolute top-0 right-0 w-3 h-3 bg-blue-500 border-2 border-white rounded-full"></span>
                )}
              </div>

              <div className="flex-1 pt-0.5">
                <div className="flex justify-between items-start mb-1">
                  <h3
                    className={`text-sm ${notif.isRead ? "font-bold text-gray-800" : "font-extrabold text-blue-900"}`}
                  >
                    {notif.title}
                  </h3>
                  <span className="text-[11px] font-medium text-gray-400 shrink-0 ml-2">
                    {notif.time}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-snug line-clamp-2">
                  {notif.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
