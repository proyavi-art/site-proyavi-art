import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Спасибо — заявка на оцифровку принята",
  description: "Ваша заявка на оцифровку фотоархива принята. Мы свяжемся с вами в ближайшее время.",
};

export default function SpasiboOzifrovkaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
