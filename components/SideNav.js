"use client";

import { useEffect, useState } from "react";

// 페이지 오른쪽에 따라다니는 바로가기. items=[{id,label}]
// PC: 목록이 늘 보인다. 모바일: 지금 보고 있는 항목 하나만 작게 보이고, 누르면 목록이 펼쳐진다(글을 가리지 않게).
export default function SideNav({ items, label = "페이지 바로가기" }) {
  const [active, setActive] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((g) => {
      const el = document.getElementById(g.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  const current = items.find((g) => g.id === active) ?? items[0];

  return (
    <nav aria-label={label} className="fixed right-1.5 top-1/2 z-40 -translate-y-1/2 sm:right-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`${open ? "hidden" : "flex"} items-center gap-1 rounded-full bg-blue-600/90 px-2.5 py-1.5 text-[0.65rem] font-bold text-white shadow-md backdrop-blur sm:hidden`}
      >
        {current?.label} <span aria-hidden="true">☰</span>
      </button>
      <ul
        className={`${open ? "flex" : "hidden"} flex-col gap-1 rounded-2xl bg-white/90 p-1 shadow-md ring-1 ring-slate-200 backdrop-blur sm:flex sm:gap-1.5 sm:p-1.5`}
      >
        {items.map((g) => (
          <li key={g.id}>
            <a
              href={`#${g.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === g.id ? "true" : undefined}
              className={`block rounded-xl px-2.5 py-1.5 text-center text-[0.7rem] font-bold leading-tight transition sm:px-3 sm:text-xs ${
                active === g.id ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {g.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
