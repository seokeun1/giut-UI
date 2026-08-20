import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const initialMessages = [
  {
    id: 1,
    sender: "민재",
    isMe: false,
    type: "text",
    content: "안녕하세요! 팀 제안 감사합니다 😊",
    time: "오후 3:21",
  },
  {
    id: 2,
    sender: "나",
    isMe: true,
    type: "text",
    content: "같이 좋은 결과 만들어봐요! 💪",
    time: "오후 3:22",
  },
  {
    id: 3,
    sender: "서연",
    isMe: false,
    type: "file",
    content: "프로젝트 진행 방식\n간단히 정리해봤어요!",
    fileName: "진행 계획서.pdf",
    fileSize: "512 KB",
    time: "오후 3:28",
  },
  {
    id: 4,
    sender: "지훈",
    isMe: false,
    type: "file",
    content: "디자인 시안도 첨부합니다 ✨",
    fileName: "디자인 시안.pdf",
    fileSize: "1.2 MB",
    time: "오후 3:31",
  },
];

export const ChatScreen = () => {
  const navigate = useNavigate();
  const { teamId } = useParams();
  const teamNames = {
    "seoul-data": "서울 데이터 공모전 팀",
    "esg-campaign": "ESG 캠페인 프로젝트",
    "fintech-hackathon": "핀테크 해커톤 팀",
  };
  const teamName = teamNames[teamId] ?? "팀 채팅";

  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? "오후" : "오전";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const timeString = `${ampm} ${formattedHours}:${formattedMinutes}`;

    const newMessage = {
      id: Date.now(),
      sender: "나",
      isMe: true,
      type: "text",
      content: inputText,
      time: timeString,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white relative">
      <div className="flex justify-between items-center px-4 py-3 bg-white border-b border-gray-100 z-10 shrink-0">
        <button onClick={() => navigate(-1)} className="text-gray-800 p-2">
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

        <div className="flex flex-col items-center">
          <h1 className="text-base font-bold text-gray-900">{teamName}</h1>
          <span className="text-xs text-gray-500">4명</span>
        </div>

        <div className="flex gap-1">
          <button className="text-gray-800 p-2">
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button className="text-gray-800 p-2">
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-5 space-y-6 scrollbar-hide bg-white"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
          >
            {!msg.isMe && (
              <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center mr-2.5">
                <span className="text-lg">🧑‍💻</span>
              </div>
            )}

            <div
              className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"} max-w-[75%]`}
            >
              {!msg.isMe && (
                <span className="text-xs text-gray-600 mb-1.5 ml-1">
                  {msg.sender}
                </span>
              )}

              <div
                className={`flex items-end gap-2 ${msg.isMe ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className="flex flex-col gap-1.5">
                  <div
                    className={`px-4 py-2.5 text-sm whitespace-pre-wrap shadow-sm ${
                      msg.isMe
                        ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm"
                        : "bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {msg.type === "file" && (
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-center gap-3 w-56">
                      <div className="bg-red-500 rounded text-white text-[10px] font-bold px-1.5 py-2 flex items-center justify-center">
                        PDF
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm text-gray-800 truncate font-medium">
                          {msg.fileName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {msg.fileSize}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <span className="text-[11px] text-gray-400 mb-1 flex-shrink-0">
                  {msg.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center gap-2.5 shrink-0">
        <button className="w-8 h-8 rounded-full border border-blue-300 flex items-center justify-center text-blue-500 flex-shrink-0 hover:bg-blue-50 transition-colors">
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
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="메시지 입력..."
          className="flex-1 bg-gray-50 rounded-full px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <button
          onClick={handleSendMessage}
          className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0 hover:bg-blue-700 transition-colors shadow-sm"
        >
          <svg
            className="w-5 h-5 ml-0.5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
