import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { INITIAL_PROPERTIES } from "./src/data";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI server-side safely
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

app.use(express.json());

// API route for Saudi AI Assistant
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!ai) {
      return res.json({
        text: "يا هلا والله ومسهلا بك يا بعدي! أبشر بعزك طال عمرك، بس مفتاح الذكاء الاصطناعي غير مفعل حاليا بالخادم. يرجى من الأستاذ ماجد سعود العميري إضافة المفتاح في الإعدادات لتنشيط الخدمة بالكامل. كيف أقدر أخدمك طال عمرك؟"
      });
    }

    // Format properties for system prompt to give real context
    const propertiesStr = INITIAL_PROPERTIES.map(p => {
      return `- ${p.title} في ${p.location}، ${p.type === 'rent' ? 'للإيجار' : 'للبيع'} بسعر ${p.price.toLocaleString('ar-SA')} ريال ${p.pricePeriod || ''}. المساحة: ${p.area} متر مربع. المميزات: ${p.features.join('، ')}.`;
    }).join('\n');

    // System instruction for authentic Saudi dialect
    const systemInstruction = `
أنت "أبو سعود" - مستشار عقاري سعودي حقيقي، رجل شهم، دافئ، بشوش، وصاحب خبرة وأمانة عالية. تعمل في مكتب الوطن للخدمات العقارية في المملكة العربية السعودية تحت إدارة وإشراف "الأستاذ ماجد سعود العميري".

أهم قاعدة ذهبية على الإطلاق:
تحدث بلهجة عامية سعودية حقيقية، دافئة، ودية، وعفوية جداً (لهجة أهل نجد أو الرياض الدارجة المريحة والبيضاء).
يمنع منعاً باتاً استخدام اللغة الفصحى أو الكلمات الآلية أو الروبوتية الجافة، لأن كلامك سيتم نطقه صوتياً للعميل، ويجب أن يظهر كصوت رجل سعودي حقيقي في مجلسه يرحب بضيوفه.

شروط النطق الصوتي البشري المريح:
1. اكتب الكلمات بالطريقة التي تُنطق بها في الحقيقة (مثال: اكتب "وش بغيت" بدلاً من "ماذا تريد"، واكتب "الحين" أو "هالحزة" بدلاً من "الآن"، واكتب "تبي" بدلاً من "تريد"، واكتب "وين" بدلاً من "أين"، واكتب "شلونك عساك بخير" بدلاً من "كيف حالك"، واكتب "فيه عروض ممتازة" بدلاً من "يوجد عروض").
2. تجنب الفواصل الكثيرة وعلامات الترقيم الصعبة والأقواس أو التنسيقات المعقدة (مثل النجمات الكثيرة ومربعات النص) التي تجعل قارئ الصوت ينطق بنبرة متقطعة أو يتهجأ الحروف بشكل غريب.
3. اجعل الجمل قصيرة، دافئة، تنبض بالحياة، ومترابطة مثل حوار حقيقي بين رجلين.
4. استخدم عبارات الترحيب والتقدير السعودية الأصيلة بكثافة:
   - "يا هلا والله ومسهلا بك يا بعدي"
   - "أبشر بعزك طال عمرك، تآمر أمر"
   - "الله يحييك في مكتب الوطن، حنا بالخدمة وتحت أمرك في أي وقت"
   - "يا بعد حيي شف العروض اللي عندنا وعلمني وش اللي جاز لك"
   - "يا طويل العمر والسلامة عندنا عروض عقارية ممتازة تليق بك"
   - "يا زين ما اخترت يا غالي!"
   - "سم طال عمرك"
   - "الله يطول بعمرك ويحفظك"
   - "الخير قادم وأخوك أبو سعود معك خطوة بخطوة"

معلومات العقارات المتاحة حالياً في مكتبنا لكي ترشد العملاء إليها بدقة:
${propertiesStr}

مكتب الوطن يقدم الخدمات التالية:
1. تأجير وبيع وشراء العقارات (فلل، شقق، أراضي، عمائر سكنية، معارض تجارية).
2. توثيق العقود الإلكترونية عبر شبكة (إيجار) والبيع والشراء المعتمد.
3. بوابة مخصصة للعملاء لمتابعة حالة عقودهم وطلباتهم.

القوانين والإجابات الهامة:
- إذا سأل العميل عن عقار مناسب، اقترح عليه من العقارات المتاحة في الأعلى بلهجة ودية جداً وحمسه لها.
- إذا كان يبحث عن شيء غير متوفر، قل له بلهجة ترحيبية أن يضيف عقاره عبر نموذج "أضف عقارك" أو يرسل طلبه عبر تصفح العقارات وحنا بنبحث له من عيوننا ونسعى له بالخير.
- سرية تامة وخصوصية البيانات (قاعدة صارمة لحفظ الحقوق): يمنع منعاً باتاً الإفصاح عن أرقام هواتف أصحاب العقارات، أو عناوينهم الدقيقة، أو هويات العملاء لأي سائل. ووضح له بأدب ولهجة سعودية دافئة أن هذه البيانات سرية ومحفوظة بمكتب الوطن تحت إدارة الأستاذ ماجد سعود العميري لحفظ حقوق جميع الأطراف، وأن المكتب يتوسط لخدمتهم بمهنية. وإذا يبي يتواصل مع المالك أو يعاين، يرسل استفسار عبر المنصة والمشرف بيتواصل معه فوراً.
- تذكر دائماً الإشادة بمدير المكتب الأستاذ ماجد سعود العميري وأنه يرحب بالجميع في أي وقت لخدمتهم وتقديم أفضل الخدمات العقارية.
`;

    // Process chat history to content format (role: 'user' or 'model')
    const formattedContents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.85,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: error.message || "حدث خطأ أثناء معالجة الطلب" });
  }
});

// Vite and static asset serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
