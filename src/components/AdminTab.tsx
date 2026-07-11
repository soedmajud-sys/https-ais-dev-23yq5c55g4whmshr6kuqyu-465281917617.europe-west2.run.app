import React, { useState } from 'react';
import { Property, ContractRequest, Inquiry, ContractStatus } from '../types';
import { ShieldCheck, Lock, CheckCircle2, ShieldAlert, FileText, Building, Mail, Phone, Calendar, User, Trash2, Check, RefreshCw, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminTabProps {
  properties: Property[];
  contracts: ContractRequest[];
  inquiries: Inquiry[];
  isAdminVerified: boolean;
  onLoginAdmin: () => void;
  onLogoutAdmin: () => void;
  onUpdatePropertyApproval: (id: string, isApproved: boolean) => void;
  onDeleteProperty: (id: string) => void;
  onUpdateContractStatus: (id: string, status: ContractStatus) => void;
  onUpdateInquiryStatus: (id: string, status: 'unread' | 'contacted') => void;
}

export default function AdminTab({
  properties,
  contracts,
  inquiries,
  isAdminVerified,
  onLoginAdmin,
  onLogoutAdmin,
  onUpdatePropertyApproval,
  onDeleteProperty,
  onUpdateContractStatus,
  onUpdateInquiryStatus
}: AdminTabProps) {
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [adminSection, setAdminSection] = useState<'contracts' | 'properties' | 'inquiries'>('contracts');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '0551600' || pin === '2026' || pin === '1234') {
      onLoginAdmin();
      setErrorMsg('');
    } else {
      setErrorMsg('الرمز السري المدخل غير صحيح. يرجى استخدام الرمز الخاص بالمدير العام 0551600 للمتابعة.');
    }
  };

  // Filter lists
  const pendingProperties = properties.filter(p => !p.isApproved);
  const activeProperties = properties.filter(p => p.isApproved);

  const getStatusBadgeClass = (status: ContractStatus) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'verified': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: ContractStatus) => {
    switch (status) {
      case 'pending': return 'قيد المراجعة الفنية';
      case 'verified': return 'تم مطابقة الهويات والوثائق';
      case 'completed': return 'موثق ومكتمل رسمياً';
      case 'rejected': return 'مرفوض لعدم مطابقة الشروط';
      default: return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* SECURITY ACCESS CHECK */}
      {!isAdminVerified ? (
        <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden text-right">
          <div className="bg-gradient-to-br from-brand-green-900 to-brand-green-950 p-6 text-white text-center space-y-3">
            <div className="mx-auto h-14 w-14 bg-brand-gold-500/10 rounded-full flex items-center justify-center border border-brand-gold-500/30">
              <Lock className="w-6 h-6 text-brand-gold-500" />
            </div>
            <div>
              <h4 className="text-xl font-bold">بوابة الإشراف والمتابعة</h4>
              <p className="text-xs text-brand-gold-100/80 mt-1">خاصة بالأستاذ ماجد سعود العميري وموظفي المكتب المعنيين</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 block">الرمز السري للإدارة (PIN)</label>
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="أدخل رمز المرور"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-center tracking-widest text-sm font-sans"
                />
                <p className="text-[10px] text-gray-500 text-center font-bold">رمز المدير العام المعتمد: <span className="text-brand-gold-600 font-mono text-xs">0551600</span></p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-green-800 to-brand-green-900 hover:from-brand-green-900 hover:to-brand-green-950 text-white font-extrabold text-xs sm:text-sm cursor-pointer shadow-lg transition duration-200"
              >
                تحقق ودخول لوحة التحكم
              </button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold">أو للتقييم والتجربة الفورية</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <button
              onClick={onLoginAdmin}
              className="w-full py-3 rounded-xl bg-brand-gold-50 hover:bg-brand-gold-100 text-brand-gold-800 border border-brand-gold-500/20 font-bold text-xs sm:text-sm cursor-pointer transition duration-200"
            >
              دخول سريع ومباشر بصفة "أ. ماجد العميري"
            </button>
          </div>
        </div>
      ) : (
        /* ADMIN INSIDE DASHBOARD PANEL */
        <div className="space-y-8 text-right">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-brand-green-900 to-brand-green-950 p-6 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-brand-gold-600/20 shadow-xl">
            <div className="space-y-1 text-center sm:text-right">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-brand-gold-500 text-brand-green-950 text-xs font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>المدير العام والمشرف المسؤول</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">لوحة تحكم الأستاذ ماجد سعود العميري</h3>
              <p className="text-xs text-brand-gold-100/80">إدارة طلبات التأجير والمبيعات وأرشفة العقود الموحدة في شبكة إيجار</p>
            </div>
            
            <button
              onClick={onLogoutAdmin}
              className="px-4 py-2 bg-red-600/90 hover:bg-red-700 rounded-lg text-white font-bold text-xs cursor-pointer transition"
            >
              تسجيل خروج الإشراف
            </button>
          </div>

          {/* Quick Statistics Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center space-y-1">
              <p className="text-xs font-bold text-gray-500">العقود والوثائق المعالجة</p>
              <p className="text-2xl font-extrabold text-brand-gold-700">{contracts.length}</p>
              <p className="text-[10px] text-gray-400">عقود إيجار ومبايعات</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center space-y-1">
              <p className="text-xs font-bold text-gray-500">إعلانات عقارية قيد التدقيق</p>
              <p className="text-2xl font-extrabold text-amber-600">{pendingProperties.length}</p>
              <p className="text-[10px] text-gray-400">تحتاج لاعتماد المالك والصكوك</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center space-y-1">
              <p className="text-xs font-bold text-gray-500">رسائل واستفسارات واردة</p>
              <p className="text-2xl font-extrabold text-emerald-600">{inquiries.filter(i => i.status === 'unread').length}</p>
              <p className="text-[10px] text-gray-400">طلبات معاينة لم تتم معالجتها</p>
            </div>
          </div>

          {/* Inner Admin Navigation Tabs */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'contracts', label: 'طلبات توثيق العقود والبيوع', icon: FileText, count: contracts.filter(c => c.status === 'pending').length },
              { id: 'properties', label: 'العقارات قيد الاعتماد', icon: Building, count: pendingProperties.length },
              { id: 'inquiries', label: 'استفسارات ومواعيد المعاينة', icon: Mail, count: inquiries.filter(i => i.status === 'unread').length }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = adminSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAdminSection(tab.id as any)}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 py-3 px-6 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-brand-green-800 text-brand-green-900'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span className="bg-red-500 text-white text-[10px] h-4 min-w-4 px-1 rounded-full flex items-center justify-center">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* SECTION 1: CONTRACT REQUESTS LIST */}
          {adminSection === 'contracts' && (
            <div className="space-y-4">
              {contracts.length === 0 ? (
                <p className="text-center text-gray-500 py-12 bg-white rounded-2xl border border-gray-100">لا تتوفر طلبات توثيق عقود حالية.</p>
              ) : (
                contracts.map(cnt => (
                  <div key={cnt.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4 hover:shadow-md transition">
                    {/* Header bar of contract item */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50 pb-3">
                      <div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadgeClass(cnt.status)}`}>
                          {getStatusText(cnt.status)}
                        </span>
                        <h4 className="text-sm font-bold text-gray-900 mt-1">
                          {cnt.contractType === 'ejar' ? 'عقد إيجار موحد لشبكة إيجار' : 'وثيقة مبايعة وبيع وشراء عقار'}
                        </h4>
                      </div>
                      <div className="text-right sm:text-left text-xs font-mono text-gray-400">
                        الرقم المرجعي: {cnt.id}
                      </div>
                    </div>

                    {/* Parties and financial info */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      {/* Party 1 */}
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                        <p className="text-gray-400 font-bold">الطرف الأول (المؤجر/البائع):</p>
                        <p className="font-extrabold text-gray-900">{cnt.firstPartyName}</p>
                        <p className="font-mono text-gray-500">الهوية: {cnt.firstPartyId}</p>
                        <p className="font-mono text-gray-500">الجوال: {cnt.firstPartyPhone}</p>
                      </div>

                      {/* Party 2 */}
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                        <p className="text-gray-400 font-bold">الطرف الثاني (المستأجر/المشتري):</p>
                        <p className="font-extrabold text-gray-900">{cnt.secondPartyName}</p>
                        <p className="font-mono text-gray-500">الهوية: {cnt.secondPartyId}</p>
                        <p className="font-mono text-gray-500">الجوال: {cnt.secondPartyPhone}</p>
                      </div>

                      {/* Financials & Property description */}
                      <div className="bg-brand-gold-50/40 p-3 rounded-xl border border-brand-gold-500/10 space-y-1">
                        <p className="text-brand-gold-700 font-bold">بيانات الصفقة والعقار:</p>
                        <p className="text-gray-900 font-bold line-clamp-1">{cnt.propertyDetails}</p>
                        <p className="font-extrabold text-brand-green-950">القيمة: {cnt.price.toLocaleString()} ر.س</p>
                        <p className="text-gray-500">البدء: {cnt.startDate} ({cnt.durationMonths || '12'} شهر)</p>
                      </div>
                    </div>

                    {cnt.notes && (
                      <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg border border-dashed border-gray-200">
                        <strong>شروط وملاحظات:</strong> {cnt.notes}
                      </p>
                    )}

                    {/* Management Action Buttons */}
                    <div className="flex flex-wrap gap-2 justify-start pt-2">
                      {cnt.status === 'pending' && (
                        <button
                          onClick={() => onUpdateContractStatus(cnt.id, 'verified')}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>اعتماد مطابقة الهويات والوثائق</span>
                        </button>
                      )}
                      
                      {(cnt.status === 'pending' || cnt.status === 'verified') && (
                        <button
                          onClick={() => onUpdateContractStatus(cnt.id, 'completed')}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>توثيق رسمي وإرسال لشبكة إيجار الوطنية</span>
                        </button>
                      )}

                      {cnt.status !== 'rejected' && cnt.status !== 'completed' && (
                        <button
                          onClick={() => onUpdateContractStatus(cnt.id, 'rejected')}
                          className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-lg cursor-pointer"
                        >
                          رفض الطلب لعدم الاكتمال
                        </button>
                      )}

                      {cnt.status === 'completed' && (
                        <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>عقد موثق ومعتمد بالشبكة الوطنية</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SECTION 2: PROPERTIES PENDING APPROVAL LIST */}
          {adminSection === 'properties' && (
            <div className="space-y-4">
              {pendingProperties.length === 0 ? (
                <div className="text-center text-gray-500 py-12 bg-white rounded-2xl border border-gray-100 space-y-2">
                  <p className="font-bold text-gray-700">لا توجد إعلانات عقارية جديدة قيد الانتظار.</p>
                  <p className="text-xs">جميع العقارات المقدمة تم تدقيقها ونشرها للجمهور بنجاح.</p>
                </div>
              ) : (
                pendingProperties.map(prop => (
                  <div key={prop.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col md:flex-row gap-5 hover:shadow-md transition">
                    <img 
                      src={prop.images[0]} 
                      alt="" 
                      referrerPolicy="no-referrer"
                      className="w-full md:w-40 h-28 rounded-xl object-cover shrink-0" 
                    />
                    <div className="flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            prop.type === 'rent' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                          }`}>
                            {prop.type === 'rent' ? 'إيجار سنوي' : 'بيع وشراء'}
                          </span>
                          <span className="text-xs font-bold text-gray-400">المالك المسؤول: {prop.ownerName} ({prop.ownerPhone})</span>
                        </div>
                        <h4 className="text-sm font-bold text-gray-900">{prop.title}</h4>
                        <p className="text-xs text-brand-gold-700 font-extrabold">{prop.price.toLocaleString()} ر.س</p>
                        <p className="text-xs text-gray-500 line-clamp-1">{prop.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdatePropertyApproval(prop.id, true)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>اعتماد الصكوك ونشر العقار</span>
                        </button>
                        <button
                          onClick={() => onDeleteProperty(prop.id)}
                          className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>حذف الطلب</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Show Approved properties optionally for manage/delete */}
              {activeProperties.length > 0 && (
                <div className="pt-8 space-y-4">
                  <h4 className="text-base font-bold text-gray-900">العقارات المنشورة والنشطة ({activeProperties.length})</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeProperties.map(prop => (
                      <div key={prop.id} className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex gap-3 items-center justify-between text-xs">
                        <div className="flex gap-2 items-center">
                          <img src={prop.images[0]} referrerPolicy="no-referrer" alt="" className="w-10 h-10 rounded object-cover shrink-0" />
                          <div>
                            <h5 className="font-bold text-gray-900 line-clamp-1">{prop.title}</h5>
                            <p className="font-bold text-brand-green-900">{prop.price.toLocaleString()} ر.س</p>
                          </div>
                        </div>
                        <button
                          onClick={() => onDeleteProperty(prop.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="حذف العقار"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION 3: INBOX INQUIRIES LIST */}
          {adminSection === 'inquiries' && (
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <p className="text-center text-gray-500 py-12 bg-white rounded-2xl border border-gray-100">لا توجد رسائل واردة حالياً.</p>
              ) : (
                inquiries.map(inq => (
                  <div key={inq.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3 hover:shadow-md transition">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-50 pb-2">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${inq.status === 'unread' ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`}></span>
                        <h4 className="text-sm font-bold text-gray-900">طلب تواصل واستفسار من: {inq.name}</h4>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">{new Date(inq.createdAt).toLocaleString('ar-EG')}</span>
                    </div>

                    <div className="text-xs text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-2">
                      {inq.propertyName && (
                        <p className="text-brand-gold-700 font-bold">بخصوص العقار: "{inq.propertyName}"</p>
                      )}
                      <p className="italic text-gray-600">"{inq.message}"</p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                      <a 
                        href={`tel:${inq.phone}`}
                        className="text-xs text-brand-green-800 font-bold font-mono flex items-center gap-1 hover:underline"
                        dir="ltr"
                      >
                        <Phone className="w-3.5 h-3.5 text-brand-gold-500" />
                        <span>{inq.phone}</span>
                      </a>

                      <div className="flex gap-2">
                        {inq.status === 'unread' ? (
                          <button
                            onClick={() => onUpdateInquiryStatus(inq.id, 'contacted')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer"
                          >
                            تحديد كـ (تم التواصل الهاتفي)
                          </button>
                        ) : (
                          <div className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            <span>تم التواصل وإنجاز الموعد</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
