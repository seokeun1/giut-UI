import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const HomeSearchScreen = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center gap-3 bg-white px-5 pt-7 pb-4 shadow-sm">
        <button
          type="button"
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
        <form
          className="flex flex-1 items-center gap-2 rounded-xl bg-gray-100 px-3 py-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <svg className="h-5 w-5 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="공모전, 대외활동 검색"
            aria-label="공모전, 대외활동 검색"
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="검색어 지우기"
              className="text-lg leading-none text-gray-400"
            >
              ×
            </button>
          )}
        </form>
      </header>

      <main className="px-5 py-6 text-center text-sm text-gray-400">
        검색어를 입력해 공모전과 대외활동을 찾아보세요.
      </main>
    </div>
  );
};
