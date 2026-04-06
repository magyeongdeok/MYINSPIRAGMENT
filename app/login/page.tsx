// app/login/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "../../store/authStore";
import toast from "react-hot-toast"; // 💡 라이브러리 필수 임포트

export default function LoginPage() {
  const { login } = useAuthStore();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(); // 전역 상태를 로그인(true)으로 변경

    // 💡 toast.custom() 안에 원하시는 HTML 디자인을 통째로 넣습니다!
    toast.custom((t) => (
      <div 
        className={`${
          t.visible ? 'animate-enter' : 'animate-leave'
        } flex items-center w-full max-w-sm p-4 bg-white rounded-lg shadow-lg border border-gray-200 pointer-events-auto`} 
        role="alert"
      >
        {/* 좌측 종이비행기 SVG 아이콘 */}
        <svg className="w-5 h-5 text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m12 18-7 3 7-18 7 18-7-3Zm0 0v-5"/>
        </svg>
        
        {/* 알림 메시지 */}
        <div className="ms-2.5 text-sm font-semibold border-s border-gray-200 ps-3.5 text-gray-800">
          성공적으로 로그인되었습니다!
        </div>
        
        {/* 우측 닫기 버튼 (클릭 시 toast.dismiss로 알림 끄기) */}
        <button 
          onClick={() => toast.dismiss(t.id)}
          type="button" 
          className="ms-auto flex items-center justify-center text-gray-400 hover:text-gray-900 bg-transparent hover:bg-gray-100 rounded-lg p-1.5 focus:ring-2 focus:ring-gray-300 transition-colors" 
          aria-label="Close"
        >
          <span className="sr-only">Close</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6"/>
          </svg>
        </button>
      </div>
    ));

    router.push("/"); // 메인 페이지로 이동
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 border rounded-2xl shadow-sm text-center">
      <h1 className="text-2xl font-bold mb-6">로그인</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" placeholder="이메일" className="w-full border p-3 rounded-lg focus:border-blue-500 focus:outline-none" required />
        <input type="password" placeholder="비밀번호" className="w-full border p-3 rounded-lg focus:border-blue-500 focus:outline-none" required />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
          로그인
        </button>
      </form>
    </div>
  );
}