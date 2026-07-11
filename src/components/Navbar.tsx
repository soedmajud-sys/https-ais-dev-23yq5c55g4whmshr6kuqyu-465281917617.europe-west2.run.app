import React, { useState } from 'react';
import { Home, Building2, PlusCircle, FileText, ShieldCheck, Menu, X, User } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  isAdminVerified: boolean;
  onLogoutAdmin: () => void;
  clientPhone?: string;
  onLogoutClient?: () => void;
}

export default function Navbar({ activeTab, setActiveTab, isAdminVerified, onLogoutAdmin, clientPhone, onLogoutClient }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'browse', label: 'تصفح العقارات', icon: Building2 },
    { id: 'add-property', label: 'أضف عقارك', icon: PlusCircle },
    { id: 'documentation', label: 'توثيق العقود', icon: FileText },
    { id: 'client-portal', label: 'بوابة العملاء 🔑', icon: User },
    { id: 'admin', label: 'منصة الإشراف 👑', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-green-900 text-white shadow-xl border-b border-brand-gold-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Right side: Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-gold-500 to-brand-gold-700 flex items-center justify-center shadow-lg border border-brand-gold-100/20">
              <span className="text-xl font-bold text-brand-green-900 font-sans">الوطن</span>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white font-sans flex items-center gap-2">
                مكتب الوطن <span className="text-brand-gold-100 text-sm font-medium bg-brand-gold-700/50 px-2 py-0.5 rounded-md border border-brand-gold-600/30">للخدمات العقارية</span>
              </h1>
              <p className="text-xs text-brand-gold-100/80 font-sans mt-0.5">
                بإشراف وإدارة الأستاذ ماجد سعود العميري
              </p>
            </div>
          </div>

          {/* Center: Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-reverse space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 font-sans cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-gold-600 to-brand-gold-700 text-white shadow-md shadow-brand-gold-700/20 transform scale-[1.03]'
                      : 'text-gray-100 hover:bg-brand-green-800 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-green-900' : 'text-brand-gold-100/80'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Left side: Supervisor Badge / Quick Access */}
          <div className="hidden sm:flex items-center gap-3">
            {clientPhone && (
              <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 px-3 py-1.5 rounded-lg">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-bold text-emerald-300 font-sans" dir="ltr">{clientPhone}</span>
                <button 
                  onClick={onLogoutClient}
                  className="text-[10px] bg-white/10 hover:bg-white/20 text-white border border-white/20 px-2 py-0.5 rounded transition cursor-pointer font-sans"
                >
                  خروج العميل
                </button>
              </div>
            )}

            {isAdminVerified ? (
              <div className="flex items-center gap-2 bg-brand-gold-700/30 border border-brand-gold-500/40 px-3 py-1.5 rounded-lg">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-bold text-brand-gold-100">أ. ماجد العميري (متصل)</span>
                <button 
                  onClick={onLogoutAdmin}
                  className="text-[10px] bg-red-650/80 hover:bg-red-700 text-white px-2 py-0.5 rounded transition cursor-pointer"
                >
                  خروج
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-brand-gold-100 text-xs bg-brand-green-800/60 border border-brand-gold-600/20 px-4 py-2 rounded-xl">
                <User className="w-3.5 h-3.5 text-brand-gold-500" />
                <span>المدير المسؤول: ماجد سعود العميري</span>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-gold-100 hover:text-white hover:bg-brand-green-800 focus:outline-none cursor-pointer"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-brand-green-950 border-t border-brand-gold-600/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right text-base font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-gold-600 text-white'
                      : 'text-gray-100 hover:bg-brand-green-800'
                  }`}
                >
                  <Icon className="w-5 h-5 text-brand-gold-100" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            
            {/* Mobile Client Connected Status */}
            {clientPhone && (
              <div className="px-4 py-3 border-t border-brand-green-800 mt-2">
                <div className="flex items-center justify-between bg-emerald-950/60 p-2 rounded-lg border border-emerald-500/20">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs text-emerald-300 font-bold" dir="ltr">{clientPhone}</span>
                  </div>
                  <button 
                    onClick={() => {
                      onLogoutClient && onLogoutClient();
                      setIsMenuOpen(false);
                    }}
                    className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 text-white px-2 py-1 rounded"
                  >
                    خروج العميل
                  </button>
                </div>
              </div>
            )}

            {/* Mobile Admin Connected Status */}
            <div className="px-4 py-3 border-t border-brand-green-800 mt-2">
              {isAdminVerified ? (
                <div className="flex items-center justify-between bg-brand-gold-700/20 p-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                    <span className="text-xs text-brand-gold-100 font-bold">بإشراف الأستاذ ماجد العميري</span>
                  </div>
                  <button 
                    onClick={() => {
                      onLogoutAdmin();
                      setIsMenuOpen(false);
                    }}
                    className="text-xs bg-red-600 text-white px-2 py-1 rounded"
                  >
                    خروج الإدارة
                  </button>
                </div>
              ) : (
                <div className="text-xs text-brand-gold-100/80 flex items-center gap-2">
                  <User className="w-4 h-4 text-brand-gold-500" />
                  <span>تحت إدارة وإشراف الأستاذ ماجد سعود العميري</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
