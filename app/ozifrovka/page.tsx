"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const prices = {
  photoGood: 30,
  photoWorn: 100,
  albumGood: 60,
  albumWorn: 120,
  dager: 500,
  slideGood: 25,
  slideWorn: 60,
  docGood: 30,
  docWorn: 100,
};

const MIN_ORDER = 6000;

const steps = [
  {
    n: "1",
    title: "Размещение заявки на сайте или в телеграмм",
    text: "Вы пишете или звоните. Вы сообщаете объем архива, тип носителей и их состояние. Мы сообщаем предварительную стоимость работ. Выбираем удобное время. Воронеж и пригород — выезд бесплатный. Остальные города по договоренности или по мере поступления заявок.",
  },
  {
    n: "2",
    title: "Выезд и разбор",
    text: "Наш специалист приезжает к вам домой (или в офис) с переносным копистендом. Установка оборудования занимает 10–15 минут. Для работы оборудования с вашей стороны необходимо предоставить стол с рабочим пространством минимум 500×500 мм и возможностью подключения к розетке для ноутбука и освещения. Вы можете присутствовать при всей съёмке — наблюдать за процессом и сохранностью носителей.",
  },
  {
    n: "3",
    title: "Съёмка и контроль",
    text: "С каждым из типов носителей мы работаем по заранее отработанным алгоритмам. Скорость процесса зависит от состояния носителей. В среднем обработка 100–200 фото проходит за 1–2 часа с полным контролем качества. Вы можете присутствовать при всей съёмке — наблюдать за процессом и сохранностью носителей.",
  },
  {
    n: "4",
    title: "Передача файлов и оригиналов",
    text: "Оригиналы сразу возвращаются на место — в альбомы и коробки. Файлы сохраняются на ваш носитель (флешка, внешний диск) или загружаются в облако (при наличии высокоскоростного интернета). Если требуется реставрация и реконструкция, то данная работа выполняется в офисе на более высокопроизводительном оборудовании специально подготовленными специалистами.",
  },
];

const benefits = [
  {
    title: "Остановить влияние времени.",
    text: "Цифровая копия позволяет зафиксировать состояние фотоизображения и сохранить его от дальнейшего физического старения оригинала. Цифровой файл не выцветает и не разрушается от времени и многократного просмотра. Его можно копировать и создавать резервные экземпляры.",
  },
  {
    title: "Точнее систематизировать, каталогизировать.",
    text: "Цифровые файлы фотографий легко упорядочить с помощью программных средств: распределить по папкам, присвоить понятные названия, сгруппировать по событиям, людям или периодам жизни. Можно сохранять последовательность альбома и в дальнейшем быстро находить нужные снимки.",
  },
  {
    title: "Увидеть больше.",
    text: "Высокое разрешение (24 Мп) и возможности цифровой обработки позволяют работать с деталями изображения, которые трудно различимы на оригинале отчётливей реставрации. При необходимости можно проработать детали в тенях, восстановить тональный баланс. Иногда в цифровой копии обнаруживаются подробности, прежде остававшиеся незамеченными.",
  },
  {
    title: "Реставрировать и вернуть мгновение в цвете.",
    text: "Цифровая копия открывает возможность для дальнейшей работы с изображением: восстановления его целостности, удаления пыли, царапин и других повреждений, устранения несовершенств фототехнологии и ошибок, возникших при фотографировании или проявке.",
  },
];

const categories = [
  {
    key: "photo",
    img: "/images/ozifrovka/price-1.jpg",
    title: "Отдельные фотографии в различном состоянии",
    goodLabel: "в хорошем - 30 руб/шт.",
    wornLabel: "в ветхом - от 100 руб/шт.",
  },
  {
    key: "album",
    img: "/images/ozifrovka/price-2.jpg",
    title: "Фотоальбомы без изъятия фотографий",
    goodLabel: "в хорошем от 60 руб/шт.",
    wornLabel: "в ветхом от 120 руб/шт.",
  },
  {
    key: "dager",
    img: "/images/ozifrovka/price-3.jpg",
    title: "Дагеротипы, амбротипы, тинтипии, ферротипии.",
    goodLabel: "",
    wornLabel: "в зависимости от сохранности - от 500 руб/шт.",
  },
  {
    key: "slide",
    img: "/images/ozifrovka/price-4.jpg",
    title: "Слайды и негативы",
    goodLabel: "в хорошем - 25 руб/шт.",
    wornLabel: "в ветхом - от 60 руб/шт.",
  },
  {
    key: "doc",
    img: "/images/ozifrovka/price-5.jpg",
    title: "Документы и письма",
    goodLabel: "в хорошем состоянии 30 руб/шт.",
    wornLabel: "в ветхом состоянии от 100 руб/шт.",
  },
];

const included = [
  "Оцифровка оригиналов на профессиональном фотокопировальном оборудовании.",
  "Сохранение последовательности фотографий в альбомах.",
  "Сортировка снимков по папкам и категориям по желанию заказчика.",
  "Организация цифрового архива.",
  "Передача готовых цифровых файлов заказчику на носитель заказчика.",
];

type Qty = {
  photoGood: number; photoWorn: number;
  albumGood: number; albumWorn: number;
  dager: number;
  slideGood: number; slideWorn: number;
  docGood: number; docWorn: number;
};

export default function OzifrovkaPage() {
  const router = useRouter();

  const [qty, setQty] = useState<Qty>({
    photoGood: 0, photoWorn: 0,
    albumGood: 0, albumWorn: 0,
    dager: 0,
    slideGood: 0, slideWorn: 0,
    docGood: 0, docWorn: 0,
  });
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [agree, setAgree] = useState(false);
  const [captchaNums] = useState<[number, number]>([
    2 + Math.floor(Math.random() * 7),
    2 + Math.floor(Math.random() * 7),
  ]);
  const [captcha, setCaptcha] = useState("");
  const [sending, setSending] = useState(false);

  const rawSum =
    qty.photoGood * prices.photoGood +
    qty.photoWorn * prices.photoWorn +
    qty.albumGood * prices.albumGood +
    qty.albumWorn * prices.albumWorn +
    qty.dager * prices.dager +
    qty.slideGood * prices.slideGood +
    qty.slideWorn * prices.slideWorn +
    qty.docGood * prices.docGood +
    qty.docWorn * prices.docWorn;

  const totalItems =
    qty.photoGood + qty.photoWorn +
    qty.albumGood + qty.albumWorn +
    qty.dager +
    qty.slideGood + qty.slideWorn +
    qty.docGood + qty.docWorn;

  const hasItems = rawSum > 0;
  const sumText = !hasItems
    ? "—"
    : rawSum < MIN_ORDER
    ? `≈ ${MIN_ORDER.toLocaleString("ru-RU")} ₽ (минимальный заказ)`
    : `≈ ${rawSum.toLocaleString("ru-RU")} ₽`;

  const set = (k: keyof Qty, v: string) =>
    setQty((q) => ({ ...q, [k]: Math.max(0, parseInt(v || "0", 10) || 0) }));

  const qtyLine = (label: string, v: number) =>
    v > 0 ? `${label}: ${v} шт` : "";

  const summary = [
    `Предварительная сумма: ${sumText}`,
    [
      qtyLine("Отдельные фотографии (хорошее состояние)", qty.photoGood),
      qtyLine("Отдельные фотографии (ветхое состояние)", qty.photoWorn),
      qtyLine("Фотографии в фотоальбоме (хорошее)", qty.albumGood),
      qtyLine("Фотографии в фотоальбоме (ветхое)", qty.albumWorn),
      qtyLine("Дагеротипы, амбротипы, тинтипии, ферротипии", qty.dager),
      qtyLine("Слайды и негативы (хорошее)", qty.slideGood),
      qtyLine("Слайды и негативы (ветхое)", qty.slideWorn),
      qtyLine("Документы и письма (хорошее)", qty.docGood),
      qtyLine("Документы и письма (ветхое)", qty.docWorn),
    ]
      .filter(Boolean)
      .join("; "),
    form.phone ? `Телефон: ${form.phone}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) {
      alert("Подтвердите согласие на обработку персональных данных");
      return;
    }
    setSending(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("service", "Оцифровка фотоархива");
      fd.append("comments", summary);
      fd.append("captcha", captcha);
      fd.append("captcha_result", String(captchaNums[0] + captchaNums[1]));
      const res = await fetch("/api/order", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) {
        router.push(`/spasibo-ozifrovka?n=${totalItems}&s=${rawSum}`);
      } else {
        alert(data.error || "Ошибка отправки заявки");
      }
    } catch {
      alert("Ошибка сети. Попробуйте ещё раз.");
    } finally {
      setSending(false);
    }
  };

  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-black transition-colors";

  return (
    <div className="bg-black">
      {/* HERO — полная ширина, без отступов */}
      <section className="relative w-full h-[50vw] min-h-[440px] max-h-[800px]">
        <img
          src="/images/ozifrovka/hero.jpg"
          alt="Выездная оцифровка фотоархивов — процесс работы"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Плавный переход от hero к основному блоку */}
        <div className="absolute bottom-0 left-0 right-0 h-28 md:h-36 bg-gradient-to-b from-transparent to-black" />

        {/* Вверху по центру — как в разделе «О нас» */}
        <div className="absolute top-8 md:top-12 left-0 right-0 flex justify-center px-4">
          <div className="w-full max-w-2xl flex items-center gap-6">
            <div className="flex-1 h-px bg-white/40" />
            <span className="text-sm md:text-base text-white tracking-[0.3em] uppercase font-medium whitespace-nowrap drop-shadow-lg">
              Мы есть свет.
            </span>
            <div className="flex-1 h-px bg-white/40" />
          </div>
        </div>

        {/* Внизу по центру — тот же размер, что и «Мы есть свет.» */}
        <div className="absolute bottom-8 md:bottom-14 left-0 right-0 text-center px-4">
          <h1 className="text-sm md:text-base text-white tracking-[0.3em] uppercase font-medium whitespace-nowrap mb-3 drop-shadow-lg">
            Выездная оцифровка фотоархивов.
          </h1>
          <p className="text-xs md:text-sm text-white tracking-wide drop-shadow">
            Бережно. В вашем присутствии.
          </p>
        </div>
      </section>

      {/* Градиент фона начинается здесь — сразу после hero */}
      <div className="bg-gradient-to-b from-black via-neutral-300 via-50% to-white to-85%">

      {/* ЦЕННОСТЬ АРХИВА */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">Мы осознаём ценность Вашего фотоархива.</h2>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Невидимый квадрат: история читается слева направо, сверху вниз.
                Сетка 6 колонок × 3 строки. Чтобы добавить строку: grid-rows-4
                и колонки 8 — квадрат сохранится. Порядок файлов story-1..7 не менять! */}
            <div className="grid grid-cols-6 grid-rows-3 gap-[3px] aspect-square w-full">
              <img src="/images/ozifrovka/story-1.jpg" alt="Сценарий, которого не будет: вести опись архива перед передачей" title="Сценарий 1" className="col-span-2 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-2.jpg" alt="Сценарий, которого не будет: готовить фото к транспортировке" title="Сценарий 2" className="col-span-4 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-3.jpg" alt="Сценарий, которого не будет: рисковать архивом в дождь" title="Сценарий 3" className="col-span-3 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-4.jpg" alt="Сценарий, которого не будет: передавать оригиналы в мастерскую" title="Сценарий 4" className="col-span-3 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-5.jpg" alt="Сценарий, которого не будет: переживать об оригиналах" title="Сценарий 5" className="col-span-1 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-6.jpg" alt="Сценарий, которого не будет: заново проверять каждое фото" title="Сценарий 6" className="col-span-2 w-full h-full object-cover" />
              <img src="/images/ozifrovka/story-7.jpg" alt="Сценарий, которого не будет: риск повреждения оригинала" title="Сценарий 7" className="col-span-3 w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">Вам не нужно:</h3>
              <ul className="space-y-3 text-white/90 leading-relaxed">
                <li>— составлять подробную опись фотоархива перед передачей;</li>
                <li>— подготавливать фотографии и альбомы к транспортировке;</li>
                <li>— рисковать сохранностью архива во время перевозки;</li>
                <li>— передавать фотографии на хранение в фотомастерскую;</li>
                <li>— переживать, как будут обращаться с оригиналами во время работы;</li>
                <li>— забирать архив обратно после оцифровки;</li>
                <li>— заново проверять наличие и состояние каждой фотографии после получения.</li>
              </ul>
              <p className="mt-6 text-lg font-medium text-white">Фотоархив остаётся у Вас.</p>
              <p className="mt-3 text-white/80 leading-relaxed">
                Вам не приходится переживать, что во время перевозки, хранения или работы могут произойти неприятности — вплоть до повреждения или утраты отдельных фотографий или всего архива.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ЭТАПЫ */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">Мы оцифровываем там, где хранится ваш архив.</h2>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-8">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-700 shadow-sm">
                    {s.n}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
                    <p className="text-white/80 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Невидимый квадрат 6×3: как мы делаем (6 изображений).
                Средний ряд: proc-3 (1:1) + широкий proc-4 (2:1). Нижний ряд без изменений.
                Порядок файлов proc-1..6 не менять! */}
            <div className="grid grid-cols-6 grid-rows-3 gap-[3px] aspect-square w-full">
              <img src="/images/ozifrovka/proc-1.jpg" alt="Заявка: фиксируем состав архива и договариваемся о времени" title="Шаг 1" className="col-span-4 w-full h-full object-cover" />
              <img src="/images/ozifrovka/proc-2.jpg" alt="Выезд: специалист прибывает с переносным копистендом" title="Шаг 2" className="col-span-2 w-full h-full object-cover" />
              <img src="/images/ozifrovka/proc-3.jpg" alt="Установка и юстировка стенда — 10–15 минут" title="Шаг 3" className="col-span-2 w-full h-full object-cover" />
              <img src="/images/ozifrovka/proc-4.jpg" alt="Съёмка: бережная работа с носителями при заказчике" title="Шаг 4" className="col-span-4 w-full h-full object-cover" />
              <img src="/images/ozifrovka/proc-5.jpg" alt="Сохранение файлов и возврат оригиналов на место" title="Шаг 5" className="col-span-3 w-full h-full object-cover" />
              <img src="/images/ozifrovka/proc-6.jpg" alt="Просмотр результата и передача цифрового архива" title="Шаг 6" className="col-span-3 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">Сохраните мгновения и образ близких вам людей.</h2>
          <p className="text-center text-lg text-gray-700 mb-12">Для себя и следующих поколений.</p>

          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <article key={b.title} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-3">{b.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ЧТО ОЦИФРОВЫВАЕМ / ЦЕНЫ */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">Что мы оцифровываем. Стоимость.</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c) => (
              <article key={c.key} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                <img src={c.img} alt={`Оцифровка — ${c.title}`} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{c.title}</h3>
                  {c.goodLabel && <p className="text-gray-600">{c.goodLabel}</p>}
                  <p className="text-gray-600">{c.wornLabel}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* УСЛОВИЯ */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Наши условия.</h2>
          <p className="text-lg font-medium text-gray-900">Минимальная стоимость заказа — 6 000 ₽.</p>
          <p className="text-gray-700 leading-relaxed">Выездное оборудование привозим к вам домой или в офис.</p>
          <p className="text-gray-700 leading-relaxed">В пределах Воронежа и ближайшего пригорода (до 30 км) выезд бесплатный. Выезд за пределы основной зоны обслуживания рассчитывается отдельно.</p>
          <p className="text-gray-700 leading-relaxed">Если стоимость непосредственно оцифровки меньше минимальной суммы заказа, разницу можно использовать для дополнительных услуг лаборатории ProЯвь — реставрацию, колоризацию или реконструкцию фотографий.</p>

          <h3 className="text-xl font-bold text-gray-900 pt-8 mb-4">Что входит в стоимость</h3>
          <ul className="space-y-2 text-gray-700 leading-relaxed">
            {included.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ФОРМА */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto bg-neutral-200 rounded-2xl border border-neutral-300 p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">Заявка на оцифровку фотоархива</h2>
          <p className="text-center text-gray-500 mb-8">Заполните форму. Мы обязательно ответим.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} type="text" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} type="tel" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} type="email" />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Выберете какие фотоизображения вы хотите оцифровать и их количество.</p>
              <p className="text-xs text-gray-400 mb-4">Укажите количество фотографий или документов. Предварительная сумма рассчитается автоматически.</p>

              <div className="space-y-3">
                {[
                  { group: "Отдельные фотографии", fields: [["photoGood", "в хорошем состоянии"], ["photoWorn", "в ветхом состоянии"]] },
                  { group: "Фотографии в фотоальбоме", fields: [["albumGood", "в хорошем состоянии"], ["albumWorn", "в ветхом состоянии"]] },
                  { group: "Дагеротипы, амбротипы, тинтипии, ферротипии.", fields: [["dager", ""]] },
                  { group: "Слайды и негативы", fields: [["slideGood", "в хорошем состоянии"], ["slideWorn", "в ветхом состоянии"]] },
                  { group: "Документы и письма", fields: [["docGood", "в хорошем состоянии"], ["docWorn", "в ветхом состоянии"]] },
                ].map((g) => (
                  <div key={g.group} className="bg-neutral-50 border border-gray-200 rounded-xl p-3">
                    <p className="text-sm font-semibold text-gray-900 mb-2">{g.group}</p>
                    {g.fields.map(([k, label]) => (
                      <div key={k} className="flex items-center gap-2 mb-1">
                        {label && <span className="text-sm text-gray-500 flex-1">{label}</span>}
                        <input
                          type="number"
                          min="0"
                          value={qty[k as keyof Qty] || ""}
                          onChange={(e) => set(k as keyof Qty, e.target.value)}
                          className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black"
                        />
                        <span className="text-sm text-gray-400">шт</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500">Предварительная сумма заказа</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{sumText}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Капча: сколько будет {captchaNums[0]} + {captchaNums[1]}? *</label>
              <input required value={captcha} onChange={(e) => setCaptcha(e.target.value)} className={inputCls} type="text" inputMode="numeric" placeholder="Введите ответ" />
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
              <input required type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />
              Я согласен на обработку персональных данных
            </label>

            <button
              type="submit"
              disabled={sending}
              className="w-full px-10 py-4 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              {sending ? "Отправка..." : "Отправить заявку"}
            </button>
          </form>
        </div>
      </section>
      </div>
    </div>
  );
}
