export default function StoryParagraph({ paragraph, showReading, showKorean }) {
  return (
    <div className="space-y-5 page-content">
      {/* Japanese text */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-pink-100">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold tracking-widest text-pink-400 uppercase">
            日本語
          </span>
          <div className="flex-1 h-px bg-pink-100" />
        </div>
        <p className="jp-text text-lg md:text-xl leading-loose text-gray-800 font-medium">
          {paragraph.japanese}
        </p>
      </div>

      {/* Reading (pronunciation) */}
      {showReading && (
        <div className="bg-amber-50/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-amber-100 animate-slide-up">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold tracking-widest text-amber-500 uppercase">
              발음 읽기
            </span>
            <div className="flex-1 h-px bg-amber-100" />
          </div>
          <p className="text-sm md:text-base text-amber-800 leading-relaxed italic">
            {paragraph.reading}
          </p>
        </div>
      )}

      {/* Korean translation */}
      {showKorean && (
        <div className="bg-pink-50/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-pink-100 animate-slide-up">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold tracking-widest text-pink-500 uppercase">
              한국어 해석
            </span>
            <div className="flex-1 h-px bg-pink-100" />
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            {paragraph.korean}
          </p>
        </div>
      )}
    </div>
  );
}
