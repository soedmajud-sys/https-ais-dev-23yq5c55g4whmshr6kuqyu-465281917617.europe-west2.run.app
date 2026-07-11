import React, { useState } from 'react';
import { User, Phone, ShieldCheck, Key, Clock, Sparkles, Building2, FileText, ArrowRight, CheckCircle, ListTodo, Star, MessageCircle, AlertCircle } from 'lucide-react';
import { Property, ContractRequest, Inquiry } from '../types';

interface ClientPortalTabProps {
  clientPhone: string;
  onLoginClient: (phone?: string) => void;
  onLogoutClient: () => void;
  properties: Property[];
  contracts: ContractRequest[];
  inquiries: Inquiry[];
  setActiveTab: (tab: any) => void;
}

export default function ClientPortalTab({
  clientPhone,
  onLoginClient,
  onLogoutClient,
  properties,
  contracts,
  inquiries,
  setActiveTab
}: ClientPortalTabProps) {
  // Derive clientUser from clientPhone string
  const clientUser = clientPhone 
    ? {
        phone: clientPhone === 'guest' ? undefined : clientPhone,
        isGuest: clientPhone === 'guest',
        loginDate: new Date().toLocaleDateString('ar-SA')
      }
    : null;

  const [phoneInput, setPhoneInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Upgrade phone state for guest users
  const [upgradePhone, setUpgradePhone] = useState('');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput || phoneInput.length < 9) {
      setErrorMsg('الرجاء إدخال رقم جوال صحيح مكون من 9 خانات على الأقل (مثال: 0506953566)');
      return;
    }
    setErrorMsg('');
    onLoginClient(phoneInput);
    setPhoneInput('');
  };

  const handleUpgradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upgradePhone || upgradePhone.length < 9) {
      setErrorMsg('الرجاء إدخال رقم جوال صحيح للترقية (مثال: 0506953566)');
      return;
    }
    setErrorMsg('');
    onLoginClient(upgradePhone);
    setSuccessMsg('تمت ترقية حسابك بنجاح من زائر مؤقت إلى عميل دائم مسجل بالجوال! أهلاً بك.');
    setUpgradePhone('');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  // Filter client data based on their phone number
  const myContracts = clientUser && clientUser.phone 
    ? contracts.filter(c => c.firstPartyPhone === clientUser.phone || c.secondPartyPhone === clientUser.phone)
    : [];

  const myInquiries = clientUser && clientUser.phone
    ? inquiries.filter(i => i.phone === clientUser.phone)
    : [];

  return (
    <div className="space-y-8 text-right">
      
      {/* 1. GUEST/UNAUTHENTICATED GATEWAY */}
      {!clientUser ? (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          {/* Decorative Header Banner */}
          <div className="bg-gradient-to-br from-brand-green-900 via-brand-green-950 to-brand-green-950 p-8 text-white text-center space-y-4 relative">
            <div className="absolute top-4 right-4 text-brand-gold-500/10">
              <Key className="w-32 h-32 transform -rotate-45" />
            </div>
            <div className="mx-auto h-16 w-16 bg-brand-gold-500/10 rounded-full flex items-center justify-center border border-brand-gold-500/30">
              <User className="w-8 h-8 text-brand-gold-400" />
            </div>
            <div className="space-y-1 relative z-10">
              <h3 className="text-2xl font-extrabold text-white">بوابة عملاء مكتب الوطن العقاري</h3>
              <p className="text-xs text-brand-gold-100/90 max-w-md mx-auto">
                يسعدنا خدمتك عبر بوابتنا الموحدة. سجّل دخولك لتتمكن من تقديم طلبات التوثيق ومتابعة صفقاتك العقارية ومواعيد المعاينة بشكل منظم ومحمي.
              </p>
            </div>
          </div>

          {/* Login choices */}
          <div className="p-6 sm:p-8 space-y-8">
            
            {errorMsg && (
              <div className="p-4 bg-red-50 text-red-700 text-xs font-bold rounded-xl border border-red-100 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-gray-100">
              
              {/* Option A: Quick Login with Phone */}
              <div className="space-y-4 pb-6 md:pb-0">
                <div className="flex items-center gap-2 justify-end text-brand-green-900 font-extrabold text-sm sm:text-base">
                  <span>الدخول السريع برقم جوال العميل</span>
                  <Phone className="w-4 h-4 text-brand-gold-500" />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  أدخل رقم جوالك لتسجيل الدخول الفوري. يتيح لك هذا الخيار الحفاظ على طلبات التوثيق، والمبايعات، وربط تواصلك مع الأستاذ ماجد سعود العميري وموظفي المبيعات مباشرة.
                </p>

                <form onSubmit={handlePhoneSubmit} className="space-y-3 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-600">رقم الجوال الخاص بك</label>
                    <input
                      type="tel"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="مثال: 0506953566"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-left font-sans font-bold"
                      dir="ltr"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-md transition duration-200"
                  >
                    دخول آمن كعميل مسجل 🟢
                  </button>
                </form>
              </div>

              {/* Option B: Guest Access without phone (بدونه لأيام) */}
              <div className="space-y-4 pt-6 md:pt-0 md:pr-8">
                <div className="flex items-center gap-2 justify-end text-brand-green-900 font-extrabold text-sm sm:text-base">
                  <span>الدخول الفوري كزائر بدون رقم جوال</span>
                  <Clock className="w-4 h-4 text-brand-gold-500" />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  تصفح فوري ومباشر! بموجب نظام مكتب الوطن العقاري، نمنحك تصريح دخول تجريبي بالكامل كزائر بدون رقم جوال <strong>صالح لعدة أيام</strong> لتصفح العقارات ومراجعة الأسعار بحرية تامة دون تسجيل.
                </p>

                <div className="bg-amber-50/50 p-3.5 rounded-xl border border-brand-gold-500/10 text-[11px] text-amber-800 leading-relaxed">
                  🛡️ <strong>فترة الدخول المجاني:</strong> يمنحك هذا الدخول صلاحية معاينة العقارات لمدة 3 أيام كاملة. يمكنك ترقية حسابك لاحقاً عند رغبتك بالتعاقد أو توثيق أي عقد إيجار رسمي.
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onLoginClient('guest')}
                    className="w-full py-3 rounded-xl bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-green-950 font-extrabold text-xs sm:text-sm cursor-pointer shadow-md transition duration-200"
                  >
                    تفعيل دخول زائر (بدون رقم - مؤقت) ⏳
                  </button>
                </div>
              </div>

            </div>

            <div className="border-t border-gray-100 pt-4 text-center">
              <p className="text-[10px] text-gray-400">
                مكتب الوطن العقاري مرخص ومعتمد من الهيئة العامة للعقار. نضمن حماية وسرية كافة بياناتك.
              </p>
            </div>
          </div>
        </div>
      ) : (
        
        // 2. ACTIVE SESSION PORTAL
        <div className="space-y-8">
          
          {/* Main User Dashboard Welcome Card */}
          <div className="bg-gradient-to-r from-brand-green-900 to-brand-green-950 p-6 sm:p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-brand-gold-600/20 shadow-xl">
            <div className="space-y-2 text-center md:text-right">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-gold-400 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>بوابة عملاء مكتب الوطن العقاري المعتمد</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {clientUser.isGuest ? 'أهلاً بك زائرنا الكريم في الوطن' : `مرحباً بك عميلنا العزيز: ${clientUser.phone}`}
              </h3>
              
              <p className="text-xs text-gray-300 max-w-xl">
                {clientUser.isGuest 
                  ? 'أنت تتصفح الدليل الآن كزائر بدون رقم هاتف. هذا الدخول التجريبي صالح لمدة 3 أيام للبحث والمعاينة.'
                  : `أنت مسجل كعضو فعال برقم الجوال. حسابك آمن ومرتبط مباشرة بإدارة الأستاذ ماجد سعود العميري.`
                }
              </p>

              <div className="flex gap-4 text-[10px] text-brand-gold-100 pt-1 justify-center md:justify-start">
                <span>تاريخ الدخول: {clientUser.loginDate}</span>
                <span>•</span>
                <span>نوع الحساب: {clientUser.isGuest ? 'زائر تجريبي ⏳' : 'عميل دائم معتمد 👑'}</span>
              </div>
            </div>

            <button
              onClick={onLogoutClient}
              className="px-4 py-2 bg-red-600/90 hover:bg-red-700 rounded-xl text-white font-bold text-xs cursor-pointer transition shadow-lg self-center shrink-0"
            >
              تسجيل خروج العميل
            </button>
          </div>

          {/* Privacy Policy Banner - Explicitly requested by supervisor Mr. Majid Saud Al-Omairi */}
          <div className="bg-brand-blue-50 border border-brand-blue-500/20 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 text-right">
            <div className="h-10 w-10 bg-brand-blue-100 text-brand-blue-800 rounded-full flex items-center justify-center shrink-0 self-center sm:self-start">
              <ShieldCheck className="w-6 h-6 text-brand-blue-700" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h4 className="font-extrabold text-sm sm:text-base text-brand-blue-950 flex items-center gap-1.5 justify-end">
                <span>سياسة الخصوصية وسرية البيانات العقارية بمكتب الوطن 🛡️</span>
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                بموجب توجيهات وأنظمة مكتب الوطن للخدمات العقارية وتحت إشراف وإدارة **الأستاذ ماجد سعود العميري**، فإن جميع بيانات العملاء وأصحاب العقارات (بما في ذلك أرقام الهواتف، الهويات الوطنية، وعناوين التواصل الخاصة) مشفرة ومحفوظة بسرية تامة ولا تظهر مطلقاً في بوابة العملاء أو الصفحات العامة. الاطلاع عليها مقتصر بالكامل على **بوابة مشرف المنصة المعتمد** لحفظ حقوق المكتب وحقوق المتعاقدين بمهنية تامة.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-brand-blue-50 text-brand-blue-800 text-xs font-bold rounded-xl border border-brand-blue-100 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-brand-blue-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Quick Alert / Call-to-Action for Guest Users */}
          {clientUser.isGuest && (
            <div className="bg-amber-50 border border-brand-gold-500/20 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 justify-end text-brand-green-950 font-bold text-sm">
                <span>⚠️ ترقية حسابك كعميل مسجل (الدخول برقم الجوال)</span>
                <Clock className="w-5 h-5 text-brand-gold-600" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                هل ترغب في توثيق عقد إيجار موحد، أو تسجيل مواعيد المعاينة لتأجير/شراء أحد العقارات؟ سجّل رقم جوالك بلمحة واحدة هنا لتفعيل حساب العضوية الكاملة، والتمكن من حفظ طلباتك الدائمة مباشرة في النظام.
              </p>
              
              <form onSubmit={handleUpgradeSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md ml-auto">
                <input
                  type="tel"
                  required
                  value={upgradePhone}
                  onChange={(e) => setUpgradePhone(e.target.value)}
                  placeholder="أدخل رقم جوالك (مثال: 0506953566)"
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-xs font-bold text-left font-sans"
                  dir="ltr"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold text-xs rounded-xl cursor-pointer shadow-sm transition"
                >
                  ترقية وتسجيل الآن
                </button>
              </form>
            </div>
          )}

          {/* TWO PANEL DASHBOARD DETAILS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Right side: Client request lists (My contracts, inquiries, etc) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* List of my contract requests */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs bg-brand-green-50 text-brand-green-800 px-2.5 py-1 rounded-full font-bold">
                    {myContracts.length} طلبات عقود
                  </span>
                  <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base text-gray-900">
                    <span>طلبات توثيق عقود الإيجار والمبايعات الخاصة بي</span>
                    <FileText className="w-5 h-5 text-brand-gold-500" />
                  </div>
                </div>

                {clientUser.isGuest ? (
                  <div className="text-center py-8 text-gray-400 text-xs space-y-2">
                    <p>هذا الجزء يتطلب تسجيل رقم جوالك لعرض العقود الموثقة.</p>
                    <p className="text-[10px] text-gray-400">سجّل رقم جوالك أعلاه لربطه بعقود شبكة إيجار الوطنية.</p>
                  </div>
                ) : myContracts.length === 0 ? (
                  <div className="text-center py-8 space-y-3">
                    <p className="text-gray-500 text-xs">لا توجد عقود مسجلة برقم جوالك الحالي ({clientUser.phone}) بعد.</p>
                    <button
                      onClick={() => setActiveTab('documentation')}
                      className="text-[11px] bg-brand-gold-50 text-brand-gold-800 hover:bg-brand-gold-100 font-bold px-3 py-1.5 rounded-lg border border-brand-gold-500/20"
                    >
                      طلب توثيق عقد إيجار الآن 📝
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myContracts.map(cnt => (
                      <div key={cnt.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2.5 text-xs text-right">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            cnt.status === 'completed' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                          }`}>
                            {cnt.status === 'completed' ? 'موثق ومكتمل بالشبكة' : 'قيد المراجعة والتدقيق'}
                          </span>
                          <h5 className="font-bold text-gray-900">
                            {cnt.contractType === 'ejar' ? 'عقد إيجار موحد لشبكة إيجار' : 'وثيقة مبايعة وبيع وشراء عقار'}
                          </h5>
                        </div>
                        <p className="text-gray-600">العقار: {cnt.propertyDetails}</p>
                        <p className="font-bold text-brand-green-950 font-sans">القيمة: {cnt.price.toLocaleString()} ر.س</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* List of my inquiries and viewing schedules */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs bg-brand-green-50 text-brand-green-800 px-2.5 py-1 rounded-full font-bold">
                    {myInquiries.length} طلبات معاينة
                  </span>
                  <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base text-gray-900">
                    <span>طلبات معاينة العقارات وحجز المواعيد</span>
                    <ListTodo className="w-5 h-5 text-brand-gold-500" />
                  </div>
                </div>

                {clientUser.isGuest ? (
                  <div className="text-center py-8 text-gray-400 text-xs space-y-2">
                    <p>يتطلب تسجيل رقم الجوال لتتبع وحفظ مواعيد المعاينة المباشرة.</p>
                  </div>
                ) : myInquiries.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 text-xs">
                    لم تقم بحجز أي موعد معاينة أو تواصل حتى الآن. يمكنك الذهاب للدليل العقاري وحجز موعد لأي عقار معروض.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myInquiries.map(inq => (
                      <div key={inq.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2 text-xs text-right">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-1">
                          <span className="text-[10px] font-bold text-gray-400">{new Date(inq.createdAt).toLocaleDateString('ar-EG')}</span>
                          <span className="font-bold text-gray-800">بخصوص: {inq.propertyName || 'عقار عام'}</span>
                        </div>
                        <p className="text-gray-600 bg-white p-2 rounded-lg border border-gray-100 italic">"{inq.message}"</p>
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          inq.status === 'contacted' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                        }`}>
                          {inq.status === 'contacted' ? 'تم التواصل معك وجدولة المعاينة ✓' : 'بانتظار تواصل موظف المعاينة ⏳'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Left side: Client Portal Side actions & Admin Messages */}
            <div className="space-y-6">
              
              {/* Section 1: Official Board notifications from general manager Majid Saud */}
              <div className="bg-gradient-to-br from-brand-green-950 to-emerald-950 text-white rounded-3xl p-6 border border-brand-gold-500/20 shadow-lg space-y-4">
                <div className="flex items-center gap-2 justify-end text-brand-gold-400 font-bold text-sm border-b border-white/10 pb-3">
                  <span>تنبيهات الإدارة العامة للأستاذ ماجد العميري</span>
                  <ShieldCheck className="w-5 h-5 text-brand-gold-500" />
                </div>
                <div className="space-y-3 text-xs leading-relaxed text-gray-200">
                  <div className="space-y-1">
                    <p className="font-bold text-brand-gold-300">📌 شبكة إيجار الوطنية الموحدة:</p>
                    <p className="text-gray-300">يجب تزويد المكتب ببيانات صك ملكية العقار، ورقم الهوية الوطنية وسجل الأسرة لإصدار العقد الإلكتروني الموحد والمعتمد رسمياً بوزارة الإسكان.</p>
                  </div>
                  <div className="space-y-1 border-t border-white/5 pt-2">
                    <p className="font-bold text-brand-gold-300">📌 رسوم السعي ومتابعة المعاينات:</p>
                    <p className="text-gray-300">رسوم السعي القانونية هي 2.5% من قيمة الإيجار السنوي أو قيمة البيع والشراء الإجمالية، وهي مضمونة ومسجلة في النظام.</p>
                  </div>
                  <div className="space-y-1 border-t border-white/5 pt-2">
                    <p className="font-bold text-brand-gold-300">📞 الدعم والمساعدة المباشرة:</p>
                    <p className="text-gray-300">مستشارونا متاحون للتواصل معكم فورياً عبر تطبيق الواتساب لمساعدتكم في إنهاء الإجراءات القانونية والمالية بنجاح.</p>
                  </div>
                </div>
              </div>

              {/* Section 2: Shortcuts */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
                <h4 className="font-bold text-sm text-gray-900 border-r-2 border-brand-gold-500 pr-2">اختصارات سريعة</h4>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={() => setActiveTab('browse')}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition cursor-pointer text-right"
                  >
                    <span>الدليل العقاري والعروض المتاحة</span>
                    <Building2 className="w-4 h-4 text-brand-green-800" />
                  </button>
                  <button
                    onClick={() => setActiveTab('add-property')}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition cursor-pointer text-right"
                  >
                    <span>عرض أو تسجيل عقار جديد للتسويق</span>
                    <Building2 className="w-4 h-4 text-brand-green-800" />
                  </button>
                  <button
                    onClick={() => setActiveTab('documentation')}
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition cursor-pointer text-right"
                  >
                    <span>توثيق عقد إلكتروني موحد</span>
                    <FileText className="w-4 h-4 text-brand-green-800" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
