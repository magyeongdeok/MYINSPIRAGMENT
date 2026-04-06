// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/authStore";
import { useFragmentStore } from "../store/fragmentStore";

export default function Home() {
  const { isLoggedIn } = useAuthStore();
  const { fragments } = useFragmentStore();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);
  
  // 1. 로딩 상태를 관리하는 변수 추가 (기본값: 로딩 중)
  const [isLoading, setIsLoading] = useState(true);

  // 2. 화면이 켜지면 1초 동안 가짜 로딩을 한 뒤 isLoading을 false로 바꿈
  useEffect(() => {
    if (isLoggedIn) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000); // 1000밀리초 = 1초
      
      return () => clearTimeout(timer); // 클린업 함수
    }
  }, [isLoggedIn]);

  useEffect(() => {
    setVisibleCount(5);
  }, [searchQuery]);

  const handleNewFragmentClick = (e: React.MouseEvent) => {
    if (!isLoggedIn) {
      e.preventDefault();
      alert("로그인 하세요.");
      router.push("/login");
    }
  };

  const filteredFragments = fragments.filter((fragment) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.trim().toLowerCase();
    if (query.startsWith("#")) {
      const keyword = query.slice(1);
      if (!keyword) return true;
      return fragment.category.toLowerCase().includes(keyword) || 
             fragment.tags.some(tag => tag.toLowerCase().includes(keyword));
    } else {
      return fragment.title.toLowerCase().includes(query);
    }
  });

  const visibleFragments = filteredFragments.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Myinspiragment</h1>
        <Link 
          href="/fragments/new" 
          onClick={handleNewFragmentClick}
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
        >
          + 새 조각
        </Link>
      </div>

      {!isLoggedIn ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-200 mt-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            순간의 지식들을 영원히 내것으로
          </h2>
          <p className="text-gray-500 mb-8">
            흩어지는 코드와 아이디어를 나만의 저장소에 기록하세요.
          </p>
          <Link 
            href="/login"
            className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors"
          >
            로그인하러 가기
          </Link>
        </div>
      ) : (
        <>
          <div className="relative mb-8">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목 검색, 또는 #태그명 으로 검색하세요."
              className="w-full border-2 border-gray-300 rounded-full px-6 py-4 text-lg focus:outline-none focus:border-black transition-colors"
            />
          </div>
          
          {/* 3. 조건부 렌더링: 로딩 시 스켈레톤 UI */}
          {isLoading ? (
            <div className="space-y-4">
              {/* 배열을 이용해 가짜 스켈레톤 카드 4개를 반복해서 그립니다 */}
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="block border rounded-xl p-6 animate-pulse">
                  {/* 제목 뼈대 */}
                  <div className="h-7 bg-gray-200 rounded w-2/3 mb-4"></div>
                  {/* 본문 뼈대 (두 줄) */}
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/5 mb-6"></div>
                  {/* 태그 뼈대 */}
                  <div className="flex gap-2 text-xs">
                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                    <div className="h-6 bg-gray-200 rounded w-12"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : fragments.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              아직 작성된 조각이 없습니다. 첫 지식을 기록해 보세요!
            </div>
          ) : filteredFragments.length === 0 ? (
            <div className="text-center py-16 text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-lg font-semibold mb-2">"{searchQuery}"</p>
              검색 결과가 없습니다. 다른 키워드로 검색해 보세요.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleFragments.map((fragment) => (
                <Link href={`/fragments/${fragment.id}`} key={fragment.id} className="block border rounded-xl p-6 hover:border-blue-500 transition-all">
                  <h2 className="text-xl font-bold mb-2">{fragment.title}</h2>
                  <p className="text-gray-600 mb-4 line-clamp-2">{fragment.content}</p>
                  
                  <div className="flex gap-2 text-xs">
                    <span className="text-blue-700 font-bold bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md">
                      {fragment.category}
                    </span>
                    {fragment.tags.map((tag) => (
                      <span key={tag} className="text-gray-600 bg-gray-100 border border-gray-200 px-2.5 py-1 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}

              {visibleCount < filteredFragments.length && (
                <button 
                  onClick={handleLoadMore}
                  className="w-full mt-6 py-4 text-gray-400 bg-gray-50 hover:bg-gray-100 hover:text-gray-600 rounded-xl font-bold transition-all"
                >
                  더보기 ▼
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}