import React from 'react';
import { Building2, FileText, PlusCircle, CheckCircle, Shield, Award, Sparkles, ArrowLeft, Users, Calendar, MessageSquare, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import FinanceCalculator from './FinanceCalculator';

interface HomeTabProps {
  setActiveTab: (tab: any) => void;
  propertiesCount: number;
  contractsCount: number;
}

export default function HomeTab({ setActiveTab, propertiesCount, contractsCount }: HomeTabProps) {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-green-900 via-brand-green-800 to-brand-green-950 text-white shadow-2xl border border-brand-gold-600/20">
        {/* Background Decorative patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue-500/10 rounded-full blur-3xl transform -translate-x-10 translate-y-10"></div>

        <div className="relative px-6 py-16 sm:px-12 sm:py-24 max-w-4xl mx-auto text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold-500/10 border border-brand-gold-500/30 text-brand-gold-100 text-xs sm:text-sm font-semibold"
          >
            <Sparkles className="w-4 h-4 text-brand-gold-500" />
            <span>المنصة الرقمية العقارية المعتمدة والموثقة</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight"
          >
            مكتب الوطن للخدمات العقارية
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-brand-blue-100/90 leading-relaxed max-w-2xl mx-auto font-light"
          >
            وجهتكم الموثوقة لتأجير، بيع وشراء العقارات، وتوثيق عقود الإيجار الموحدة إلكترونياً تحت إشراف وإدارة الأستاذ ماجد سعود العميري.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-6 flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={() => setActiveTab('browse')}
              className="px-6 py-4 rounded-xl bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 text-brand-green-950 font-bold hover:shadow-lg hover:shadow-brand-gold-500/20 hover:from-brand-gold-600 hover:to-brand-gold-700 transition duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 text-xs sm:text-sm"
            >
              <span>تصفح العقارات المعروضة</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('documentation')}
              className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold border border-white/20 transition duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 text-xs sm:text-sm"
            >
              <span>طلب توثيق عقد فوري</span>
              <FileText className="w-4 h-4 text-brand-gold-500" />
            </button>
            <button
              onClick={() => setActiveTab('client-portal')}
              className="px-6 py-4 rounded-xl bg-brand-blue-950/60 hover:bg-brand-blue-950 border border-brand-blue-500/40 text-brand-blue-300 font-extrabold transition duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 text-xs sm:text-sm"
            >
              <span>بوابة العملاء (دخول بالرقم) 🔑</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Quick Statistics Block */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { label: 'العقارات المعروضة', value: propertiesCount, desc: 'فيلا، شقة، تجاري، أرض', color: 'border-brand-blue-500/20 bg-brand-blue-50/50 text-brand-blue-800' },
          { label: 'طلبات التوثيق', value: contractsCount, desc: 'عقود موحدة ووثائق بيع', color: 'border-brand-gold-500/20 bg-brand-gold-50/50 text-brand-gold-700' },
          { label: 'سرعة التوثيق', value: '15 دقيقة', desc: 'خدمة آلية عبر إيجار', color: 'border-blue-500/20 bg-blue-50/50 text-blue-700' },
          { label: 'نسبة الأمان العقاري', value: '100%', desc: 'بإشراف أ. ماجد العميري', color: 'border-purple-500/20 bg-purple-50/50 text-purple-700' },
        ].map((stat, i) => (
          <div key={i} className={`p-5 rounded-2xl border ${stat.color} text-center space-y-2 shadow-sm hover:shadow-md transition duration-300`}>
            <p className="text-xs sm:text-sm font-bold opacity-80">{stat.label}</p>
            <p className="text-2xl sm:text-3xl font-extrabold">{stat.value}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 font-medium">{stat.desc}</p>
          </div>
        ))}
      </div>

      {/* Saudi AI Assistant Callout Card */}
      <div className="bg-gradient-to-r from-brand-gold-50 to-brand-gold-100/50 border border-brand-gold-500/30 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-right">
          <div className="h-14 w-14 rounded-2xl bg-brand-green-800 text-white flex items-center justify-center shadow-lg border border-brand-gold-500 shrink-0">
            <Sparkles className="w-8 h-8 text-brand-gold-400 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-green-800 text-white text-[10px] font-bold">
              <span>جديد المنصة 🇸🇦</span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-brand-green-950">استشير مستشارنا العقاري الذكي باللهجة السعودية (أبو سعود) ☕️</h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed max-w-2xl">
              تبي شقة، أو تدور فيلا، أو ودك توثق عقد ومحتار في الطريقة؟ لا تشيل هم! أبو سعود يجاوبك الحين بلهجة سعودية أصيلة حقيقية ويفيدك بكل التفاصيل طال عمرك.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            const aiFab = document.getElementById('saudi-ai-fab');
            if (aiFab) aiFab.click();
          }}
          className="px-5 py-3 rounded-xl bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold text-xs sm:text-sm transition duration-300 shadow-md cursor-pointer flex items-center gap-2 shrink-0"
        >
          <span>تحدث مع أبو سعود الآن</span>
          <Sparkles className="w-4 h-4 text-brand-gold-400" />
        </button>
      </div>

      {/* Special Message & Supervision from Mr. Majid Saud Al-Omairi */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl flex flex-col md:flex-row gap-8 items-center">
        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-brand-gold-50 to-brand-gold-100 border-2 border-brand-gold-500/20 flex flex-col items-center justify-center p-3 text-center shrink-0 shadow-inner">
          <Award className="w-10 h-10 text-brand-gold-600 mb-1" />
          <span className="text-[10px] text-brand-gold-700 font-bold tracking-tight">ترخيص الهيئة العامة للعقار</span>
        </div>
        
        <div className="space-y-4 text-center md:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-800 text-xs font-bold">
            <Shield className="w-3.5 h-3.5" />
            <span>بيان الإدارة العامة للمكتب</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">إشراف وإدارة الأستاذ ماجد سعود العميري</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            "نسعى في مكتب الوطن للخدمات العقارية إلى تسخير الحلول الرقمية المتقدمة لعملائنا الكرام لتسهيل عمليات البيع والشراء وتأجير العقارات. نحن ملتزمون بتقديم خدمات توثيق العقود والوثائق الإيجارية الموحدة من خلال شبكة إيجار الوطنية بكل أمان وسرعة ودقة متناهية، لنضمن لكل طرف حقوقه ونساهم في تحقيق تطلعاتكم العقارية بكفاءة ومصداقية تامة."
          </p>
          <div className="pt-2 flex items-center justify-center md:justify-start gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-brand-green-900">الأستاذ ماجد سعود العميري</p>
              <p className="text-xs text-gray-500 font-medium">المدير العام والمشرف المسؤول</p>
            </div>
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <div className="px-3 py-1 border border-dashed border-brand-gold-500 rounded text-brand-gold-700 text-xs font-bold font-mono">
              عقود موثقة ومطابقة
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="space-y-6">
        <div className="text-center md:text-right">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">حلولنا العقارية الرقمية</h3>
          <p className="text-sm text-gray-500 mt-1">باقات متكاملة تغطي كافة تطلعاتك واحتياجاتك العقارية</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Service 1: Rental */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-50 text-brand-green-700 flex items-center justify-center group-hover:bg-brand-green-700 group-hover:text-white transition duration-300">
                <Building2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">تأجير العقارات السكنية والتجارية</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                نوفر تشكيلة واسعة من الشقق، الفلل والمحلات المعروضة للإيجار السنوي أو الشهري مع أنظمة سداد مرنة وصور تفصيلية دقيقة.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('browse')}
              className="mt-6 text-xs font-bold text-brand-green-700 flex items-center gap-1 group-hover:text-brand-green-900 cursor-pointer"
            >
              <span>عرض العقارات للإيجار</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 2: Sell / Buy */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-brand-gold-50 text-brand-gold-600 flex items-center justify-center group-hover:bg-brand-gold-600 group-hover:text-white transition duration-300">
                <PlusCircle className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">بيع وشراء وتسويق العقارات</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                نساعدك على اقتناء عقار أحلامك أو بيع ممتلكاتك بأفضل الأسعار المتاحة بالسوق مع صياغة إعلانات احترافية وتسويق ذكي ومضمون.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('add-property')}
              className="mt-6 text-xs font-bold text-brand-gold-600 flex items-center gap-1 group-hover:text-brand-gold-700 cursor-pointer"
            >
              <span>أضف عقارك للتسويق</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 3: Documentation */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">توثيق عقود الإيجار ووثائق البيع</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                خدمات توثيق عقود الإيجار السكنية والتجارية عبر شبكة إيجار المعتمدة، وتوثيق وثائق البيع والشراء العقارية الرسمية لضمان حقوق كافة الأطراف.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('documentation')}
              className="mt-6 text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:text-blue-800 cursor-pointer"
            >
              <span>ابدأ توثيق العقد الآن</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Finance Calculator Section */}
      <FinanceCalculator />

      {/* WhatsApp Communication Center Section */}
      <div className="bg-gradient-to-br from-emerald-950 via-brand-green-950 to-emerald-900 rounded-3xl p-6 sm:p-10 border border-brand-gold-500/20 text-white space-y-8 shadow-xl text-right">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>متاحون الآن للمحادثة الفورية</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">مركز التواصل المباشر عبر الواتساب</h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              اضغط على أي من الأرقام التالية لفتح محادثة واتساب فورية ومباشرة مع مستشارينا المعتمدين لخدمتك في أسرع وقت.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start md:self-auto">
            <MessageSquare className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section A: Customer Service */}
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10 space-y-4">
            <div className="flex items-center gap-2 justify-end text-brand-gold-400 font-bold text-sm">
              <span>📞 قسم خدمة العملاء والمبيعات</span>
            </div>
            <p className="text-xs text-gray-300">
              للاستفسارات العامة، طلب حجز موعد معاينة، تفاصيل الإيجار أو رغبات البيع والشراء:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href="https://wa.me/966506953566"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-brand-green-950 font-bold transition duration-300 shadow-md group"
              >
                <span className="text-xs bg-emerald-950 text-white px-2 py-0.5 rounded font-mono" dir="ltr">0506953566</span>
                <span className="text-xs">خدمة العملاء ١</span>
              </a>
              <a
                href="https://wa.me/966551683899"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-brand-green-950 font-bold transition duration-300 shadow-md group"
              >
                <span className="text-xs bg-emerald-950 text-white px-2 py-0.5 rounded font-mono" dir="ltr">0551683899</span>
                <span className="text-xs">خدمة العملاء ٢</span>
              </a>
            </div>
          </div>

          {/* Section B: Administration */}
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10 space-y-4">
            <div className="flex items-center gap-2 justify-end text-brand-gold-400 font-bold text-sm">
              <span>👑 المدير العام (الأستاذ ماجد سعود العميري)</span>
            </div>
            <p className="text-xs text-gray-300">
              للمقترحات والشكاوى، توثيق عقود الإيجار الموحدة الرسمية، أو الاستشارات العقارية الكبرى:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href="https://wa.me/966555614852"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-green-950 font-bold transition duration-300 shadow-md group"
              >
                <span className="text-xs bg-brand-green-950 text-white px-2 py-0.5 rounded font-mono" dir="ltr">0555614852</span>
                <span className="text-xs">المدير العام ١</span>
              </a>
              <a
                href="https://wa.me/966556907115"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-green-950 font-bold transition duration-300 shadow-md group"
              >
                <span className="text-xs bg-brand-green-950 text-white px-2 py-0.5 rounded font-mono" dir="ltr">0556907115</span>
                <span className="text-xs">المدير العام ٢</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ejar network info block */}
      <div className="bg-emerald-50 rounded-2xl p-6 sm:p-8 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-right">
          <h4 className="text-lg font-bold text-brand-green-900">شبكة إيجار الوطنية الموحدة</h4>
          <p className="text-sm text-brand-green-700 leading-relaxed max-w-2xl">
            مكتب الوطن للخدمات العقارية وسيط عقاري معتمد ومرخص لإصدار وتوثيق العقود الإلكترونية الموحدة. العقد الموثق عبر منصتنا يعتبر سنداً تنفيذياً لدى الجهات القضائية في المملكة العربية السعودية.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white px-5 py-3.5 rounded-xl shadow-sm border border-emerald-200 shrink-0">
          <div className="h-10 w-10 bg-emerald-100 rounded-full flex items-center justify-center text-brand-green-800">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">حالة الترخيص والمطابقة</p>
            <p className="text-sm font-bold text-emerald-800">نشط ومعتمد رسمياً</p>
          </div>
        </div>
      </div>
    </div>
  );
}
