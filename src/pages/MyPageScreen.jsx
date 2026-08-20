import { useNavigate } from "react-router-dom";

const Chevron = () => (
  <svg
    className="h-4 w-4 text-gray-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5l7 7-7 7"
    />
  </svg>
);

const MenuRow = ({ children, last = false }) => (
  <button
    type="button"
    className={`flex w-full items-center justify-between px-4 py-4 text-left hover:bg-gray-50 ${last ? "" : "border-b border-gray-100"}`}
  >
    <span className="text-sm font-medium text-gray-800">{children}</span>
    <Chevron />
  </button>
);

export const MyPageScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-gray-50 pb-8">
      <header className="border-b border-gray-100 bg-white px-5 pt-7 pb-4">
        <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
          마이페이지
        </h1>
      </header>

      <main className="space-y-4 px-5 py-5">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="flex w-full items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm hover:bg-gray-50"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4.5 21a7.5 7.5 0 0115 0"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">이루매</h2>
              <p className="mt-1 text-sm text-gray-500">컴퓨터과학부 · 3학년</p>
              <span className="mt-2 inline-block rounded bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600">
                프로필 수정
              </span>
            </div>
          </div>
          <Chevron />
        </button>

        <section className="rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
          <div className="flex text-center">
            <div className="flex-1 rounded-xl py-3 hover:bg-gray-50">
              <strong className="block text-xl font-bold text-blue-600">
                2
              </strong>
              <span className="mt-1 block text-[11px] font-medium text-gray-500">
                지원한 팀
              </span>
            </div>
            <div className="my-3 w-px bg-gray-100" />
            <div className="flex-1 rounded-xl py-3 hover:bg-gray-50">
              <strong className="block text-xl font-bold text-gray-900">
                5
              </strong>
              <span className="mt-1 block text-[11px] font-medium text-gray-500">
                스크랩
              </span>
            </div>
            <div className="my-3 w-px bg-gray-100" />
            <div className="flex-1 rounded-xl py-3 hover:bg-gray-50">
              <strong className="block text-xl font-bold text-gray-900">
                1
              </strong>
              <span className="mt-1 block text-[11px] font-medium text-gray-500">
                내 팀
              </span>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="px-4 pt-4 pb-2 text-xs font-bold text-gray-400">
            나의 활동
          </h3>
          <MenuRow>내가 작성한 글</MenuRow>
          <MenuRow last>받은 제안 내역</MenuRow>
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="px-4 pt-4 pb-2 text-xs font-bold text-gray-400">
            설정 및 고객센터
          </h3>
          <MenuRow>알림 설정</MenuRow>
          <MenuRow>공지사항</MenuRow>
          <MenuRow>고객센터 / 문의하기</MenuRow>
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm font-medium text-gray-800">버전 정보</span>
            <span className="text-xs font-semibold text-gray-400">v1.0.0</span>
          </div>
        </section>

        <div className="flex justify-center gap-4 pt-2">
          <button
            type="button"
            className="text-xs font-medium text-gray-400 underline underline-offset-2 hover:text-gray-600"
          >
            로그아웃
          </button>
          <span className="text-gray-300">|</span>
          <button
            type="button"
            className="text-xs font-medium text-gray-400 underline underline-offset-2 hover:text-gray-600"
          >
            회원탈퇴
          </button>
        </div>
      </main>
    </div>
  );
};
