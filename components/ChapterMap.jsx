import { chapters } from "../data/story";

export default function ChapterMap({ currentChapterId, currentParaIdx, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-800">
            📖 목차 <span className="text-sm font-normal text-gray-400 ml-1">もくじ</span>
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors"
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
                <div
                  className="flex items-center gap-3 p-3 cursor-pointer transition-all"
                  style={{ backgroundColor: isCurrentChapter ? chapter.color + "30" : "#f9f9f9" }}
                  onClick={() => onSelect(chapter.id, 0)}
                >
                  <span className="text-2xl">{chapter.coverEmoji}</span>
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
                    <span className="text-xs bg-pink-400 text-white px-2 py-0.5 rounded-full">
                      현재
                    </span>
                  )}
                </div>

                {/* Paragraph list (only shown for current chapter) */}
                {isCurrentChapter && (
                  <div className="divide-y divide-gray-50">
                    {chapter.paragraphs.map((para, idx) => (
                      <button
                        key={para.id}
                        onClick={() => onSelect(chapter.id, idx)}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors ${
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
