// app/fragments/new/page.tsx
"use client";


import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../../store/authStore";
import { useFragmentStore } from "../../../store/fragmentStore";


export default function NewFragmentPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  const { addFragment } = useFragmentStore();

  // 상태 저장 변수
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  //Route Guard
  useEffect(() => {
    if (!isLoggedIn) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  // 💡 핵심 로직: 4개 칸 전부 빈칸이 아니면 true
  const isFormValid = title.trim() !== "" && category.trim() !== "" && tags.trim() !== "" && content.trim() !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // 새로고침 방지
    if (!isFormValid) return; // 혹시나 뚫고 들어오면 막기

// 1. 입력된 값들을 하나의 Fragment 객체(데이터 블록)로 조립
    const newFragment = {
      id: crypto.randomUUID(), // 브라우저 내장 함수로 안 겹치는 고유 ID 생성
      title: title,
      category: category,
      tags: tags.split(',').map(tag => tag.trim()), // "Hook, Error" -> ["Hook", "Error"] 형태의 배열로 쪼개기
      content: content,
      createdAt: new Date().toISOString(), // 현재 시간을 텍스트로 저장
    };

    // 2. 조립한 데이터를 Zustand에 insert
    addFragment(newFragment);
    alert("새 지식 조각이 성공적으로 저장되었습니다!");
    router.push("/");
  };

  // 로그인되지 않은 상태면 화면을 아예 그리지 않음 (깜빡임 방지)
  if (!isLoggedIn) return null;

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">새 지식 조각 작성</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 제목 입력칸 */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">제목</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: React useEffect 완벽 가이드"
            className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* 카테고리 & 태그 입력칸 (가로로 절반씩 배치) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">언어/카테고리</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="예: React, SQL..."
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">태그</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="쉼표로 구분 (예: Hook, Error)"
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* 본문 입력칸 */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">본문 내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="학습한 코드나 지식을 자유롭게 기록하세요."
            rows={10}
            className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          ></textarea>
        </div>

        {/*우측 하단 저장 버튼 */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={!isFormValid} // isFormValid가 false면 버튼 잠금
            className={`px-8 py-3 rounded-lg font-bold text-white transition-all duration-300 ${
              isFormValid 
                ? "bg-emerald-500 hover:bg-emerald-600 shadow-md cursor-pointer transform hover:-translate-y-0.5" // 다 채워졌을 때 (에메랄드)
                : "bg-gray-400 cursor-not-allowed opacity-70" // 덜 채워졌을 때 (짙은 회색)
            }`}
          >
            조각 저장하기
          </button>
        </div>
      </form>
    </div>
  );
}