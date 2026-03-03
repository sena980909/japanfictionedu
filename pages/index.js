import Link from "next/link";
import Layout from "../components/Layout";
import { storyMeta, chapters, getTotalPages } from "../data/story";

export default function Home() {
  const totalPages = getTotalPages();

  return (
    <Layout title="桜色の恋物語 — 벚꽃빛 사랑 이야기">
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
        {/* Hero card */}
        <div className="max-w-lg w-full text-center space-y-8">
          {/* Title block */}
          <div className="space-y-3">
            <div className="text-6xl mb-4 select-none">🌸</div>
            <h1 className="jp-text text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              {storyMeta.title}
            </h1>
            <p className="text-sm text-pink-400 font-medium tracking-widest">
              {storyMeta.titleReading}
            </p>
            <p className="text-2xl font-bold text-gray-600">
              {storyMeta.titleKorean}
            </p>
          </div>

          {/* Description */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-pink-100">
            <p className="text-sm text-gray-600 leading-relaxed">
              {storyMeta.description}
            </p>
            <div className="flex justify-center gap-4 mt-3 text-xs text-gray-400">
              <span>📚 {chapters.length}개 챕터</span>
              <span>·</span>
              <span>📄 총 {totalPages}개 장면</span>
              <span>·</span>
              <span>🎓 일본어 학습용</span>
            </div>
          </div>

          {/* Chapter list */}
          <div className="space-y-2">
            {chapters.map((chapter) => (
              <Link
                key={chapter.id}
                href={`/read?chapter=${chapter.id}&para=0`}
                className="flex items-center gap-4 bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">
                  {chapter.coverEmoji}
                </span>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-xs text-gray-400 font-medium">
                    {chapter.number} · {chapter.numberReading}
                  </p>
                  <p className="font-bold text-gray-700 truncate jp-text">
                    {chapter.title}
                  </p>
                  <p className="text-xs text-gray-500">{chapter.titleKorean}</p>
                </div>
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: chapter.color }}
                />
              </Link>
            ))}
          </div>

          {/* Start button */}
          <Link
            href="/read?chapter=1&para=0"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-lg"
          >
            🌸 처음부터 읽기
          </Link>

          <p className="text-xs text-gray-400">
            일본어 원문 · 한국어 발음 · 한국어 해석 포함
          </p>
        </div>
      </div>
    </Layout>
  );
}
