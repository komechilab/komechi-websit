import SideNav from "@/components/SideNav";

// 영상 페이지: 도료(용도)별로 유튜브 영상 카드를 묶어 보여 준다. 내용은 content/data.json의 videos에서 관리한다.
export default function VideoGallery({ data, channelHref }) {
  const groups = data.groups.map((g, i) => ({ ...g, slug: `v${i}` }));
  return (
    <>
      <SideNav label="영상 묶음 바로가기" items={groups.map(({ slug, key }) => ({ id: slug, label: key }))} />
      {groups.map((group) => (
        <section key={group.name} id={group.slug} className="scroll-mt-20 bg-white py-12 sm:py-16 sm:pr-24 even:bg-slate-50 lg:pr-6">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="mb-6 flex flex-col gap-1 sm:mb-8">
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{group.name}</h2>
              <p className="text-sm text-slate-500 sm:text-base">{group.summary}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-blue-300"
                >
                  <span className="relative block aspect-video overflow-hidden bg-slate-200">
                    <img
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt={v.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/90 text-white shadow-lg transition group-hover:scale-110" aria-hidden="true">▶</span>
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-4">
                    <span className="text-[0.95rem] font-bold leading-snug text-slate-900 group-hover:text-blue-700">{v.title}</span>
                    <span className="text-sm leading-relaxed text-slate-600">{v.description}</span>
                    <span className="mt-auto flex flex-wrap gap-1.5 pt-1">
                      {v.paints.map((p) => (
                        <span key={p} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{p}</span>
                      ))}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="bg-white pb-16 pt-4 text-center">
        <a
          href={channelHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-red-700"
        >
          ▶ 유튜브 채널에서 전체 영상 보기
        </a>
      </section>
    </>
  );
}
