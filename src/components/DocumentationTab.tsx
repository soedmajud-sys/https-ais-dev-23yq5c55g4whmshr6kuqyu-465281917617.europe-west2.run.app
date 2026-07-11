import React, { useState } from 'react';
import { ContractRequest, ContractRequestType } from '../types';
import { FileText, User, Users, MapPin, Calendar, FileCheck, CheckCircle2, AlertCircle, Sparkles, ChevronLeft, ChevronRight, FileSpreadsheet, ShieldAlert, Calculator, Eye, Percent, Info, Coins, Receipt } from 'lucide-react';
import { motion } from 'motion/react';
import ContractDocumentModal from './ContractDocumentModal';

interface DocumentationTabProps {
  onAddContract: (contract: ContractRequest) => void;
}

export default function DocumentationTab({ onAddContract }: DocumentationTabProps) {
  const [step, setStep] = useState(1);
  const [contractType, setContractType] = useState<ContractRequestType>('ejar');
  
  // Parties Info
  const [firstPartyName, setFirstPartyName] = useState('');
  const [firstPartyId, setFirstPartyId] = useState('');
  const [firstPartyPhone, setFirstPartyPhone] = useState('');
  
  const [secondPartyName, setSecondPartyName] = useState('');
  const [secondPartyId, setSecondPartyId] = useState('');
  const [secondPartyPhone, setSecondPartyPhone] = useState('');

  // Property & Financials
  const [propertyDetails, setPropertyDetails] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [startDate, setStartDate] = useState('');
  const [durationMonths, setDurationMonths] = useState<number | ''>(12);
  const [notes, setNotes] = useState('');
  
  // Interactive Property Type
  const [propertyType, setPropertyType] = useState<'residential' | 'commercial' | 'administrative'>('residential');
  
  // Preview Modal State
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Success State
  const [createdRequestId, setCreatedRequestId] = useState<string | null>(null);

  // Fee calculation logic
  const calculateFees = () => {
    const numericPrice = Number(price) || 0;
    const months = Number(durationMonths) || 12;

    let govFee = 0;
    let officeFee = 0;

    if (contractType === 'ejar') {
      if (propertyType === 'residential') {
        govFee = 125 * Math.ceil(months / 12);
        officeFee = 150;
      } else if (propertyType === 'commercial') {
        govFee = 200 * Math.ceil(months / 12);
        officeFee = 300;
      } else {
        govFee = 250 * Math.ceil(months / 12);
        officeFee = 250;
      }
    } else {
      govFee = 150; // Platforms approval fee
      // Office Fee: 0.1% of the sale price, min 300, max 2000
      officeFee = Math.max(300, Math.min(2000, Math.round(numericPrice * 0.001)));
    }

    const vat = Math.round(officeFee * 0.15);
    const total = govFee + officeFee + vat;

    return { govFee, officeFee, vat, total };
  };

  const fees = calculateFees();

  const handleNextStep = () => {
    // Basic validations
    if (step === 2) {
      if (!firstPartyName || !firstPartyId || !firstPartyPhone || !secondPartyName || !secondPartyId || !secondPartyPhone) {
        alert('الرجاء تعبئة جميع بيانات أطراف العقد قبل الانتقال للخطوة التالية');
        return;
      }
    }
    if (step === 3) {
      if (!propertyDetails || !price) {
        alert('الرجاء كتابة تفاصيل العقار وقيمة العقد');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const reqId = 'cnt-' + Date.now();
    const newContract: ContractRequest = {
      id: reqId,
      contractType,
      status: 'pending',
      firstPartyName,
      firstPartyId,
      firstPartyPhone,
      secondPartyName,
      secondPartyId,
      secondPartyPhone,
      propertyDetails: `${propertyDetails} [نوع العقار: ${propertyType === 'residential' ? 'سكني' : propertyType === 'commercial' ? 'تجاري' : 'إداري/أخرى'}]`,
      price: Number(price),
      startDate: startDate || new Date().toISOString().split('T')[0],
      durationMonths: durationMonths ? Number(durationMonths) : undefined,
      notes,
      createdAt: new Date().toISOString()
    };

    onAddContract(newContract);
    setCreatedRequestId(reqId);
  };

  const handleReset = () => {
    setStep(1);
    setContractType('ejar');
    setFirstPartyName('');
    setFirstPartyId('');
    setFirstPartyPhone('');
    setSecondPartyName('');
    setSecondPartyId('');
    setSecondPartyPhone('');
    setPropertyDetails('');
    setPrice('');
    setStartDate('');
    setDurationMonths(12);
    setNotes('');
    setPropertyType('residential');
    setCreatedRequestId(null);
  };

  // Build draft contract for live preview
  const draftContract: ContractRequest = {
    id: 'DRAFT-PREVIEW',
    contractType,
    status: 'pending',
    firstPartyName: firstPartyName || 'الطرف الأول (اسم تجريبي)',
    firstPartyId: firstPartyId || '1XXXXXXXXX',
    firstPartyPhone: firstPartyPhone || '05XXXXXXXX',
    secondPartyName: secondPartyName || 'الطرف الثاني (اسم تجريبي)',
    secondPartyId: secondPartyId || '1XXXXXXXXX',
    secondPartyPhone: secondPartyPhone || '05XXXXXXXX',
    propertyDetails: `${propertyDetails || 'تفاصيل وموقع العين'} [نوع العقار: ${propertyType === 'residential' ? 'سكني' : propertyType === 'commercial' ? 'تجاري' : 'إداري/أخرى'}]`,
    price: Number(price) || 0,
    startDate: startDate || new Date().toISOString().split('T')[0],
    durationMonths: durationMonths ? Number(durationMonths) : 12,
    notes: notes || 'شروط خاصة إضافية وفقاً للنموذج المعتمد.',
    createdAt: new Date().toISOString()
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center md:text-right space-y-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">توثيق العقود والوثائق العقارية</h3>
        <p className="text-gray-500 text-sm">بوابة الموثق المعتمد لتوثيق عقود الإيجار السكنية/التجارية ووثائق البيع والشراء</p>
      </div>

      {createdRequestId ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 sm:p-12 border border-brand-gold-100 shadow-2xl text-center space-y-6"
        >
          <div className="mx-auto h-20 w-20 bg-brand-gold-50 text-brand-gold-600 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="space-y-3">
            <h4 className="text-2xl font-bold text-gray-900">تم تقديم طلب التوثيق العقاري!</h4>
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto text-sm sm:text-base">
              تم إرسال تفاصيل المستندات بنجاح إلى النظام. طلبك الآن تحت الرمز المرجعي **{createdRequestId}** وهو قيد المراجعة والمطابقة المباشرة من قبل **الأستاذ ماجد سعود العميري**.
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="max-w-md mx-auto bg-gray-50 rounded-2xl p-5 text-right border border-gray-100 text-xs sm:text-sm space-y-2 font-sans">
            <p className="flex justify-between border-b border-gray-100 pb-1.5"><span className="text-gray-500">نوع الخدمة:</span> <strong className="text-brand-green-950">{contractType === 'ejar' ? 'عقد إيجار موحد (شبكة إيجار)' : 'وثيقة مبايعة وبيع عقار'}</strong></p>
            <p className="flex justify-between border-b border-gray-100 pb-1.5"><span className="text-gray-500">الطرف الأول:</span> <strong className="text-brand-green-950">{firstPartyName}</strong></p>
            <p className="flex justify-between border-b border-gray-100 pb-1.5"><span className="text-gray-500">الطرف الثاني:</span> <strong className="text-brand-green-950">{secondPartyName}</strong></p>
            <p className="flex justify-between border-b border-gray-100 pb-1.5"><span className="text-gray-500">قيمة العقد/البيع:</span> <strong className="text-brand-gold-700">{Number(price).toLocaleString()} ر.س</strong></p>
            <p className="flex justify-between text-brand-green-600 font-bold"><span className="text-gray-500">الحالة الحالية للطلب:</span> <span>قيد التدقيق والتحقق</span></p>
          </div>

          <p className="text-xs text-gray-400">
            سيصلك اتصال هاتفي من مكتب الوطن لتأكيد الرسوم وتثبيت عقد الإيجار في شبكة إيجار الوطنية لإرساله فوراً إلى حساباتكم في أبشر للاعتماد النهائي.
          </p>

          <div className="pt-4">
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 text-brand-green-950 font-extrabold rounded-xl hover:shadow-lg transition cursor-pointer"
            >
              تقديم طلب توثيق جديد
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          
          {/* Step Indicator Headers */}
          <div className="bg-gradient-to-r from-brand-green-900 to-brand-green-950 p-6 text-white border-b border-brand-gold-600/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-gold-100 bg-brand-gold-700/50 px-2.5 py-1 rounded-md">
                الخطوة {step} من 4
              </span>
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-bold">بوابة التوثيق الإلكتروني الموحد</h4>
                <FileText className="w-5 h-5 text-brand-gold-500" />
              </div>
            </div>

            {/* Graphic Timeline Steps */}
            <div className="mt-6 flex items-center justify-center gap-2 sm:gap-4">
              {[
                { s: 1, label: 'نوع الوثيقة' },
                { s: 2, label: 'أطراف التعاقد' },
                { s: 3, label: 'العقار والمالية' },
                { s: 4, label: 'شروط وتأكيد' }
              ].map((item) => (
                <div key={item.s} className="flex items-center gap-1.5 sm:gap-2">
                  <span className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                    step >= item.s ? 'bg-brand-gold-500 text-brand-green-950' : 'bg-brand-green-800 text-brand-green-300'
                  }`}>
                    {item.s}
                  </span>
                  <span className={`text-[10px] sm:text-xs font-bold hidden sm:inline ${step >= item.s ? 'text-white' : 'text-brand-green-300'}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10 text-right">
            {/* STEP 1: CHOOSE DOCUMENT TYPE */}
            {step === 1 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center sm:text-right">
                  <h4 className="text-lg font-bold text-gray-900">اختر نوع الخدمة العقارية المطلوبة للتوثيق</h4>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">تحديد نوع المستند العقاري بدقة يضمن اختيار النماذج المتوافقة قانونياً</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Option 1: Ejar Contract */}
                  <div
                    onClick={() => setContractType('ejar')}
                    className={`cursor-pointer border-2 rounded-2xl p-6 space-y-4 transition-all duration-300 relative ${
                      contractType === 'ejar'
                        ? 'border-brand-gold-500 bg-brand-gold-50/20'
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                        contractType === 'ejar' ? 'bg-brand-gold-500 border-brand-gold-600' : 'border-gray-300'
                      }`}>
                        {contractType === 'ejar' && <span className="h-2 w-2 rounded-full bg-brand-green-950"></span>}
                      </span>
                      <FileSpreadsheet className="w-8 h-8 text-brand-green-800" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-extrabold text-brand-green-950 text-base">توثيق عقد إيجار موحد</h5>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        توثيق إلكتروني فوري عبر منصة إيجار الوطنية (سكني أو تجاري) يعتبر سنداً تنفيذياً لدى محاكم التنفيذ بالمملكة.
                      </p>
                    </div>
                  </div>

                  {/* Option 2: Sale Doc */}
                  <div
                    onClick={() => setContractType('sale_doc')}
                    className={`cursor-pointer border-2 rounded-2xl p-6 space-y-4 transition-all duration-300 relative ${
                      contractType === 'sale_doc'
                        ? 'border-brand-gold-500 bg-brand-gold-50/20'
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                        contractType === 'sale_doc' ? 'bg-brand-gold-500 border-brand-gold-600' : 'border-gray-300'
                      }`}>
                        {contractType === 'sale_doc' && <span className="h-2 w-2 rounded-full bg-brand-green-950"></span>}
                      </span>
                      <FileCheck className="w-8 h-8 text-brand-gold-600" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-extrabold text-brand-green-950 text-base">توثيق وإعداد عقد بيع وشراء</h5>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        إعداد وصياغة وثيقة البيع والمبايعة لعقار بالكامل مع ضبط شروط الاستلام والمبالغ والعربون لإتمام الإفراغ العقاري بأمان.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-brand-green-50 rounded-xl p-4 border border-brand-green-100 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-brand-gold-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-brand-green-800 leading-relaxed">
                    جميع العقود الموثقة عبر مكتب الوطن يتم مراجعتها وصياغتها وتدقيقها بدقة بالغة بإشراف مباشر من **الأستاذ ماجد سعود العميري** لضمان خلوها من الأخطاء وثبات حجيتها القانونية.
                  </p>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PARTIES INFORMATION */}
            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">بيانات أطراف التعاقد والوثيقة</h4>
                
                {/* First Party (Landlord / Seller) */}
                <div className="space-y-4">
                  <h5 className="text-sm font-extrabold text-brand-green-800 flex items-center gap-1 justify-end">
                    <span>{contractType === 'ejar' ? 'الطرف الأول (المؤجر / مالك العقار)' : 'الطرف الأول (البائع / المالك)'}</span>
                    <User className="w-4 h-4 text-brand-gold-500" />
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">الاسم الكامل (صاحب الهوية)</label>
                      <input
                        type="text"
                        required
                        value={firstPartyName}
                        onChange={(e) => setFirstPartyName(e.target.value)}
                        placeholder="الاسم الثلاثي أو الشركة"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">رقم الهوية الوطنية / السجل</label>
                      <input
                        type="text"
                        required
                        value={firstPartyId}
                        onChange={(e) => setFirstPartyId(e.target.value)}
                        placeholder="1xxxxxxxxxx"
                        maxLength={10}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">رقم جوال أبشر المسجل</label>
                      <input
                        type="tel"
                        required
                        value={firstPartyPhone}
                        onChange={(e) => setFirstPartyPhone(e.target.value)}
                        placeholder="05xxxxxxxx"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                {/* Second Party (Tenant / Buyer) */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h5 className="text-sm font-extrabold text-brand-green-800 flex items-center gap-1 justify-end">
                    <span>{contractType === 'ejar' ? 'الطرف الثاني (المستأجر)' : 'الطرف الثاني (المشتري)'}</span>
                    <Users className="w-4 h-4 text-brand-gold-500" />
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">الاسم الكامل (صاحب الهوية)</label>
                      <input
                        type="text"
                        required
                        value={secondPartyName}
                        onChange={(e) => setSecondPartyName(e.target.value)}
                        placeholder="الاسم الثلاثي للمستأجر/المشتري"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">رقم الهوية الوطنية / السجل</label>
                      <input
                        type="text"
                        required
                        value={secondPartyId}
                        onChange={(e) => setSecondPartyId(e.target.value)}
                        placeholder="1xxxxxxxxxx"
                        maxLength={10}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">رقم جوال أبشر المسجل</label>
                      <input
                        type="tel"
                        required
                        value={secondPartyPhone}
                        onChange={(e) => setSecondPartyPhone(e.target.value)}
                        placeholder="05xxxxxxxx"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PROPERTY DETAILS & FINANCIALS */}
            {step === 3 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">بيانات وموقع العقار والمالية</h4>
                
                <div className="space-y-5">
                  {/* Property Type Selection */}
                  <div className="space-y-2 text-right">
                    <label className="text-xs font-bold text-gray-700 flex items-center gap-1 justify-end">
                      <span>تصنيف ونوع العقار لتوثيق العقد</span>
                      <Info className="w-3.5 h-3.5 text-brand-gold-500" />
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'residential', label: 'سكني 🏠' },
                        { value: 'commercial', label: 'تجاري 🏢' },
                        { value: 'administrative', label: 'إداري / مكتب 💼' }
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setPropertyType(opt.value as any)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center border ${
                            propertyType === opt.value
                              ? 'bg-brand-green-900 border-brand-green-950 text-white shadow-sm'
                              : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Property Details Description */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 flex items-center gap-1 justify-end">
                      <span>وصف تفصيلي للعقار المعني بالتوثيق</span>
                      <MapPin className="w-3.5 h-3.5 text-brand-gold-500" />
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={propertyDetails}
                      onChange={(e) => setPropertyDetails(e.target.value)}
                      placeholder="مثال: شقة رقم 15، عمارة الوطن، حي الملقا - الرياض. صك رقم: 41029384"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Price/Contract Value */}
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-bold">{contractType === 'ejar' ? 'قيمة الإيجار السنوي (ريال)' : 'قيمة البيع الإجمالية (ريال)'}</label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : '')}
                        placeholder="قيمة المبلغ بالريال"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left font-sans font-bold text-brand-green-950"
                        dir="ltr"
                      />
                    </div>

                    {/* Start Date */}
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-bold">تاريخ بدء العقد / سريان الاتفاقية</label>
                      <input
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left font-sans"
                        dir="ltr"
                      />
                    </div>

                    {/* Duration Months */}
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500 font-bold">{contractType === 'ejar' ? 'مدة الإيجار (بالأشهر)' : 'أقصى مدة لإتمام الإفراغ (بالأيام)'}</label>
                      <input
                        type="number"
                        required
                        value={durationMonths}
                        onChange={(e) => setDurationMonths(e.target.value ? Number(e.target.value) : '')}
                        placeholder={contractType === 'ejar' ? '12 شهراً' : '30 يوماً'}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-left font-sans"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  {/* Live Interactive Fee Calculator Panel */}
                  <div className="bg-gradient-to-br from-brand-green-950/5 to-emerald-950/10 rounded-2xl border border-brand-green-950/15 p-4 sm:p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-brand-green-950/10 pb-2">
                      <div className="flex items-center gap-1.5 text-brand-green-950 font-extrabold text-xs sm:text-sm">
                        <Calculator className="w-4 h-4 text-brand-gold-600" />
                        <span>حاسبة الرسوم الفورية لتوثيق العقود والبيوع 🖩</span>
                      </div>
                      <span className="text-[10px] bg-brand-gold-100 text-brand-gold-800 font-extrabold px-2.5 py-0.5 rounded-full animate-pulse">
                        تحديث مباشر تلقائي
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-right">
                      <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-1 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-bold block">رسوم المنصة الحكومية</span>
                        <strong className="text-xs sm:text-sm font-extrabold text-gray-800 font-sans">{fees.govFee} ر.س</strong>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-1 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-bold block">أتعاب صياغة مكتب الوطن</span>
                        <strong className="text-xs sm:text-sm font-extrabold text-gray-800 font-sans">{fees.officeFee} ر.س</strong>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-1 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-bold block">ضريبة القيمة المضافة (15%)</span>
                        <strong className="text-xs sm:text-sm font-extrabold text-gray-800 font-sans">{fees.vat} ر.س</strong>
                      </div>

                      <div className="bg-brand-green-900 text-white p-3 rounded-xl border border-brand-green-950 space-y-1 col-span-2 sm:col-span-1 shadow-md">
                        <span className="text-[10px] text-brand-gold-300 font-bold block">الإجمالي الكلي شامل الضريبة</span>
                        <strong className="text-sm sm:text-base font-black text-brand-gold-400 font-sans">{fees.total} ر.س</strong>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-500 leading-relaxed space-y-1">
                      <p>💡 يتم إصدار الفاتورة والمطالبة المالية بشكل رسمي بعد المراجعة والاعتماد.</p>
                      {contractType === 'sale_doc' && (
                        <p className="text-amber-700 font-bold">⚠️ رسوم صياغة المبايعة تحتسب بنسبة 0.1% من قيمة العقار الإجمالية بحد أدنى 300 ريال وأقصى 2,000 ريال لضمان صياغة قانونية رفيعة المستوى.</p>
                      )}
                    </div>
                  </div>

                  {/* Live Draft Preview Action Card */}
                  <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-right">
                      <h5 className="text-xs font-bold text-emerald-900 flex items-center gap-1 justify-end">
                        <span>معاينة مسودة العقد المبدئية 📄</span>
                        <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      </h5>
                      <p className="text-[10px] text-emerald-700 leading-relaxed">
                        تسمح لك بمعاينة شكل ومحتوى المستند والتحقق من صياغته القانونية وطباعته أو حفظه كمستند PDF تجريبي.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPreviewOpen(true)}
                      className="w-full sm:w-auto px-4 py-2.5 bg-brand-green-900 hover:bg-brand-green-950 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition shadow-sm active:scale-95"
                    >
                      <Eye className="w-4 h-4 text-brand-gold-400" />
                      <span>معاينة وطباعة المسودة 👁️</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

            {/* STEP 4: NOTES AND SPECIAL CONDITIONS */}
            {step === 4 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">شروط إضافية وإقرار بصحة البيانات</h4>
                
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">شروط أو ملاحظات خاصة ترغب بإضافتها في بند الشروط الإضافية بالوثيقة</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="مثال: يلتزم المستأجر بدفع رسوم استهلاك الكهرباء والمياه بانتظام، أو يلتزم المشتري بدفع ضريبة التصرفات العقارية..."
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs leading-relaxed"
                    />
                  </div>

                  {/* Summary of Fees in Step 4 */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-3">
                    <h5 className="text-xs font-bold text-brand-green-950 border-r-2 border-brand-gold-500 pr-1.5">ملخص الرسوم المستحقة للتوثيق</h5>
                    <div className="flex justify-between items-center text-xs text-gray-700">
                      <span>إجمالي رسوم التوثيق والمصادقة المباشرة:</span>
                      <strong className="text-brand-green-950 font-sans">{fees.total} ر.س <span className="text-[10px] text-gray-400 font-bold">(شاملة الضريبة)</span></strong>
                    </div>
                  </div>

                  {/* Pre-submission Preview Prompt */}
                  <div className="p-4 bg-emerald-50/75 rounded-xl border border-emerald-500/10 flex items-center justify-between gap-3 text-xs">
                    <span className="text-[11px] text-emerald-800">تأكد من صياغة العقد بالكامل بمعاينته الآن قبل الإرسال النهائي للمدير العام:</span>
                    <button
                      type="button"
                      onClick={() => setIsPreviewOpen(true)}
                      className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-xs cursor-pointer transition flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-brand-gold-400" />
                      <span>معاينة أخيرة 👁️</span>
                    </button>
                  </div>

                  {/* Warning disclaimer */}
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h5 className="text-xs font-bold text-amber-900">تعهد وإقرار قانوني</h5>
                      <p className="text-[10px] sm:text-xs text-amber-800 leading-relaxed">
                        يقر الطرفان بصحة البيانات المدخلة وبأحقية مكتب الوطن للخدمات العقارية بالاطلاع والمراجعة والرفع للنظام الرسمي لشبكة إيجار الوطنية، وبأن الهويات المسجلة صحيحة ومطابقة للثبوتيات الرسمية.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons for Form Wizard */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-900 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer flex items-center gap-1.5"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السابق</span>
                </button>
              ) : (
                <div></div>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold text-xs rounded-xl transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 hover:from-brand-gold-600 hover:to-brand-gold-700 text-brand-green-950 font-extrabold text-sm rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>تقديم طلب التوثيق الرسمي</span>
                  <FileSpreadsheet className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contract print preview document modal */}
      {isPreviewOpen && (
        <ContractDocumentModal
          contract={draftContract}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </div>
  );
}
