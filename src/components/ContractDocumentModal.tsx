import React from 'react';
import { X, Printer, ShieldCheck, FileText, Download, Calendar, User, MapPin, Award } from 'lucide-react';
import { ContractRequest } from '../types';

interface ContractDocumentModalProps {
  contract: ContractRequest;
  onClose: () => void;
  isAdmin?: boolean;
}

export default function ContractDocumentModal({ contract, onClose, isAdmin = false }: ContractDocumentModalProps) {
  const handlePrint = () => {
    window.print();
  };

  const isEjar = contract.contractType === 'ejar';
  const priceLabel = isEjar ? 'القيمة الإيجارية السنوية' : 'القيمة الإجمالية للعقار';
  const durationLabel = isEjar ? `${contract.durationMonths || 12} شهراً` : `${contract.durationMonths || 30} يوماً`;

  const maskPhone = (phone: string) => {
    if (isAdmin) return phone;
    if (!phone) return '05XXXXXXXX';
    const trimmed = phone.trim();
    if (trimmed.length >= 7) {
      return `${trimmed.slice(0, 4)}****${trimmed.slice(-2)} (محجوب لحفظ الحقوق 🔒)`;
    }
    return '05******** (محمي بموجب أنظمة المكتب 🔒)';
  };

  const maskId = (id: string) => {
    if (isAdmin) return id;
    if (!id) return '1XXXXXXXXX';
    const trimmed = id.trim();
    if (trimmed.length >= 6) {
      return `${trimmed.slice(0, 3)}*****${trimmed.slice(-2)} (محجوب لحفظ الحقوق 🔒)`;
    }
    return '1********* (محمي بموجب أنظمة المكتب 🔒)';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 print:bg-white">
      {/* Modal Container */}
      <div className="bg-slate-50 rounded-2xl max-w-4xl w-full flex flex-col overflow-hidden border border-gray-200 shadow-2xl relative my-8 print:my-0 print:border-none print:shadow-none print:rounded-none">
        
        {/* Header - Hidden on Print */}
        <div className="bg-brand-green-950 px-6 py-4 flex items-center justify-between text-white border-b border-brand-gold-500/20 print:hidden">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-brand-gold-500" />
            <h3 className="font-extrabold text-sm sm:text-base">معاينة وطباعة مستند العقد الرسمي</h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-green-950 font-bold text-xs rounded-lg flex items-center gap-1 cursor-pointer transition shadow"
            >
              <Printer className="w-4 h-4" />
              <span>طباعة المستند 🖨️</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 bg-white/10 hover:bg-white/25 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Contract Document Area */}
        <div className="p-8 sm:p-12 md:p-16 bg-white overflow-y-auto flex-grow text-right text-gray-800 font-serif leading-relaxed relative print:p-8 print:text-xs">
          
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
            <Award className="w-[500px] h-[500px] text-brand-green-950" />
          </div>

          {/* Formal Letterhead */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-brand-green-950 pb-6 mb-8 gap-4 font-sans text-xs">
            <div className="text-center sm:text-right space-y-1">
              <h2 className="text-lg font-black text-brand-green-950">مكتب الوطن للخدمات العقارية</h2>
              <p className="text-[10px] text-gray-500 font-bold">تحت إشراف الموثق العقاري المعتمد</p>
              <p className="text-[10px] font-extrabold text-brand-gold-700">الأستاذ: ماجد سعود العميري</p>
              <p className="text-[9px] text-gray-400">رقم ترخيص الهيئة العامة للعقار: 12000034</p>
            </div>
            
            <div className="text-center space-y-1 flex flex-col items-center">
              <Award className="w-12 h-12 text-brand-green-900" />
              <span className="font-extrabold text-[10px] tracking-widest text-brand-green-950">عقد عقاري رسمي موثق</span>
              <span className="text-[9px] px-2 py-0.5 bg-brand-gold-100 text-brand-gold-800 font-bold rounded">رقم المعاملة: {contract.id}</span>
            </div>

            <div className="text-center sm:text-left text-gray-500 text-[10px] space-y-1 font-mono" dir="ltr">
              <p>DATE: {new Date(contract.createdAt).toLocaleDateString('en-US')}</p>
              <p>REF: {contract.id}</p>
              <p>STATUS: OFFICIALLY SEALED</p>
            </div>
          </div>

          {/* Document Title */}
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-2xl font-black text-brand-green-950 underline decoration-brand-gold-500 decoration-2 underline-offset-8">
              {isEjar ? 'عقد إيجار عقاري موحد ومصدق' : 'وثيقة مبايعة وعقد بيع عقار نهائي'}
            </h1>
            <p className="text-xs text-gray-500 font-sans">تم صياغته وإعداده وتوثيقه قانونياً بموجب الأنظمة العقارية للمملكة العربية السعودية</p>
          </div>

          {/* Preamble */}
          <div className="space-y-4 text-xs sm:text-sm font-serif">
            <p className="font-bold text-gray-900">
              الحمد لله وحده والصلاة والسلام على من لا نبي بعده، وبعد:
            </p>
            <p className="text-justify leading-relaxed text-gray-700 indent-8">
              بموجب هذا المستند والمصادقة المعتمدة من الهيئة العامة للعقار ومكتب الوطن للخدمات العقارية، تم إبرام هذا العقد والاتفاق التام بالتراضي والقبول النافي لكل جهالة في تاريخ <strong className="text-gray-900 font-sans">{contract.startDate || new Date().toISOString().split('T')[0]}</strong> بين كل من أطراف التعاقد المدرجين أدناه:
            </p>
          </div>

          {/* Parties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 font-sans text-xs">
            {/* First Party (Landlord / Seller) */}
            <div className="border border-brand-green-950/20 rounded-xl p-4 bg-slate-50/50 space-y-3 relative">
              <div className="absolute top-2 left-2 text-brand-gold-600">
                <User className="w-4 h-4" />
              </div>
              <h4 className="font-black text-brand-green-950 border-b border-brand-green-950/10 pb-1.5 text-sm">
                الطرف الأول: {isEjar ? 'المؤجر (صاحب العين)' : 'البائع (المالك الحالي)'}
              </h4>
              <div className="space-y-1.5 text-right text-gray-700">
                <p><span className="text-gray-500">الاسم الكامل:</span> <strong className="text-gray-900">{contract.firstPartyName}</strong></p>
                <p><span className="text-gray-500">رقم الهوية الوطنية:</span> <strong className="text-gray-900 font-sans">{maskId(contract.firstPartyId)}</strong></p>
                <p><span className="text-gray-500">رقم جوال أبشر:</span> <strong className="text-gray-900 font-sans">{maskPhone(contract.firstPartyPhone)}</strong></p>
                <p><span className="text-gray-500">الصفة القانونية:</span> <strong className="text-brand-green-900 font-bold">أصيل / مالك العقار</strong></p>
              </div>
            </div>

            {/* Second Party (Tenant / Buyer) */}
            <div className="border border-brand-green-950/20 rounded-xl p-4 bg-slate-50/50 space-y-3 relative">
              <div className="absolute top-2 left-2 text-brand-gold-600">
                <User className="w-4 h-4" />
              </div>
              <h4 className="font-black text-brand-green-950 border-b border-brand-green-950/10 pb-1.5 text-sm">
                الطرف الثاني: {isEjar ? 'المستأجر (المنتفع بالعين)' : 'المشتري (المالك الجديد)'}
              </h4>
              <div className="space-y-1.5 text-right text-gray-700">
                <p><span className="text-gray-500">الاسم الكامل:</span> <strong className="text-gray-900">{contract.secondPartyName}</strong></p>
                <p><span className="text-gray-500">رقم الهوية الوطنية:</span> <strong className="text-gray-900 font-sans">{maskId(contract.secondPartyId)}</strong></p>
                <p><span className="text-gray-500">رقم جوال أبشر:</span> <strong className="text-gray-900 font-sans">{maskPhone(contract.secondPartyPhone)}</strong></p>
                <p><span className="text-gray-500">الصفة القانونية:</span> <strong className="text-brand-green-900 font-bold">{isEjar ? 'المستأجر المنتفع' : 'المشتري النهائي'}</strong></p>
              </div>
            </div>
          </div>

          {/* Section 2: Property Description */}
          <div className="space-y-3 font-sans text-xs border border-gray-200 rounded-xl p-4 my-6">
            <h4 className="font-black text-brand-green-950 border-b border-gray-100 pb-1.5 flex items-center justify-end gap-1 text-sm">
              <span>البند الأول: موضوع التعاقد وبيانات العين العقارية</span>
              <MapPin className="w-4 h-4 text-brand-gold-500" />
            </h4>
            <p className="text-gray-700 leading-relaxed text-justify">
              أقر الطرف الأول بالتزامه التام بتسليم وتمليك أو تمكين الطرف الثاني من الانتفاع الكامل بالعين العقارية الموصوفة بالوصف الآتي:
            </p>
            <div className="p-3 bg-gray-50 rounded-lg text-brand-green-950 font-bold border border-gray-100">
              {contract.propertyDetails}
            </div>
            <p className="text-[10px] text-gray-400">
              * يشمل هذا الوصف كافة التوابع والمرافق والعدادات الخاصة بالعين العقارية المتفق عليها بين الطرفين.
            </p>
          </div>

          {/* Section 3: Financial Details */}
          <div className="space-y-3 font-sans text-xs border border-gray-200 rounded-xl p-4 my-6">
            <h4 className="font-black text-brand-green-950 border-b border-gray-100 pb-1.5 text-sm">
              البند الثاني: المقابل المالي، الرسوم، والمدد الزمنية
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] text-gray-500 font-bold block mb-1">{priceLabel}</span>
                <strong className="text-sm font-black text-brand-green-950 font-sans">
                  {contract.price.toLocaleString()} ر.س
                </strong>
                <span className="text-[10px] text-gray-400 block font-bold">ريال سعودي فقط لا غير</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] text-gray-500 font-bold block mb-1">مدة التعاقد وسريان العقد</span>
                <strong className="text-sm font-black text-brand-green-950 font-sans">
                  {durationLabel}
                </strong>
                <span className="text-[10px] text-gray-400 block font-bold">تبدأ من تاريخ السريان المحدد</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-[10px] text-gray-500 font-bold block mb-1">تاريخ سريان الاتفاقية</span>
                <strong className="text-sm font-black text-brand-green-950 font-sans">
                  {contract.startDate || new Date().toISOString().split('T')[0]}
                </strong>
                <span className="text-[10px] text-gray-400 block font-bold">تاريخ الاعتماد والمطابقة</span>
              </div>
            </div>
          </div>

          {/* Section 4: Special Conditions */}
          <div className="space-y-3 font-sans text-xs border border-gray-200 rounded-xl p-4 my-6">
            <h4 className="font-black text-brand-green-950 border-b border-gray-100 pb-1.5 text-sm">
              البند الثالث: الشروط الخاصة والإضافية والالتزامات المتبادلة
            </h4>
            <p className="text-gray-700 leading-relaxed text-justify">
              اتفق الطرفان على الالتزام الكامل بكافة الشروط المذكورة أدناه والتي تعتبر جزءاً لا يتجزأ من ثبوت هذا العقد:
            </p>
            <div className="p-3 bg-gray-50 rounded-lg text-gray-700 leading-relaxed border border-gray-100 min-h-[50px] whitespace-pre-wrap">
              {contract.notes || 'لا توجد شروط خاصة إضافية مسجلة. يطبق النموذج الموحد المعتمد من وزارة الإسكان وشبكة إيجار الوطنية.'}
            </div>
          </div>

          {/* Signature and Seals Area */}
          <div className="mt-12 pt-8 border-t-2 border-brand-green-950 font-sans text-xs space-y-6">
            <p className="text-center font-bold text-gray-900">وعلى ذلك جرى التوقيع والاتفاق والاعتماد النهائي بختم الموثق</p>
            
            <div className="grid grid-cols-3 gap-4 text-center items-center">
              {/* Party 1 Sign */}
              <div className="space-y-1.5">
                <h5 className="font-bold text-gray-600">توقيع الطرف الأول</h5>
                <p className="text-[11px] font-extrabold text-brand-green-950">{contract.firstPartyName}</p>
                <div className="h-10 border-b border-gray-300 w-2/3 mx-auto flex items-end justify-center">
                  <span className="text-[10px] text-gray-400 italic">تم اعتماده رقمياً عبر نفاذ</span>
                </div>
              </div>

              {/* Office Seal */}
              <div className="flex flex-col items-center space-y-1 relative">
                <div className="w-24 h-24 rounded-full border-4 border-brand-green-900 flex flex-col items-center justify-center p-1 relative bg-white/50 transform rotate-6 shadow-sm">
                  <span className="text-[8px] font-black text-brand-green-950 text-center uppercase tracking-tighter">مكتب الوطن العقاري</span>
                  <div className="w-16 h-[2px] bg-brand-gold-500 my-0.5"></div>
                  <ShieldCheck className="w-5 h-5 text-brand-gold-600" />
                  <span className="text-[8px] font-black text-brand-gold-700 text-center">الأستاذ ماجد سعود</span>
                  <span className="text-[6px] text-gray-400 font-mono">ID: {contract.id}</span>
                </div>
                <span className="text-[9px] text-brand-green-900 font-extrabold">ختم وتصديق مكتب الموثق</span>
              </div>

              {/* Party 2 Sign */}
              <div className="space-y-1.5">
                <h5 className="font-bold text-gray-600">توقيع الطرف الثاني</h5>
                <p className="text-[11px] font-extrabold text-brand-green-950">{contract.secondPartyName}</p>
                <div className="h-10 border-b border-gray-300 w-2/3 mx-auto flex items-end justify-center">
                  <span className="text-[10px] text-gray-400 italic">تم اعتماده رقمياً عبر نفاذ</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of Printable Sheet */}
          <div className="mt-12 text-center text-[10px] text-gray-400 font-sans border-t border-gray-100 pt-4 print:mt-6">
            <p>مكتب الوطن للخدمات العقارية - الرياض، المملكة العربية السعودية</p>
            <p className="font-mono">https://alwatan-realestate.sa | INFO@ALWATAN-REALESTATE.SA | TEL: 920002341</p>
          </div>

        </div>

        {/* Footer - Hidden on Print */}
        <div className="bg-gray-100 px-6 py-4 flex items-center justify-between text-xs text-gray-500 border-t border-gray-200 print:hidden">
          <span>مستند عقد مبدئي تم توليده تلقائياً من مكتب الوطن العقاري.</span>
          <button
            onClick={handlePrint}
            className="px-5 py-2 bg-brand-green-900 hover:bg-brand-green-950 text-white font-extrabold rounded-lg flex items-center gap-1.5 cursor-pointer transition shadow"
          >
            <Printer className="w-4 h-4 text-brand-gold-400" />
            <span>تحميل أو طباعة العقد</span>
          </button>
        </div>

      </div>
    </div>
  );
}
