import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../components/Layout";
import StoryParagraph from "../components/StoryParagraph";
import ChapterMap from "../components/ChapterMap";
import { chapters, getAllPages, getTotalPages } from "../data/story";

export default function Read() {
  const router = useRouter();

  const [chapterId, setChapterId] = useState(1);
  const [paraIdx, setParaIdx] = useState(0);
  const [showReading, setShowReading] = useState(true);
  const [showKorean, setShowKorean] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showChapterMap, setShowChapterMap] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Parse URL params on load — with bounds validation
  useEffect(() => {
    if (!router.isReady) return;
    const rawCh = parseInt(router.query.chapter, 10);
    const rawPa = parseInt(router.query.para, 10);
    const ch = Number.isFinite(rawCh) ? Math.max(1, Math.min(rawCh, chapters.length)) : 1;
    const targetChapter = chapters.find((c) => c.id === ch) || chapters[0];
    const pa = Number.isFinite(rawPa)
      ? Math.max(0, Math.min(rawPa, targetChapter.paragraphs.length - 1))
      : 0;
    setChapterId(targetChapter.id);
    setParaIdx(pa);
  }, [router.isReady, router.query]);

  // Current chapter and paragraph
  const chapter = chapters.find((c) => c.id === chapterId) || chapters[0];
  const paragraph = chapter.paragraphs[paraIdx] || chapter.paragraphs[0];

  // All pages flat list for global progress
  const allPages = getAllPages();
  const totalPages = getTotalPages();
  const globalIdx = allPages.findIndex(
    (p) => p.chapterId === chapterId && p.paragraphIndex === paraIdx
  );
  // Guard against -1 (invalid state)
  const safeGlobalIdx = globalIdx >= 0 ? globalIdx : 0;
  const progress = Math.round(((safeGlobalIdx + 1) / totalPages) * 100);

  const navigate = useCallback(
    (newChapterId, newParaIdx) => {
      setChapterId(newChapterId);
      setParaIdx(newParaIdx);
      setAnimKey((k) => k + 1);
      router.push(`/read?chapter=${newChapterId}&para=${newParaIdx}`, undefined, {
        shallow: true,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router]
  );

  const goNext = useCallback(() => {
    if (paraIdx < chapter.paragraphs.length - 1) {
      navigate(chapterId, paraIdx + 1);
    } else {
      const nextChapter = chapters.find((c) => c.id === chapterId + 1);
      if (nextChapter) {
        navigate(nextChapter.id, 0);
      }
    }
  }, [chapterId, paraIdx, chapter.paragraphs.length, navigate]);

  const goPrev = useCallback(() => {
    if (paraIdx > 0) {
      navigate(chapterId, paraIdx - 1);
    } else {
      const prevChapter = chapters.find((c) => c.id === chapterId - 1);
      if (prevChapter) {
        navigate(prevChapter.id, prevChapter.paragraphs.length - 1);
      }
    }
  }, [chapterId, paraIdx, navigate]);

  // Keyboard navigation — skip when focused on interactive elements
  useEffect(() => {
    const handler = (e) => {
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Escape") {
        setShowChapterMap(false);
        setShowMenu(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  const isFirst = safeGlobalIdx === 0;
  const isLast = safeGlobalIdx === totalPages - 1;

  return (
    <Layout title={`${chapter.title} — 桜色の恋物語`}>
      {/* Chapter map modal */}
      {showChapterMap && (
        <ChapterMap
          currentChapterId={chapterId}
          currentParaIdx={paraIdx}
          onSelect={(chId, paIdx) => {
            navigate(chId, paIdx);
            setShowChapterMap(false);
          }}
          onClose={() => setShowChapterMap(false)}
        />
      )}

      <div className="min-h-screen flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
            {/* Home */}
            <Link
              href="/"
              aria-label="홈으로 돌아가기"
              className="text-pink-400 hover:text-pink-600 transition-colors text-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded"
            >
              🌸
            </Link>

            {/* Chapter info — opens chapter map */}
            <button
              onClick={() => setShowChapterMap(true)}
              aria-label="목차 열기"
              className="flex-1 text-left min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded"
            >
              <p className="text-[10px] text-gray-500 font-medium leading-none">
                {chapter.number} · {chapter.numberReading}
              </p>
              <p className="text-sm font-bold text-gray-700 jp-text truncate">
                {chapter.title}
              </p>
            </button>

            {/* Page indicator */}
            <span className="text-xs text-gray-500 whitespace-nowrap" aria-live="polite" aria-label={`전체 ${totalPages}장 중 ${safeGlobalIdx + 1}장`}>
              {safeGlobalIdx + 1} / {totalPages}
            </span>

            {/* Settings toggle */}
            <button
              onClick={() => setShowMenu((v) => !v)}
              aria-label="보기 설정 열기"
              aria-expanded={showMenu}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-50 hover:bg-pink-100 text-pink-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              ⚙
            </button>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-pink-50" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div
              className="h-full bg-gradient-to-r from-pink-300 to-rose-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Settings panel */}
          {showMenu && (
            <div className="border-t border-pink-50 bg-white/95 px-4 py-3 flex flex-wrap gap-3">
              <button
                onClick={() => setShowReading((v) => !v)}
                aria-pressed={showReading}
                aria-label={`발음 읽기 ${showReading ? "숨기기" : "보이기"}`}
                className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  showReading
                    ? "bg-amber-100 border-amber-300 text-amber-700"
                    : "bg-gray-50 border-gray-200 text-gray-500"
                }`}
              >
                <span>{showReading ? "👁" : "🙈"}</span>
                발음 읽기
              </button>
              <button
                onClick={() => setShowKorean((v) => !v)}
                aria-pressed={showKorean}
                aria-label={`한국어 해석 ${showKorean ? "숨기기" : "보이기"}`}
                className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                  showKorean
                    ? "bg-pink-100 border-pink-300 text-pink-700"
                    : "bg-gray-50 border-gray-200 text-gray-500"
                }`}
              >
                <span>{showKorean ? "👁" : "🙈"}</span>
                한국어 해석
              </button>
              <button
                onClick={() => setShowChapterMap(true)}
                aria-label="목차 열기"
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                📖 목차 보기
              </button>
            </div>
          )}
        </header>

        {/* Main content — pb-24 ensures last line isn't hidden under sticky nav on mobile */}
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8 pb-24">
          {/* Chapter badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl" aria-hidden="true">{chapter.coverEmoji}</span>
            <div>
              <p className="text-xs text-gray-500 font-medium">
                {chapter.number} · {chapter.numberReading}
              </p>
              <h2 className="font-bold text-gray-800 jp-text">{chapter.title}</h2>
              <p className="text-xs text-gray-500">{chapter.titleKorean}</p>
            </div>
            <div className="ml-auto text-xs text-gray-500">
              {paraIdx + 1} / {chapter.paragraphs.length}
            </div>
          </div>

          {/* Paragraph content */}
          <div key={animKey}>
            <StoryParagraph
              paragraph={paragraph}
              showReading={showReading}
              showKorean={showKorean}
            />
          </div>

          {/* Keyboard hint */}
          <p className="text-center text-xs text-gray-400 mt-6" aria-hidden="true">
            키보드 ← → 또는 아래 버튼으로 페이지 이동
          </p>
        </main>

        {/* Bottom navigation */}
        <nav
          className="sticky bottom-0 z-30 bg-white/90 backdrop-blur-md border-t border-pink-100 shadow-lg"
          aria-label="페이지 이동"
        >
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
            {/* Prev */}
            <button
              onClick={goPrev}
              disabled={isFirst}
              aria-label="이전 장면으로"
              className={`flex items-center gap-2 px-4 min-h-[44px] rounded-xl font-medium text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                isFirst
                  ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                  : "bg-pink-50 text-pink-600 hover:bg-pink-100 active:scale-95"
              }`}
            >
              ← 이전
            </button>

            {/* Progress dots — scrollable on mobile */}
            <div className="flex-1 flex items-center justify-center gap-1 overflow-x-auto py-1 no-scrollbar">
              {chapter.paragraphs.map((_, i) => (
                <button
                  key={i}
                  onClick={() => navigate(chapterId, i)}
                  aria-label={`${i + 1}번째 장면으로 이동`}
                  aria-current={i === paraIdx ? "true" : undefined}
                  className={`transition-all rounded-full flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                    i === paraIdx
                      ? "w-4 h-3 bg-pink-400"
                      : "w-2.5 h-2.5 bg-pink-200 hover:bg-pink-300"
                  }`}
                />
              ))}
            </div>

            {/* Next / Finish */}
            {isLast ? (
              <Link
                href="/"
                aria-label="완독! 홈으로 돌아가기"
                className="flex items-center gap-2 px-4 min-h-[44px] rounded-xl font-medium text-sm bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:shadow-md active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                완독 🌸
              </Link>
            ) : (
              <button
                onClick={goNext}
                aria-label="다음 장면으로"
                className="flex items-center gap-2 px-4 min-h-[44px] rounded-xl font-medium text-sm bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:shadow-md active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                다음 →
              </button>
            )}
          </div>
        </nav>
      </div>
    </Layout>
  );
}
