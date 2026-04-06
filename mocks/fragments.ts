import { Fragment } from "@/types/fragment";

export const mockFragments: Fragment[] = [
  {
    id: "1",
    title: "React useEffect 완벽 가이드",
    content: "useEffect는 컴포넌트가 렌더링될 때마다 특정 작업을 실행할 수 있도록 하는 Hook입니다. 의존성 배열을 어떻게 설정하느냐에 따라 무한 루프에 빠질 수 있습니다.",
    category: "React",
    tags: ["Hook", "Lifecycle"],
    createdAt: "2026-03-30T10:00:00Z"
  },
  {
    id: "2",
    title: "PostgreSQL JOIN 종류 요약",
    content: "INNER JOIN은 교집합, LEFT JOIN은 왼쪽 테이블 기준, RIGHT JOIN은 오른쪽 테이블 기준, FULL OUTER JOIN은 합집합을 나타냅니다.",
    category: "SQL",
    tags: ["Database", "Query"],
    createdAt: "2026-03-29T15:30:00Z"
  },
  {
    id: "3",
    title: "Tailwind CSS 중앙 정렬 꿀팁",
    content: "가로/세로 중앙 정렬을 할 때는 부모 요소에 'flex items-center justify-center' 클래스를 주면 웬만한 레이아웃은 다 예쁘게 가운데로 옵니다.",
    category: "Tailwind",
    tags: ["CSS", "Design"],
    createdAt: "2026-03-28T09:15:00Z"
  }
];