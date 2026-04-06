// components/Navbar.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  const { isLoggedIn, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout(); // 전역 상태를 비로그인(false)으로 변경
    alert("로그아웃 되었습니다. 다시 로그인해주세요.");
    router.push("/"); // 메인(비로그인 랜딩 페이지)으로 튕겨내기
  };

  return (
    <nav className="border-b px-6 py-4 flex justify-between items-center bg-white sticky top-0 z-10">
      <Link href="/" className="text-2xl font-extrabold text-blue-600">
        Myinspiragment
      </Link>
      
      <div className="flex items-center gap-4">
        {/* 로그인 상태에 따른 조건부 렌더링 */}
        {isLoggedIn ? (
          <button 
            onClick={handleLogout} 
            className="text-gray-500 hover:text-black font-medium text-sm transition-colors"
          >
            로그아웃
          </button>
        ) : (
          <Link 
            href="/login" 
            className="text-gray-500 hover:text-black font-medium text-sm transition-colors"
          >
            로그인
          </Link>
        )}
      </div>
    </nav>
  );
}