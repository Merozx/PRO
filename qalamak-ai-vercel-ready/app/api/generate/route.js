import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';

function demoGenerate({ product, contentType, tone, dialect, audience, offer, platform, length }) {
  const item = product?.trim() || 'منتجك';
  const target = audience?.trim() || 'عملاء مهتمون بالشراء';
  const promo = offer?.trim() || 'عرض خاص لفترة محدودة';
  const platformName = platform || 'السوشيال ميديا';

  const hookByTone = {
    محترف: `ارتقِ بتجربة عملائك مع ${item}`,
    ودود: `لو بتدور على اختيار سهل وعملي، جرّب ${item}`,
    مثير: `عرض لا يُفوّت على ${item}`,
    فكاهي: `كفاية تدوّر كتير… واضح إنك محتاج ${item}`,
    عاطفي: `لأن التفاصيل الصغيرة تصنع فرقًا كبيرًا، اختر ${item}`
  };

  const dialectNote = dialect === 'مصري'
    ? 'مصاغ باللهجة المصرية الطبيعية بدون ترجمة حرفية.'
    : ['خليجي', 'سعودي', 'إماراتي'].includes(dialect)
      ? 'مصاغ بنبرة خليجية راقية وقريبة من العميل.'
      : 'مصاغ بعربية فصيحة سهلة وواضحة.';

  const longPart = length === 'طويل'
    ? `\n\nلماذا مناسب؟\n• يوضح القيمة بسرعة\n• يناسب ${target}\n• يربط العرض باحتياج العميل\n• جاهز للنشر على ${platformName}`
    : length === 'متوسط'
      ? `\n\nالنص مناسب لـ ${platformName} وموجه إلى ${target}.`
      : '';

  if (contentType === 'إعلان مدفوع') {
    return `العنوان: ${item} — ${promo}\n\n${hookByTone[tone] || hookByTone['محترف']}.\nحل واضح لعميل يبحث عن قيمة مباشرة وتجربة موثوقة.\n\nالجمهور: ${target}\nالمنصة: ${platformName}\n\nCTA: اطلب الآن${longPart}\n\n${dialectNote}`;
  }

  if (contentType === 'إيميل تسويقي') {
    return `العنوان: ${item} — فرصة مناسبة لك\n\nمرحبًا،\n\n${hookByTone[tone] || hookByTone['محترف']}. صممنا هذه الرسالة لتعرض الفائدة الأساسية بسرعة، وتدفع القارئ لاتخاذ خطوة واضحة بدون ضغط زائد.\n\nالعرض الحالي: ${promo}\n\nCTA: اكتشف العرض الآن${longPart}\n\nتحياتي،\nفريقك التسويقي\n\n${dialectNote}`;
  }

  if (contentType === 'وصف منتج') {
    return `${item}\n\n${hookByTone[tone] || hookByTone['محترف']}. وصف واضح يبرز الفائدة الأساسية، ويساعد العميل يفهم لماذا هذا المنتج مناسب له.\n\nمناسب لـ: ${target}\nالعرض: ${promo}\n\nالمميزات:\n• صياغة واضحة للمتاجر الإلكترونية\n• تركيز على القيمة بدل الكلام العام\n• جاهز للاستخدام في صفحة المنتج${longPart}\n\n${dialectNote}`;
  }

  return `${hookByTone[tone] || hookByTone['محترف']} ✨\n\nلو بتحتاج حل واضح ومباشر، ${item} معمول عشان يديك قيمة حقيقية بدون تعقيد. مناسب لـ ${target}، ومع ${promo} القرار بقى أسهل.\n\nاستخدمه الآن وخلي النتيجة تتكلم.\n\n#تسويق_عربي #عروض #${item.replace(/\s+/g, '_').slice(0, 28)}${longPart}\n\n${dialectNote}`;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      product,
      contentType = 'كابشن سوشيال ميديا',
      tone = 'محترف',
      dialect = 'مصري',
      audience = '',
      offer = '',
      platform = 'Instagram',
      length = 'متوسط'
    } = body;

    const demoMode = process.env.DEMO_MODE !== 'false';

    if (demoMode) {
      return Response.json({
        result: demoGenerate({ product, contentType, tone, dialect, audience, offer, platform, length }),
        mode: 'demo'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: 'GEMINI_API_KEY is missing. Add it in Vercel Environment Variables or enable DEMO_MODE=true.' },
        { status: 500 }
      );
    }

    const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = `
أنت كاتب محتوى تسويقي عربي محترف.
اكتب ${contentType} عن: ${product || 'منتج'}.

الإعدادات:
- النبرة: ${tone}
- اللهجة: ${dialect}
- المنصة: ${platform}
- الجمهور المستهدف: ${audience || 'غير محدد'}
- العرض أو الميزة: ${offer || 'غير محدد'}
- الطول: ${length}

الشروط:
- ابدأ بـ Hook قوي.
- اكتب عربي طبيعي غير مترجم.
- اجعل النص مناسبًا للنشر مباشرة.
- أضف CTA واضح.
- لا تستخدم كلام عام أو مبالغات فارغة.
- لا تشرح ما فعلته، أعطِ النص النهائي فقط.
`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: 900
      }
    });

    const text = result?.response?.text?.() || 'لم يتم توليد نتيجة. جرّب مرة أخرى.';
    return Response.json({ result: text, mode: 'gemini' });
  } catch (error) {
    return Response.json(
      { error: error?.message || 'فشل توليد المحتوى. حاول مرة أخرى.' },
      { status: 500 }
    );
  }
}
