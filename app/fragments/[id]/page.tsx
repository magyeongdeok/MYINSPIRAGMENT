// app/fragments/[id]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuthStore } from "../../../store/authStore";
import { useFragmentStore } from "../../../store/fragmentStore";

export default function FragmentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string; // 주소창에 있는 조각의 ID 가져오기

  const { isLoggedIn } = useAuthStore();
  const { fragments, updateFragment, deleteFragment } = useFragmentStore();

  // 기존 내용을 담아둘 상태들
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  // 삭제 경고창 여부 결정
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/login");
      return;
    }

    // 내 전체 조각 중에서 현재 주소창의 ID와 똑같은 조각 찾기
    const currentFragment = fragments.find(f => f.id === id);
    
    if (currentFragment) {
      // 조각을 찾았다면 기존 내용으로 입력칸을 꽉 채워둠
      setTitle(currentFragment.title);
      setCategory(currentFragment.category);
      setTags(currentFragment.tags.join(", ")); // 배열을 다시 문자열로 ("Hook, Error")
      setContent(currentFragment.content);
    } else {
      // 삭제됐거나 없는 조각이면 튕겨냄
      alert("존재하지 않거나 삭제된 조각입니다.");
      router.push("/");
    }
  }, [id, fragments, isLoggedIn, router]);

  const isFormValid = title.trim() !== "" && category.trim() !== "" && tags.trim() !== "" && content.trim() !== "";

  // 1. 조각 수정 버튼을 눌렀을 때
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    updateFragment(id, {
      title,
      category,
      tags: tags.split(',').map(tag => tag.trim()),
      content
    });

    alert("조각이 성공적으로 수정되었습니다!");
    router.push("/");
  };

  // 2. 최종 삭제 확인 버튼을 눌렀을 때
  const handleConfirmDelete = () => {
    deleteFragment(id);
    alert("조각이 삭제되었습니다.");
    router.push("/");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">조각 상세 및 수정</h1>
      
      <form onSubmit={handleUpdate} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">제목</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">언어/카테고리</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">태그</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">본문 내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 resize-none"
          ></textarea>
        </div>

        {/* 하단 버튼 영역 (좌측: 삭제 / 우측: 수정) */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-100 mt-4">
          
          {/* 좌하단 삭제 영역 */}
          <div className="relative">
            {!showDeleteConfirm ? (
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)} // 1차 삭제 버튼
                className="text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg font-bold text-sm transition-colors"
              >
                삭제하기
              </button>
            ) : (
              // 2차 확인 팝업
              <div className="flex items-center gap-3 bg-red-50 px-4 py-2 rounded-lg border border-red-200">
                <span className="text-red-700 text-sm font-semibold">정말 삭제하시겠습니까?</span>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="bg-red-600 text-white text-sm px-3 py-1 rounded font-bold hover:bg-red-700"
                >
                  확인
                </button>
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)} // 취소하면 다시 원래 삭제 버튼으로
                  className="text-gray-500 hover:text-gray-700 text-sm font-bold"
                >
                  취소
                </button>
              </div>
            )}
          </div>

          {/* 우하단 수정 버튼 */}
          <button
            type="submit"
            disabled={!isFormValid}
            className={`px-8 py-3 rounded-lg font-bold text-white transition-all duration-300 ${
              isFormValid 
                ? "bg-emerald-500 hover:bg-emerald-600 shadow-md cursor-pointer transform hover:-translate-y-0.5" 
                : "bg-gray-400 cursor-not-allowed opacity-70"
            }`}
          >
            조각 수정
          </button>
          
        </div>
      </form>
    </div>
  );
}