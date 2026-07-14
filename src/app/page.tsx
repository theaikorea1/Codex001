import { getAllNews } from "@/lib/news";
import NewsCard from "@/components/NewsCard";

export const revalidate = 3600;

export default async function Home() {
  const categories = await getAllNews();
  const updatedAt = new Date().toLocaleString("ko-KR", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <div className="flex-1 flex flex-col">
      <header className="border-b border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500">
            Global Cosmetics Watch
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold">
            해외 화장품 시장 뉴스
          </h1>
          <p className="mt-2 text-sm text-black/60 dark:text-white/50">
            북미·유럽·일본·중국·동남아 등 해외 화장품·뷰티 시장의 최신 소식을
            매일 모아봅니다.
          </p>
          <p className="mt-3 text-xs text-black/40 dark:text-white/30">
            마지막 업데이트: {updatedAt} (매시간 자동 갱신)
          </p>
        </div>
        <nav className="mx-auto max-w-6xl px-6 pb-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-medium text-black/70 dark:text-white/70 hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-400"
            >
              {category.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl w-full flex-1 px-6 py-10 space-y-14">
        {categories.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-24">
            <div className="mb-4">
              <h2 className="text-lg font-bold">{category.label}</h2>
              <p className="text-sm text-black/50 dark:text-white/40">
                {category.description}
              </p>
            </div>
            {category.items.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item, index) => (
                  <NewsCard key={`${category.id}-${index}`} item={item} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-black/40 dark:text-white/30">
                현재 불러올 수 있는 뉴스가 없습니다. 잠시 후 다시 시도해
                주세요.
              </p>
            )}
          </section>
        ))}
      </main>

      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-black/40 dark:text-white/30">
          뉴스 출처: Google 뉴스 검색 결과. 각 기사의 저작권은 원 언론사에
          있습니다.
        </div>
      </footer>
    </div>
  );
}
