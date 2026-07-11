import React, { useState } from 'react';
import { Property, ContractRequest, Inquiry, ContractStatus } from './types';
import { INITIAL_PROPERTIES, INITIAL_CONTRACTS, INITIAL_INQUIRIES } from './data';
import Navbar from './components/Navbar';
import HomeTab from './components/HomeTab';
import BrowseTab from './components/BrowseTab';
import AddPropertyTab from './components/AddPropertyTab';
import DocumentationTab from './components/DocumentationTab';
import AdminTab from './components/AdminTab';
import ClientPortalTab from './components/ClientPortalTab';
import SaudiAIAssistant from './components/SaudiAIAssistant';
import { Shield, Phone, MapPin, Mail, Clock, HelpCircle, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Master Active Tab state
  const [activeTab, setActiveTab] = useState<'home' | 'browse' | 'add-property' | 'documentation' | 'client-portal' | 'admin'>('home');

  // Master Client login state
  const [clientPhone, setClientPhone] = useState<string>(() => {
    return localStorage.getItem('alwatan_client_phone') || '';
  });

  // Master Admin verification state
  const [isAdminVerified, setIsAdminVerified] = useState<boolean>(() => {
    return localStorage.getItem('alwatan_admin_verified') === 'true';
  });

  // Master Lists loaded with localStorage caching
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('alwatan_properties');
    return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
  });

  const [contracts, setContracts] = useState<ContractRequest[]>(() => {
    const saved = localStorage.getItem('alwatan_contracts');
    return saved ? JSON.parse(saved) : INITIAL_CONTRACTS;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('alwatan_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  // State update helpers (updating state and writing to localStorage instantly)
  const handleAddProperty = (newProp: Property) => {
    const updated = [newProp, ...properties];
    setProperties(updated);
    localStorage.setItem('alwatan_properties', JSON.stringify(updated));
  };

  const handleUpdatePropertyApproval = (id: string, isApproved: boolean) => {
    const updated = properties.map(p => p.id === id ? { ...p, isApproved } : p);
    setProperties(updated);
    localStorage.setItem('alwatan_properties', JSON.stringify(updated));
  };

  const handleDeleteProperty = (id: string) => {
    const updated = properties.filter(p => p.id !== id);
    setProperties(updated);
    localStorage.setItem('alwatan_properties', JSON.stringify(updated));
  };

  const handleAddContract = (newContract: ContractRequest) => {
    const updated = [newContract, ...contracts];
    setContracts(updated);
    localStorage.setItem('alwatan_contracts', JSON.stringify(updated));
  };

  const handleUpdateContractStatus = (id: string, status: ContractStatus) => {
    const updated = contracts.map(c => c.id === id ? { ...c, status } : c);
    setContracts(updated);
    localStorage.setItem('alwatan_contracts', JSON.stringify(updated));
  };

  const handleAddInquiry = (newInq: Inquiry) => {
    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('alwatan_inquiries', JSON.stringify(updated));
  };

  const handleUpdateInquiryStatus = (id: string, status: 'unread' | 'contacted') => {
    const updated = inquiries.map(i => i.id === id ? { ...i, status } : i);
    setInquiries(updated);
    localStorage.setItem('alwatan_inquiries', JSON.stringify(updated));
  };

  const handleLoginAdmin = () => {
    setIsAdminVerified(true);
    localStorage.setItem('alwatan_admin_verified', 'true');
  };

  const handleLogoutAdmin = () => {
    setIsAdminVerified(false);
    localStorage.setItem('alwatan_admin_verified', 'false');
  };

  const handleLoginClient = (phone: string) => {
    setClientPhone(phone);
    localStorage.setItem('alwatan_client_phone', phone);
  };

  const handleLogoutClient = () => {
    setClientPhone('');
    localStorage.removeItem('alwatan_client_phone');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between selection:bg-brand-gold-100 selection:text-brand-gold-800">
      
      {/* Header and navigation bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isAdminVerified={isAdminVerified}
        onLogoutAdmin={handleLogoutAdmin}
        clientPhone={clientPhone}
        onLogoutClient={handleLogoutClient}
      />

      {/* Main Content Area Container with slide animations */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'home' && (
              <HomeTab 
                setActiveTab={setActiveTab} 
                propertiesCount={properties.filter(p => p.isApproved).length}
                contractsCount={contracts.length}
              />
            )}

            {activeTab === 'browse' && (
              <BrowseTab 
                properties={properties} 
                onAddInquiry={handleAddInquiry} 
              />
            )}

            {activeTab === 'add-property' && (
              <AddPropertyTab 
                onAddProperty={handleAddProperty} 
              />
            )}

            {activeTab === 'documentation' && (
              <DocumentationTab 
                onAddContract={handleAddContract} 
              />
            )}

            {activeTab === 'client-portal' && (
              <ClientPortalTab
                properties={properties}
                contracts={contracts}
                inquiries={inquiries}
                clientPhone={clientPhone}
                onLoginClient={handleLoginClient}
                onLogoutClient={handleLogoutClient}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'admin' && (
              <AdminTab 
                properties={properties}
                contracts={contracts}
                inquiries={inquiries}
                isAdminVerified={isAdminVerified}
                onLoginAdmin={handleLoginAdmin}
                onLogoutAdmin={handleLogoutAdmin}
                onUpdatePropertyApproval={handleUpdatePropertyApproval}
                onDeleteProperty={handleDeleteProperty}
                onUpdateContractStatus={handleUpdateContractStatus}
                onUpdateInquiryStatus={handleUpdateInquiryStatus}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer with high status styling */}
      <footer className="bg-brand-green-950 text-white border-t border-brand-gold-600/30 font-sans mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-right">
            
            {/* Col 1: Brand Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-brand-gold-500 flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-green-950">الوطن</span>
                </div>
                <h5 className="font-extrabold text-base text-white">مكتب الوطن للخدمات العقارية</h5>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                مكتب عقاري رائد ومرخص يسخر الحلول الرقمية لتيسير عمليات البيع، الشراء، الإيجار وتوثيق العقود الرسمية الموحدة في المملكة العربية السعودية.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-brand-green-900 border border-brand-gold-600/20 text-brand-gold-100 text-[10px] font-bold">
                <Shield className="w-3.5 h-3.5 text-brand-gold-500" />
                <span>إدارة وإشراف: الأستاذ ماجد سعود العميري</span>
              </div>
            </div>

            {/* Col 2: Services links */}
            <div className="space-y-3">
              <h5 className="font-bold text-sm text-brand-gold-500 border-r-2 border-brand-gold-500 pr-2">خدماتنا العقارية</h5>
              <ul className="space-y-2 text-xs text-gray-300">
                <li><button onClick={() => setActiveTab('browse')} className="hover:text-brand-gold-500 transition cursor-pointer">تأجير العقارات السكنية</button></li>
                <li><button onClick={() => setActiveTab('browse')} className="hover:text-brand-gold-500 transition cursor-pointer">بيع وشراء الأراضي والفلل</button></li>
                <li><button onClick={() => setActiveTab('browse')} className="hover:text-brand-gold-500 transition cursor-pointer">تسويق وتسجيل العمائر الاستثمارية</button></li>
                <li><button onClick={() => setActiveTab('documentation')} className="hover:text-brand-gold-500 transition cursor-pointer">توثيق عقود الإيجار الموحدة عبر إيجار</button></li>
              </ul>
            </div>

            {/* Col 3: Fast access */}
            <div className="space-y-3">
              <h5 className="font-bold text-sm text-brand-gold-500 border-r-2 border-brand-gold-500 pr-2">الوصول السريع</h5>
              <ul className="space-y-2 text-xs text-gray-300">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-brand-gold-500 transition cursor-pointer">الصفحة الرئيسية للمكتب</button></li>
                <li><button onClick={() => setActiveTab('browse')} className="hover:text-brand-gold-500 transition cursor-pointer">عرض الدليل العقاري المتاح</button></li>
                <li><button onClick={() => setActiveTab('add-property')} className="hover:text-brand-gold-500 transition cursor-pointer">تقديم عقار جديد للتسويق</button></li>
                <li><button onClick={() => setActiveTab('admin')} className="hover:text-brand-gold-500 transition cursor-pointer">بوابة الإشراف والمتابعة للمكتب</button></li>
              </ul>
            </div>

            {/* Col 4: Contacts info */}
            <div className="space-y-3">
              <h5 className="font-bold text-sm text-brand-gold-500 border-r-2 border-brand-gold-500 pr-2 text-right">التواصل السريع عبر الواتساب</h5>
              <div className="space-y-4 text-xs text-gray-300">
                <div className="space-y-2">
                  <p className="font-bold text-brand-gold-400 text-right text-[11px] mb-1">📞 خدمة العملاء والمبيعات (واتساب):</p>
                  <ul className="space-y-1.5">
                    <li>
                      <a href="https://wa.me/966506953566" target="_blank" rel="noreferrer" className="flex items-center gap-2 justify-end hover:text-emerald-400 transition cursor-pointer">
                        <span dir="ltr" className="font-mono bg-emerald-950/80 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 text-[11px]">0506953566</span>
                        <span>خدمة العملاء ١</span>
                      </a>
                    </li>
                    <li>
                      <a href="https://wa.me/966551683899" target="_blank" rel="noreferrer" className="flex items-center gap-2 justify-end hover:text-emerald-400 transition cursor-pointer">
                        <span dir="ltr" className="font-mono bg-emerald-950/80 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 text-[11px]">0551683899</span>
                        <span>خدمة العملاء ٢</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2.5 border-t border-brand-green-900/60">
                  <p className="font-bold text-brand-gold-400 text-right text-[11px] mb-1">👑 الإدارة العامة (أ. ماجد سعود):</p>
                  <ul className="space-y-1.5">
                    <li>
                      <a href="https://wa.me/966555614852" target="_blank" rel="noreferrer" className="flex items-center gap-2 justify-end hover:text-emerald-400 transition cursor-pointer">
                        <span dir="ltr" className="font-mono bg-emerald-950/80 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 text-[11px]">0555614852</span>
                        <span>المدير العام ١</span>
                      </a>
                    </li>
                    <li>
                      <a href="https://wa.me/966556907115" target="_blank" rel="noreferrer" className="flex items-center gap-2 justify-end hover:text-emerald-400 transition cursor-pointer">
                        <span dir="ltr" className="font-mono bg-emerald-950/80 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 text-[11px]">0556907115</span>
                        <span>المدير العام ٢</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-brand-green-900/60 text-right space-y-1">
                  <p className="text-[10px] text-gray-400 flex items-center gap-1 justify-end">
                    <span>المملكة العربية السعودية، الرياض</span>
                    <MapPin className="w-3.5 h-3.5 text-brand-gold-500" />
                  </p>
                  <p className="text-[10px] text-gray-400 flex items-center gap-1 justify-end">
                    <span>soedmajud@gmail.com</span>
                    <Mail className="w-3.5 h-3.5 text-brand-gold-500" />
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-brand-green-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p className="order-2 sm:order-1 text-center sm:text-right">
              جميع الحقوق محفوظة © ٢٠٢٦ مكتب الوطن للخدمات العقارية. تحت إدارة وإشراف الأستاذ ماجد سعود العميري.
            </p>
            <div className="order-1 sm:order-2 flex gap-4 text-brand-gold-100 font-bold">
              <span>ترخيص عقاري رقم: ١١٠٠٠٢٣٤٥</span>
              <span>•</span>
              <span>وسيط إيجار معتمد</span>
            </div>
          </div>
        </div>
      </footer>
      <SaudiAIAssistant />
    </div>
  );
}
