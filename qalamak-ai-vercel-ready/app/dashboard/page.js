'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, Download, History, Loader2, Sparkles, Trash2, Wand2 } from 'lucide-react';
import Link from 'next/link';

const contentTypes = ['كابشن سوشيال ميديا', 'إعلان مدفوع', 'إيميل تسويقي', 'وصف منتج'];
const tones = ['محترف', 'ودود', 'مثير', 'فكاهي', 'عاطفي'];
const dialects = ['مصري', 'خليجي', 'سعودي', 'إماراتي', 'عربي فصيح'];
const platforms = ['Instagram', 'Facebook', 'TikTok', 'Google Ads', 'Email', 'Store'];
const lengths = ['قصير', 'متوسط', 'طويل'];

export default function DashboardPage() {
  const [form, setForm] = useState({
    product: 'كريم مرطب للوجه بمكونات طبيعية',
    contentType: 'كابشن سوشيال ميديا',
    tone: 'ودود',
    dialect: 'مصري',
    platform: 'Instagram',
    audience: 'نساء من 20 إلى 35 سنة يهتمون بالعناية بالبشرة',
    offer: 'خصم 20% لأول طلب',
    length: 'متوسط'
  });
  const [result, setResult] = useState('');
  const [mode, setMode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  const canGenerate = useMemo(() => form.product.trim().length > 2 && !loading, [form.product, loading]);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function generate() {
    if (!canGenerate) return;
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل التوليد');
      setResult(data.result);
      setMode(data.mode || 'api');
      setHistory((prev) => [
        { id: Date.now(), title: form.product, type: form.contentType, text: data.result, mode: data.mode || 'api' },
        ...prev
      ].slice(0, 6));
    } catch (err) {
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function downloadResult() {
    if (!result) return;
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qalamak-ai-output.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#fbfaf6]">
      <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-[#fbfaf6]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2 font-black">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Sparkles size={20} />
            </span>
            قلمك AI
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-bold">
            <ArrowRight size={16} /> الرئيسية
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6">
            <h1 className="text-2xl font-black md:text-3xl">مولّد المحتوى</h1>
            <p className="mt-2 leading-7 text-zinc-600">املأ البيانات، واضغط توليد. النسخة تعمل على Vercel حتى بدون API key عند تفعيل Demo Mode.</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-black">المنتج أو الخدمة</label>
              <textarea
                value={form.product}
                onChange={(e) => update('product', e.target.value)}
                className="min-h-24 w-full rounded-2xl border border-zinc-200 bg-white p-4 leading-8 outline-none transition focus:border-emerald-600"
                placeholder="مثال: مطعم مأكولات بحرية في القاهرة"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Select label="نوع المحتوى" value={form.contentType} onChange={(v) => update('contentType', v)} options={contentTypes} />
              <Select label="المنصة" value={form.platform} onChange={(v) => update('platform', v)} options={platforms} />
              <Select label="النبرة" value={form.tone} onChange={(v) => update('tone', v)} options={tones} />
              <Select label="اللهجة" value={form.dialect} onChange={(v) => update('dialect', v)} options={dialects} />
              <Select label="الطول" value={form.length} onChange={(v) => update('length', v)} options={lengths} />
              <div>
                <label className="mb-2 block text-sm font-black">العرض أو الميزة</label>
                <input
                  value={form.offer}
                  onChange={(e) => update('offer', e.target.value)}
                  className="h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-emerald-600"
                  placeholder="مثال: شحن مجاني"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black">الجمهور المستهدف</label>
              <input
                value={form.audience}
                onChange={(e) => update('audience', e.target.value)}
                className="h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-emerald-600"
                placeholder="مثال: أصحاب متاجر صغيرة"
              />
            </div>

            <button
              onClick={generate}
              disabled={!canGenerate}
              className="flex h-13 w-full items-center justify-center rounded-2xl bg-zinc-950 px-6 py-4 font-black text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
            >
              {loading ? <Loader2 className="ml-2 animate-spin" size={19} /> : <Wand2 className="ml-2" size={19} />}
              {loading ? 'جاري التوليد...' : 'ولّد المحتوى'}
            </button>

            {error && <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">{error}</div>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">النتيجة</h2>
                <p className="mt-1 text-sm text-zinc-500">{mode ? `Mode: ${mode}` : 'النتيجة ستظهر هنا بعد التوليد.'}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={downloadResult} disabled={!result} className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-bold disabled:opacity-40">
                  <Download size={16} className="inline ml-1" /> تحميل
                </button>
                <button onClick={copyResult} disabled={!result} className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-bold disabled:opacity-40">
                  {copied ? <Check size={16} className="inline ml-1 text-emerald-700" /> : <Copy size={16} className="inline ml-1" />}
                  {copied ? 'تم النسخ' : 'نسخ'}
                </button>
              </div>
            </div>
            <div className="min-h-80 whitespace-pre-line rounded-[1.5rem] border border-zinc-100 bg-zinc-50 p-5 leading-9 text-zinc-800">
              {result || 'اضغط “ولّد المحتوى” للحصول على نص عربي جاهز للنشر.'}
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-black"><History size={20} /> آخر النتائج</h2>
              {history.length > 0 && (
                <button onClick={() => setHistory([])} className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100">
                  <Trash2 size={17} />
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="text-sm text-zinc-500">لا توجد نتائج محفوظة بعد.</p>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <button key={item.id} onClick={() => { setResult(item.text); setMode(item.mode); }} className="w-full rounded-2xl border border-zinc-200 p-4 text-right transition hover:bg-zinc-50">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-black">{item.title}</span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{item.type}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-emerald-600"
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  );
}
