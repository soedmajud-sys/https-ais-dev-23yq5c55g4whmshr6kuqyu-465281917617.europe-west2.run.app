import React, { useState } from 'react';
import { Property, PropertyType, PropertyCategory, Inquiry } from '../types';
import { 
  Search, Filter, MapPin, Maximize, BedDouble, Bath, X, Phone, User, Send, 
  CheckCircle2, ShieldCheck, Heart, Home, Building2, Store, Map, Layers, Coins, Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrowseTabProps {
  properties: Property[];
  onAddInquiry: (inquiry: Inquiry) => void;
}

export default function BrowseTab({ properties, onAddInquiry }: BrowseTabProps) {
  // Filter States
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterCity, setFilterCity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Client search fields specifically requested (نوع العقار، مواصفاته، المبلغ المطلوب دفعه)
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [minArea, setMinArea] = useState<number | ''>('');
  const [specKeyword, setSpecKeyword] = useState<string>('');

  // Inquiry Modal State
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Category labels translator
  const getCategoryLabel = (cat: PropertyCategory) => {
    switch (cat) {
      case 'villa': return 'فيلا فاخرة';
      case 'apartment': return 'شقة سكنية';
      case 'commercial': return 'عقار تجاري';
      case 'land': return 'أرض سكنية/تجارية';
      case 'building': return 'عمارة استثمارية';
      default: return 'عقار';
    }
  };

  const getCategoryColor = (cat: PropertyCategory) => {
    switch (cat) {
      case 'villa': return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'apartment': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'commercial': return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'land': return 'bg-purple-50 text-purple-800 border-purple-200';
      case 'building': return 'bg-rose-50 text-rose-800 border-rose-200';
      default: return 'bg-gray-50 text-gray-800';
    }
  };

  // Toggle Favorite
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Filter properties (incorporates type, specs, and max budget)
  const filteredProperties = properties.filter(prop => {
    if (!prop.isApproved) return false;
    
    const matchesType = filterType === 'all' || prop.type === filterType;
    const matchesCategory = filterCategory === 'all' || prop.category === filterCategory;
    const matchesCity = filterCity === 'all' || prop.city === filterCity;
    
    // Search term matches
    const matchesSearch = searchTerm === '' || 
      prop.title.includes(searchTerm) || 
      prop.description.includes(searchTerm) || 
      prop.location.includes(searchTerm);

    // Specifications search ("مواصفاته")
    const matchesSpecKeyword = specKeyword === '' ||
      prop.description.includes(specKeyword) ||
      prop.title.includes(specKeyword) ||
      prop.features.some(f => f.includes(specKeyword));

    // Area search ("مساحته")
    const matchesArea = minArea === '' || prop.area >= Number(minArea);

    // Budget price filter ("المبلغ المطلوب دفعه")
    const matchesPrice = maxPrice === '' || prop.price <= Number(maxPrice);
      
    return matchesType && matchesCategory && matchesCity && matchesSearch && matchesSpecKeyword && matchesArea && matchesPrice;
  });

  // Handle inquiry submit
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !activeProperty) return;

    const newInquiry: Inquiry = {
      id: 'inq-' + Date.now(),
      propertyId: activeProperty.id,
      propertyName: activeProperty.title,
      name: clientName,
      phone: clientPhone,
      message: clientMessage || `مرحباً، أود معرفة تفاصيل أكثر أو تنسيق موعد لمعاينة العقار: "${activeProperty.title}"`,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };

    onAddInquiry(newInquiry);
    setShowSuccess(true);
    
    // Clear inputs after short delay
    setTimeout(() => {
      setShowSuccess(false);
      setActiveProperty(null);
      setClientName('');
      setClientPhone('');
      setClientMessage('');
    }, 2500);
  };

  const openInquiryModal = (prop: Property) => {
    setActiveProperty(prop);
    setClientMessage(`السلام عليكم مكتب الوطن العقاري، أرغب بالاستفسار عن عقاركم المعروض: "${prop.title}" في ${prop.location}. أرجو التواصل معي لتنسيق التفاصيل وشكراً لكم.`);
  };

  // Helper to get Category Icon component
  const getCategoryIconComponent = (cat: PropertyCategory) => {
    switch (cat) {
      case 'villa': return <Home className="w-5 h-5 text-amber-600" />;
      case 'apartment': return <Building2 className="w-5 h-5 text-emerald-600" />;
      case 'commercial': return <Store className="w-5 h-5 text-blue-600" />;
      case 'land': return <Map className="w-5 h-5 text-purple-600" />;
      case 'building': return <Layers className="w-5 h-5 text-rose-600" />;
      default: return <Building2 className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Title & Headline */}
      <div className="text-center md:text-right space-y-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">دليل العقارات المتاحة</h3>
        <p className="text-gray-500 text-sm sm:text-base">استكشف العقارات المتوفرة لدينا، أو استخدم أدوات البحث التفاعلية أدناه لتحديد طلبك الدقيق</p>
      </div>

      {/* Filter and Search Bar Card (Smart Interactive Client Search Portal) */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-md space-y-6 text-right">
        
        {/* Row 1: Interactive Search Icons for Property Category */}
        <div className="space-y-3">
          <label className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1.5 justify-end">
            <Filter className="w-4 h-4 text-brand-gold-500" />
            <span>بوابة البحث السريع بالرموز (اختر تصنيف العقار لتصفية العرض مباشرة)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            {[
              { id: 'all', label: 'كل العقارات', icon: <Search className="w-5 h-5 text-brand-green-800" /> },
              { id: 'apartment', label: 'شقة سكنية', icon: <Building2 className="w-5 h-5 text-emerald-600" /> },
              { id: 'villa', label: 'فيلا فاخرة', icon: <Home className="w-5 h-5 text-amber-600" /> },
              { id: 'commercial', label: 'عقار تجاري', icon: <Store className="w-5 h-5 text-blue-600" /> },
              { id: 'land', label: 'أرض فضاء', icon: <Map className="w-5 h-5 text-purple-600" /> },
              { id: 'building', label: 'عمارة استثمارية', icon: <Layers className="w-5 h-5 text-rose-600" /> }
            ].map(item => {
              const isActive = filterCategory === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setFilterCategory(item.id)}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'border-brand-green-800 bg-brand-green-50/50 shadow-md scale-102 font-bold' 
                      : 'border-gray-100 bg-gray-50/50 hover:bg-gray-50 hover:border-gray-200'
                  }`}
                >
                  <div className={`p-2 rounded-lg mb-2 ${isActive ? 'bg-white shadow-sm' : 'bg-white'}`}>
                    {item.icon}
                  </div>
                  <span className="text-xs text-gray-700">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Standard filters with client specific inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          
          {/* 1. Property Type (Rent vs Sale) */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 justify-end flex">قسم العقار (الغرض)</label>
            <div className="flex rounded-xl bg-gray-50 border border-gray-200 p-1">
              {[
                { id: 'all', label: 'الكل' },
                { id: 'rent', label: 'للإيجار' },
                { id: 'sale', label: 'للبيع' }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilterType(opt.id)}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    filterType === opt.id 
                      ? 'bg-brand-green-800 text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Entering Specifications ("يدخل مواصفاته") */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 justify-end flex">المواصفات المطلوبة بالعقار</label>
            <div className="relative">
              <input
                type="text"
                placeholder="أدخل مواصفات (مثل: تكييف راكب، صك مستقل، مسبح...)"
                value={specKeyword}
                onChange={(e) => setSpecKeyword(e.target.value)}
                className="w-full pl-3 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-right"
              />
            </div>
          </div>

          {/* 3. Entering budget payment limit ("المبلغ المطلوب دفعه") */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 justify-end flex">المبلغ المطلوب دفعه (ميزانيتك القصوى)</label>
            <div className="relative">
              <input
                type="number"
                placeholder="أقصى مبلغ مالي بالريال"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                className="w-full pl-3 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-left font-sans"
                dir="ltr"
              />
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-gray-400">
                <Coins className="w-4 h-4 text-brand-gold-500" />
              </div>
            </div>
          </div>

          {/* 4. Minimum Area Limit ("مساحته") */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 justify-end flex">الحد الأدنى للمساحة (م²)</label>
            <input
              type="number"
              placeholder="مثال: 150 م²"
              value={minArea}
              onChange={(e) => setMinArea(e.target.value ? Number(e.target.value) : '')}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-left font-sans"
              dir="ltr"
            />
          </div>

        </div>

        {/* Row 3: Keyword Search & City Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-100">
          <div className="sm:col-span-2 relative">
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="ابحث بالحي أو اسم العقار... (مثال: الملقا، الياسمين)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-xs text-gray-800"
            />
          </div>

          <div>
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-right"
            >
              <option value="all">كل المدن والمخططات</option>
              <option value="الرياض">الرياض</option>
              <option value="جدة">جدة</option>
              <option value="الدمام">الدمام</option>
            </select>
          </div>
        </div>

      </div>

      {/* Grid of Properties */}
      {filteredProperties.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center space-y-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold-50 text-brand-gold-600 text-2xl font-bold">!</div>
          <h4 className="text-lg font-bold text-gray-800">لا تتوفر عقارات تطابق شروط بحثك الحالية</h4>
          <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
            يرجى تعديل الفلاتر أو إدخال ميزانية ومواصفات أخرى، أو التواصل مع مستشاري مكتب الوطن لمساعدتك الفورية.
          </p>
          <button 
            onClick={() => { setFilterType('all'); setFilterCategory('all'); setFilterCity('all'); setSearchTerm(''); setMaxPrice(''); setMinArea(''); setSpecKeyword(''); }}
            className="text-xs bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
          >
            إعادة تعيين البحث بالكامل
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              key={prop.id}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Header with Badge */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                {/* Gradient shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Type Badge */}
                <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-extrabold shadow-md ${
                  prop.type === 'rent' ? 'bg-emerald-600 text-white' : 'bg-brand-gold-600 text-white'
                }`}>
                  {prop.type === 'rent' ? 'للإيجار' : 'للبيع'}
                </span>

                {/* Category Badge with Property Category Icon */}
                <span className={`absolute top-4 left-4 px-2.5 py-1 rounded-full text-[10px] font-extrabold border shadow-md flex items-center gap-1.5 ${getCategoryColor(prop.category)}`}>
                  {getCategoryIconComponent(prop.category)}
                  <span>{getCategoryLabel(prop.category)}</span>
                </span>

                {/* Favorite Heart Button */}
                <button 
                  onClick={(e) => toggleFavorite(prop.id, e)}
                  className="absolute bottom-4 left-4 h-8 w-8 bg-white/90 hover:bg-white text-gray-700 hover:text-red-500 rounded-full flex items-center justify-center shadow-lg transition duration-200 cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(prop.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Body details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4 text-right">
                  
                  {/* Price Header */}
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <p className="text-xl font-extrabold text-brand-green-900">
                      {prop.price.toLocaleString('en-US')} <span className="text-xs font-bold text-gray-500">ريال سعودي</span>
                      {prop.type === 'rent' && prop.pricePeriod && (
                        <span className="text-xs text-brand-gold-600 font-bold bg-brand-gold-50 px-1.5 py-0.5 rounded mr-1">/ {prop.pricePeriod}</span>
                      )}
                    </p>
                    <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                      <Coins className="w-3 h-3 text-brand-gold-500" />
                      المبلغ المطلوب
                    </span>
                  </div>

                  {/* Explicit Data Fields required by User: اسم العقار، نوعه، موقعه، ملاحظاته العميل */}
                  <div className="bg-gray-50/70 p-3.5 rounded-xl border border-gray-100/80 space-y-2.5">
                    
                    {/* اسم العقار */}
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-xs font-bold text-gray-900 text-right leading-tight flex-1">
                        {prop.title}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 shrink-0 bg-white px-2 py-0.5 rounded border border-gray-100">
                        اسم العقار
                      </span>
                    </div>

                    {/* نوع العقار */}
                    <div className="flex justify-between items-center border-t border-gray-100/50 pt-2">
                      <span className="text-xs font-bold text-brand-green-900 flex items-center gap-1">
                        {getCategoryIconComponent(prop.category)}
                        <span>{prop.type === 'rent' ? 'للإيجار' : 'للبيع'} • {getCategoryLabel(prop.category)}</span>
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 shrink-0 bg-white px-2 py-0.5 rounded border border-gray-100">
                        نوع العقار
                      </span>
                    </div>

                    {/* موقع العقار */}
                    <div className="flex justify-between items-center border-t border-gray-100/50 pt-2">
                      <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold-500" />
                        <span>{prop.location}</span>
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 shrink-0 bg-white px-2 py-0.5 rounded border border-gray-100">
                        موقع العقار
                      </span>
                    </div>

                    {/* ملاحظات للعميل */}
                    <div className="border-t border-gray-100/50 pt-2 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                          <Info className="w-3 h-3 text-brand-gold-500" />
                          تفاصيل العقار الأساسية وملاحظات المكتب للمستأجر أو المشتري
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 shrink-0 bg-white px-2 py-0.5 rounded border border-gray-100">
                          ملاحظات العميل
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 bg-white p-2.5 rounded-lg border border-gray-100/60 leading-relaxed font-sans text-right line-clamp-3">
                        {prop.description}
                      </p>
                    </div>

                  </div>

                  {/* Specs row (Quick reference) */}
                  {(prop.category !== 'land' && prop.category !== 'commercial') && (
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-gray-100 text-center text-xs text-gray-600">
                      <div className="flex flex-col items-center justify-center gap-0.5">
                        <Maximize className="w-3.5 h-3.5 text-brand-gold-500 mb-0.5" />
                        <span className="font-bold">{prop.area} م²</span>
                        <span className="text-[10px] text-gray-400">المساحة</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-0.5 border-x border-gray-100">
                        <BedDouble className="w-3.5 h-3.5 text-brand-gold-500 mb-0.5" />
                        <span className="font-bold">{prop.rooms || '0'}</span>
                        <span className="text-[10px] text-gray-400">غرف نوم</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-0.5">
                        <Bath className="w-3.5 h-3.5 text-brand-gold-500 mb-0.5" />
                        <span className="font-bold">{prop.bathrooms || '0'}</span>
                        <span className="text-[10px] text-gray-400">دورات مياه</span>
                      </div>
                    </div>
                  )}

                  {/* Land or Commercial Specific Spec Row */}
                  {(prop.category === 'land' || prop.category === 'commercial') && (
                    <div className="flex justify-between py-2 border-y border-gray-100 text-xs text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Maximize className="w-4 h-4 text-brand-gold-500" />
                        <span>مساحة العقار: <strong>{prop.area} م²</strong></span>
                      </div>
                      <span className="text-brand-gold-600 font-bold bg-brand-gold-50 px-2 py-0.5 rounded text-[10px]">
                        {prop.category === 'land' ? 'صك مستقل' : 'جاهز للنشاط'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features list (pills) */}
                <div className="flex flex-wrap gap-1 justify-start">
                  {prop.features.slice(0, 3).map((f, i) => (
                    <span key={i} className="text-[10px] bg-gray-100/80 text-gray-600 px-2 py-0.5 rounded font-medium">
                      {f}
                    </span>
                  ))}
                  {prop.features.length > 3 && (
                    <span className="text-[10px] bg-brand-green-50 text-brand-green-800 px-1.5 py-0.5 rounded font-bold">
                      +{prop.features.length - 3} مميزات أخرى
                    </span>
                  )}
                </div>

                {/* Action button */}
                <button
                  onClick={() => openInquiryModal(prop)}
                  className="w-full py-2.5 rounded-xl border-2 border-brand-green-800 hover:bg-brand-green-800 text-brand-green-800 hover:text-white font-bold transition duration-300 text-xs sm:text-sm cursor-pointer"
                >
                  طلب تفاصيل أو حجز موعد
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Inquiry Dialog Modal */}
      <AnimatePresence>
        {activeProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl border border-gray-100 text-right flex flex-col justify-between"
            >
              {/* Modal Header */}
              <div className="bg-brand-green-900 p-5 text-white flex items-center justify-between border-b border-brand-gold-500/20">
                <button 
                  onClick={() => setActiveProperty(null)}
                  className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-bold">طلب حجز موعد / استفسار عقاري</h4>
                  <ShieldCheck className="w-5 h-5 text-brand-gold-500" />
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[70vh] space-y-5">
                {showSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="inline-flex h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full items-center justify-center">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h5 className="text-xl font-bold text-gray-900">تم تقديم طلبك بنجاح!</h5>
                    <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
                      تم استلام استفسارك وتوجيهه فوراً للأستاذ **ماجد سعود العميري** لتدقيق الطلب والتواصل الهاتفي معكم خلال أقل من ٢٤ ساعة.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    {/* Selected Property Detail Card Summary */}
                    <div className="bg-brand-gold-50/50 rounded-2xl p-4 border border-brand-gold-500/10 flex gap-3">
                      <img 
                        src={activeProperty.images[0]} 
                        alt="" 
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover" 
                      />
                      <div className="flex-1 space-y-1">
                        <p className="text-xs font-bold text-brand-gold-700">{getCategoryLabel(activeProperty.category)}</p>
                        <h5 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-1">{activeProperty.title}</h5>
                        <p className="text-xs font-extrabold text-brand-green-900">{activeProperty.price.toLocaleString('en-US')} ريال سعودي</p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500">
                      يرجى تعبئة الحقول أدناه لنتواصل بك مباشرة لتنسيق الموعد أو التفاصيل.
                    </p>

                    {/* Client Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 justify-end">
                        <span>الاسم الكامل</span>
                        <User className="w-3.5 h-3.5 text-brand-gold-500" />
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="اكتب اسمك الثلاثي"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm"
                      />
                    </div>

                    {/* Client Phone */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 justify-end">
                        <span>رقم الجوال</span>
                        <Phone className="w-3.5 h-3.5 text-brand-gold-500" />
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="05xxxxxxxx"
                        pattern="^05[0-9]{8}$"
                        title="يجب كتابة رقم الجوال بالصيغة السعودية 05xxxxxxxx"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                        dir="ltr"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700 flex justify-end">رسالتك العقارية الخاصة</label>
                      <textarea
                        rows={3}
                        value={clientMessage}
                        onChange={(e) => setClientMessage(e.target.value)}
                        placeholder="ملاحظات أو أسئلة تود طرحها للمستشار"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-xs sm:text-sm leading-relaxed"
                      />
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer text-xs"
                      >
                        <Send className="w-4 h-4 transform rotate-180 text-brand-gold-500" />
                        <span>تسجيل طلب رسمي بالنظام</span>
                      </button>

                      <a
                        href={`https://wa.me/966506953566?text=${encodeURIComponent(
                          `السلام عليكم ورحمة الله وبركاته، أنا العميل (${clientName || 'مهتم بالمعاينة'})، رقم الجوال (${clientPhone || 'غير مسجل'}). أرغب بالاستفسار عن العقار: "${activeProperty.title}" المعروض بسعر (${activeProperty.price.toLocaleString('en-US')} ريال). الرسالة: ${clientMessage || 'أرجو التواصل معي وتنسيق التفاصيل وشكراً لكم.'}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-brand-green-950 font-extrabold flex items-center justify-center gap-2 shadow-md transition-all text-xs"
                      >
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                        <span>مراسلة واتساب فورية 🟢</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
