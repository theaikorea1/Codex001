import type { NewsItem } from "@/lib/news";

function formatRelativeTime(dateString: string | null): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) return "방금 전";
  if (diffHours < 24) return `${diffHours}시간 전`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}일 전`;
  return date.toLocaleDateString("ko-KR", { month: "short", day: "numeric" });
}

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-xl border border-black/10 dark:border-white/10 p-4 transition-colors hover:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20"
    >
      <h3 className="text-sm font-medium leading-snug text-black/90 dark:text-white/90 group-hover:text-rose-600 dark:group-hover:text-rose-400">
        {item.title}
      </h3>
      <div className="flex items-center gap-2 text-xs text-black/50 dark:text-white/40">
        <span className="font-medium">{item.source}</span>
        {item.publishedAt && (
          <>
            <span>·</span>
            <span>{formatRelativeTime(item.publishedAt)}</span>
          </>
        )}
      </div>
    </a>
  );
}
