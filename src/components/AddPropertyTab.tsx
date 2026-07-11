import React, { useState } from 'react';
import { Property, PropertyType, PropertyCategory } from '../types';
import { User, Phone, Tag, Layers, MapPin, Maximize, BedDouble, Bath, FileText, CheckCircle, Image as ImageIcon, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface AddPropertyTabProps {
  onAddProperty: (newProp: Property) => void;
}

const PRESET_IMAGES = [
  { label: 'فيلا مودرن فاخرة', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
  { label: 'شقة مودرن راقية', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { label: 'عقار تجاري/مكتب', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { label: 'عمارة استثمارية', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80' },
  { label: 'أرض فضاء', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80' },
];

export default function AddPropertyTab({ onAddProperty }: AddPropertyTabProps) {
  // Form States
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<PropertyType>('rent');
  const [category, setCategory] = useState<PropertyCategory>('apartment');
  const [city, setCity] = useState('الرياض');
  const [district, setDistrict] = useState('');
  const [area, setArea] = useState<number | ''>('');
  const [price, setPrice] = useState<number | ''>('');
  const [pricePeriod, setPricePeriod] = useState('سنوياً');
  const [rooms, setRooms] = useState<number | ''>('');
  const [bathrooms, setBathrooms] = useState<number | ''>('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES[0].url);
  const [customFeatures, setCustomFeatures] = useState('');
  
  // Submit Success State
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !ownerPhone || !title || !area || !price) return;

    // Parse features
    const parsedFeatures = customFeatures
      ? customFeatures.split(',').map(f => f.trim()).filter(Boolean)
      : ['موقع حيوي ممتاز', 'كامل الخدمات والمرافق', 'صك إلكتروني رسمي جاهز'];

    const newProperty: Property = {
      id: 'prop-' + Date.now(),
      title,
      description: description || `عقار بمواصفات ممتازة في حي ${district}، ${city}. يسر مكتب الوطن تقديم هذا العرض المتميز.`,
      type,
      category,
      price: Number(price),
      pricePeriod: type === 'rent' ? pricePeriod : undefined,
      location: `حي ${district} - ${city}`,
      city,
      area: Number(area),
      rooms: rooms ? Number(rooms) : undefined,
      bathrooms: bathrooms ? Number(bathrooms) : undefined,
      images: [selectedImage],
      features: parsedFeatures,
      isApproved: false, // Must be approved by Mr. Majid Al-Omairi
      createdAt: new Date().toISOString(),
      ownerName,
      ownerPhone
    };

    onAddProperty(newProperty);
    setIsSuccess(true);
  };

  const handleResetForm = () => {
    setOwnerName('');
    setOwnerPhone('');
    setTitle('');
    setType('rent');
    setCategory('apartment');
    setCity('الرياض');
    setDistrict('');
    setArea('');
    setPrice('');
    setPricePeriod('سنوياً');
    setRooms('');
    setBathrooms('');
    setDescription('');
    setSelectedImage(PRESET_IMAGES[0].url);
    setCustomFeatures('');
    setIsSuccess(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Title */}
      <div className="text-center md:text-right space-y-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">أضف عقارك للتسويق والبيع</h3>
        <p className="text-gray-500 text-sm">اعرض عقارك للإيجار أو البيع ليصل لآلاف العملاء والمستثمرين بإشراف مكتبنا</p>
      </div>

      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-100 shadow-xl text-center space-y-6"
        >
          <div className="mx-auto h-20 w-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12" />
          </div>
          <div className="space-y-3">
            <h4 className="text-2xl font-bold text-gray-900">تم تقديم عرض العقار بنجاح!</h4>
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
              نشكرك على ثقتك بمكتب الوطن للخدمات العقارية. تم استلام تفاصيل عقارك بنجاح وهو الآن **قيد المراجعة والاعتماد الفوري من الأستاذ ماجد سعود العميري** لتدقيق الصكوك والتحقق من صحة التفاصيل قبل نشره للجمهور.
            </p>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={handleResetForm}
              className="px-6 py-3 rounded-xl bg-brand-green-800 hover:bg-brand-green-900 text-white font-bold text-sm cursor-pointer"
            >
              إضافة عقار آخر
            </button>
            <div className="px-6 py-3 rounded-xl bg-brand-gold-50 border border-brand-gold-200 text-brand-gold-700 text-sm font-bold flex items-center justify-center">
              رقم الطلب للاستعلام: {Date.now().toString().slice(-6)}
            </div>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-10 space-y-8 text-right">
          
          {/* Section 1: Owner Information (بيان صاحب العقار) */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-brand-green-900 border-b border-gray-100 pb-2 flex items-center gap-2 justify-end">
              <span>بيان صاحب العقار (معلومات سرية ومحمية للتوثيق)</span>
              <User className="w-5 h-5 text-brand-gold-500" />
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">اسم صاحب العقار الكامل (المالك)</label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="مثال: صالح محمد الراجحي"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">رقم الجوال الخاص بصاحب العقار</label>
                <input
                  type="tel"
                  required
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  pattern="^05[0-9]{8}$"
                  title="يرجى إدخال رقم جوال سعودي يبدأ بـ 05 ويتكون من 10 أرقام"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Property Basic Specs */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-brand-green-900 border-b border-gray-100 pb-2 flex items-center gap-2 justify-end">
              <span>تفاصيل وبيان مواصفات العقار المطلوب عرضه</span>
              <Layers className="w-5 h-5 text-brand-gold-500" />
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">عنوان الإعلان أو اسم العقار المطلوب عرضه</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: شقة فاخرة للإيجار بتشطيب فندقي ممتاز"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm"
                />
              </div>

              {/* Type and Category */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">الغرض العقاري (نوعه)</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none text-xs font-bold"
                  >
                    <option value="rent">إيجار</option>
                    <option value="sale">بيع / شراء</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">نوع العقار المطلوب عرضه</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none text-xs font-bold"
                  >
                    <option value="apartment">شقة</option>
                    <option value="villa">فيلا</option>
                    <option value="commercial">تجاري (معرض/مكتب)</option>
                    <option value="land">أرض فضاء</option>
                    <option value="building">عمارة استثمارية</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Price & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* City Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">المدينة</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none text-xs font-bold"
                >
                  <option value="الرياض">الرياض</option>
                  <option value="جدة">جدة</option>
                  <option value="الدمام">الدمام</option>
                </select>
              </div>

              {/* District */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">موقع العقار (الحي السكني)</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="مثال: الملقا، الياسمين..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm"
                />
              </div>

              {/* Area */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">مساحة العقار بالمتر المربع (م²)</label>
                <input
                  type="number"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value ? Number(e.target.value) : '')}
                  placeholder="المساحة بالمتر المربع"
                  min="50"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Price section and rent schedules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">المبلغ المطلوب للعقار (نسبة وسعر صاحب العقار الصافي)</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : '')}
                  placeholder="السعر الإجمالي المطلوب بالريال"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                  dir="ltr"
                />
              </div>

              {type === 'rent' ? (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">دورية دفع الإيجار المطلوب</label>
                  <select
                    value={pricePeriod}
                    onChange={(e) => setPricePeriod(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none text-xs font-bold"
                  >
                    <option value="سنوياً">سنوياً</option>
                    <option value="شهرياً">شهرياً</option>
                  </select>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400">طريقة سداد البيع</label>
                  <div className="py-3 text-xs font-bold text-gray-500 bg-gray-50 px-4 rounded-xl border border-gray-200">
                    كاش أو تمويل عقاري معتمد
                  </div>
                </div>
              )}
            </div>

            {/* Rooms and bathrooms (only if not land/commercial) */}
            {(category !== 'land' && category !== 'commercial') && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">عدد الغرف الإجمالي</label>
                  <input
                    type="number"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value ? Number(e.target.value) : '')}
                    placeholder="مثال: 4"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">عدد دورات المياه</label>
                  <input
                    type="number"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value ? Number(e.target.value) : '')}
                    placeholder="مثال: 3"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm text-left font-sans"
                    dir="ltr"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Visuals Preset Selector */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-brand-green-900 border-b border-gray-100 pb-2 flex items-center gap-2 justify-end">
              <span>صورة العقار (اختر من النماذج الاحترافية)</span>
              <ImageIcon className="w-5 h-5 text-brand-gold-500" />
            </h4>
            <p className="text-xs text-gray-500">
              قمنا بتوفير باقة صور عالية الجودة متوافقة مع تصنيف عقارك للتسريع من عرض الإعلان بشكل جذاب.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {PRESET_IMAGES.map((img, i) => {
                const isSelected = selectedImage === img.url;
                return (
                  <div
                    key={i}
                    onClick={() => setSelectedImage(img.url)}
                    className={`relative cursor-pointer rounded-xl overflow-hidden h-20 border-2 transition-all duration-200 ${
                      isSelected ? 'border-brand-gold-500 scale-[1.03] shadow-md' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img.url} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-[9px] text-white font-bold">{img.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 4: Details & Custom Features */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-brand-green-900 border-b border-gray-100 pb-2 flex items-center gap-2 justify-end">
              <span>تفاصيل إضافية ومميزات العقار</span>
              <FileText className="w-5 h-5 text-brand-gold-500" />
            </h4>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">مميزات خاصة (افصل بينها بفاصلة)</label>
                <input
                  type="text"
                  value={customFeatures}
                  onChange={(e) => setCustomFeatures(e.target.value)}
                  placeholder="موقف سيارة خاص، تكييف راكب، مطبخ راكب، دخول ذكي، حارس مستقل"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm"
                />
                <p className="text-[10px] text-gray-400">ستعرض هذه المميزات كعلامات مميزة في صفحة تصفح العقارات لجذب اهتمام المشترين.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">شرح وتفاصيل إضافية للمستشارين</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="اكتب هنا أي تفاصيل أخرى ترغب في ذكرها مثل قرب العقار من مجمعات خدمية معينة أو نوعية السكن وشروط الدفع الخاصة..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20 text-sm leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-green-800 to-brand-green-900 hover:from-brand-green-900 hover:to-brand-green-950 text-white font-extrabold flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>تقديم العقار للاعتماد والمراجعة</span>
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2.5">
              بتقديم هذا الطلب، يتعهد المالك بصحة جميع تفاصيل العقار وصلاحية تراخيص الإعلان والتسويق المقررة من الهيئة العامة للعقار.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
