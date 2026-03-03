import { useEffect, useRef } from "react";
import { chapters } from "../data/story";

export default function ChapterMap({ currentChapterId, currentParaIdx, onSelect, onClose }) {
  const dialogRef = useRef(null);

  // Focus trap: keep focus inside modal
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const focusable = el.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const trap = (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chapter-map-title"
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 max-h-[80vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="chapter-map-title" className="text-xl font-bold text-gray-800">
            📖 목차 <span className="text-sm font-normal text-gray-400 ml-1">もくじ</span>
          </h2>
          <button
            onClick={onClose}
            aria-label="목차 닫기"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          {chapters.map((chapter) => {
            const isCurrentChapter = chapter.id === currentChapterId;
            return (
              <div key={chapter.id} className="rounded-2xl overflow-hidden border border-gray-100">
                {/* Chapter header */}
                <button
                  className="w-full flex items-center gap-3 p-3 text-left cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pink-400"
                  style={{ backgroundColor: isCurrentChapter ? chapter.color + "30" : "#f9f9f9" }}
                  onClick={() => onSelect(chapter.id, 0)}
                  aria-label={`${chapter.titleKorean}으로 이동`}
                >
                  <span className="text-2xl" aria-hidden="true">{chapter.coverEmoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 font-medium">
                      {chapter.number} · {chapter.numberReading}
                    </p>
                    <p className="text-sm font-bold text-gray-700 truncate">
                      {chapter.title}
                    </p>
                    <p className="text-xs text-gray-500">{chapter.titleKorean}</p>
                  </div>
                  {isCurrentChapter && (
                    <span className="text-xs bg-pink-400 text-white px-2 py-0.5 rounded-full" aria-label="현재 읽는 중">
                      현재
                    </span>
                  )}
                </button>

                {/* Paragraph list (only shown for current chapter) */}
                {isCurrentChapter && (
                  <div className="divide-y divide-gray-50" role="list">
                    {chapter.paragraphs.map((para, idx) => (
                      <button
                        key={para.id}
                        role="listitem"
                        onClick={() => onSelect(chapter.id, idx)}
                        aria-label={`${idx + 1}번째 장면: ${para.japanese.slice(0, 20)}`}
                        aria-current={idx === currentParaIdx ? "true" : undefined}
                        className={`w-full text-left px-4 py-2.5 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pink-400 ${
                          idx === currentParaIdx
                            ? "bg-pink-50 text-pink-600 font-semibold"
                            : "text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        {idx + 1}. {para.japanese.slice(0, 28)}…
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
