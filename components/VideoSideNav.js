"use client";

import { useEffect, useState } from "react";

// 영상 페이지 오른쪽에 따라다니는 바로가기: 누르면 그 묶음으로 이동하고, 지금 보고 있는 묶음을 진하게 표시한다
export default function VideoSideNav({ groups }) {
  const [active, setActive] = useState(groups[0]?.slug);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    groups.forEach((g) => {
      const el = document.getElementById(g.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [groups]);

  return (
    <nav
      aria-label="영상 묶음 바로가기"
      className="fixed right-1.5 top-1/2 z-40 -translate-y-1/2 sm:right-4"
    >
      <ul className="flex flex-col gap-1 rounded-2xl bg-white/80 p-1 shadow-md ring-1 ring-slate-200 backdrop-blur sm:gap-1.5 sm:p-1.5">
        {groups.map((g) => (
          <li key={g.slug}>
            <a
              href={`#${g.slug}`}
              aria-current={active === g.slug ? "true" : undefined}
              className={`block rounded-xl px-2 py-1.5 text-center text-[0.62rem] font-bold leading-tight transition sm:px-3 sm:text-xs ${
                active === g.slug
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {g.key}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
