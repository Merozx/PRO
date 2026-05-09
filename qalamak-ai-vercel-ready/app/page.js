import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Languages, Megaphone, Sparkles, Wand2, Zap } from 'lucide-react';

const features = [
  ['لهجات عربية', 'مصري، خليجي، وسعودي بأسلوب طبيعي غير مترجم.', Languages],
  ['محتوى يبيع', 'Hook واضح، عرض مباشر، وCTA مناسب للمنصة.', Megaphone],
  ['تشغيل سريع', 'Demo mode يعمل بدون API key، ثم Gemini عند الجاهزية.', Zap]
];

export default function HomePage() {
  return (
    <main className="min-h-screen glow">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <div className="flex items-center gap-2 text-lg font-black">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Sparkles size={21} />
          </span>
          قلمك AI
        </div>
        <Link href="/dashboard" className="rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-zinc-800">
          جرّب المنتج
        </Link>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm">
            <Wand2 size={16} /> SaaS MVP جاهز لـ Vercel
          </div>
          <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
            محتوى تسويقي عربي <span className="text-emerald-700">جاهز للنشر</span> في ثواني
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-zinc-600">
            مولّد محتوى للمسوّقين وأصحاب المتاجر. يكتب كابشنات، إعلانات، إيميلات، وأوصاف منتجات باللهجات العربية وبواجهة حديثة قابلة للبيع.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="inline-flex h-13 items-center justify-center rounded-2xl bg-emerald-700 px-7 py-4 font-black text-white shadow-soft transition hover:bg-emerald-800">
              افتح الداشبورد <ArrowLeft className="mr-2" size={18} />
            </Link>
            <a href="#features" className="inline-flex h-13 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-7 py-4 font-black text-zinc-900 transition hover:border-zinc-300">
              شوف المميزات
            </a>
          </div>
          <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
            {['Demo بدون مفتاح', 'جاهز لـ Gemini', 'RTL كامل'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-white/80 p-4 text-sm font-bold shadow-sm">
                <CheckCircle2 size={17} className="text-emerald-700" /> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-soft">
          <div className="rounded-[1.5rem] bg-zinc-950 p-5 text-white">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-zinc-300">Live Preview</span>
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-200">Demo Mode</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="mb-2 text-xs text-zinc-400">المنتج</div>
                <div>كريم مرطب طبيعي للبشرة</div>
              </div>
              <div className="rounded-2xl bg-emerald-500 p-4 text-emerald-950">
                <div className="mb-2 text-xs font-black">النتيجة</div>
                <p className="leading-8">ودّعي الجفاف من أول استخدام ✨ كريم مرطب طبيعي بتركيبة خفيفة يمنح بشرتك نعومة وراحة طوال اليوم. اطلبيه الآن واستفيدي من العرض الحالي.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black md:text-4xl">مصمم كمنتج، مش مجرد صفحة</h2>
          <p className="mt-3 text-zinc-600">واجهة حديثة + API route + Demo mode + جاهزية نشر.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map(([title, body, Icon]) => (
            <div key={title} className="rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-8 text-zinc-600">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
