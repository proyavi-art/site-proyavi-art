import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Оцифровка фотоархивов — выездная оцифровка с сохранением оригиналов",
  description: "Выездная оцифровка семейных фотоархивов на профессиональном фотокопировальном оборудовании. Оригиналы остаются у вас. Воронеж и область. Минимальный заказ — 6 000 ₽.",
};

export default function OzifrovkaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Выездная оцифровка фотоархивов",
            provider: { "@type": "ProfessionalService", name: "ProЯвь" },
            description: "Оцифровка фотографий, фотоальбомов, слайдов, негативов и документов на профессиональном фотокопировальном оборудовании с выездом к заказчику. Оригиналы остаются у заказчика.",
            areaServed: { "@type": "City", name: "Воронеж" },
            inLanguage: "ru",
            offers: {
              "@type": "Offer",
              priceCurrency: "RUB",
              price: "6000",
              description: "Минимальная стоимость заказа — 6 000 ₽; оцифровка от 25 ₽/шт",
            },
          }),
        }}
      />
      {children}
    </>
  );
}
