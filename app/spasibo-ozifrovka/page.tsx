"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ThanksInner() {
  const params = useSearchParams();
  const n = parseInt(params.get("n") || "0", 10);
  const s = parseInt(params.get("s") || "0", 10);
  const sum = s > 0 && s < 6000 ? 6000 : s;
  const plural = (x: number) => {
    const m10 = x % 10, m100 = x % 100;
    if (m10 === 1 && m100 !== 11) return "фотографию";
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "фотографии";
    return "фотографий";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Спасибо!</h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Мы приняли от вас заявку на оцифровку фотоархива.
        </p>
        {n > 0 && (
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Заявлено к оцифровке: <span className="font-semibold">{n} {plural(n)}</span>.
          </p>
        )}
        {sum > 0 && (
          <p className="text-gray-500 mb-4">
            Предварительная сумма заказа: <span className="font-semibold text-gray-900">≈ {sum.toLocaleString("ru-RU")} ₽</span>
          </p>
        )}
        <p className="text-gray-500 mb-10">
          Мы свяжемся с вами в ближайшее время, чтобы согласовать время выезда.
        </p>
        <Link
          href="/"
          className="inline-block px-10 py-4 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}

export default function SpasiboOzifrovkaPage() {
  return (
    <Suspense fallback={null}>
      <ThanksInner />
    </Suspense>
  );
}
