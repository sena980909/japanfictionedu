import Head from "next/head";
import { useEffect, useState } from "react";

const PETALS = Array.from({ length: 12 }, (_, i) => i);

export default function Layout({ children, title = "桜色の恋物語" }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const generated = PETALS.map((i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 8 + Math.random() * 10,
    }));
    setPetals(generated);
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="교육용 일본어 웹소설 — 벚꽃빛 사랑 이야기" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌸</text></svg>" />
      </Head>

      {/* Falling petals */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute text-pink-300 opacity-60 select-none"
            style={{
              left: `${p.left}%`,
              top: "-20px",
              fontSize: `${p.size}px`,
              animation: `petalFall ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      <div className="relative z-10 min-h-screen">
        {children}
      </div>
    </>
  );
}
