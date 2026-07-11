import React, { useState, useEffect } from 'react';
import { Calculator, Percent, Calendar, Coins, TrendingUp, HelpCircle, ArrowLeft, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function FinanceCalculator() {
  const [propertyPrice, setPropertyPrice] = useState<number>(1000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(10);
  const [fundingYears, setFundingYears] = useState<number>(20);
  const [profitRate, setProfitRate] = useState<number>(3.5);

  const [downPaymentAmount, setDownPaymentAmount] = useState<number>(100000);
  const [loanAmount, setLoanAmount] = useState<number>(900000);
  const [monthlyInstallment, setMonthlyInstallment] = useState<number>(0);
  const [totalProfit, setTotalProfit] = useState<number>(0);
  const [totalRepayment, setTotalRepayment] = useState<number>(0);

  // Sync down payment amount when property price or down payment percentage changes
  useEffect(() => {
    const calculatedDownPayment = (propertyPrice * downPaymentPercent) / 100;
    setDownPaymentAmount(calculatedDownPayment);
    setLoanAmount(propertyPrice - calculatedDownPayment);
  }, [propertyPrice, downPaymentPercent]);

  // Recalculate financing details
  useEffect(() => {
    // Basic Islamic Murabaha calculation (commonly used in Saudi banks):
    // Total profit = Loan Amount * Annual Profit Rate * Years
    // Total repayment = Loan Amount + Total profit
    // Monthly installment = Total repayment / (Years * 12)
    const annualRateFraction = profitRate / 100;
    const calculatedProfit = loanAmount * annualRateFraction * fundingYears;
    const calculatedRepayment = loanAmount + calculatedProfit;
    const months = fundingYears * 12;
    const calculatedInstallment = months > 0 ? calculatedRepayment / months : 0;

    setTotalProfit(Math.round(calculatedProfit));
    setTotalRepayment(Math.round(calculatedRepayment));
    setMonthlyInstallment(Math.round(calculatedInstallment));
  }, [loanAmount, fundingYears, profitRate]);

  const handlePropertyPriceChange = (val: number) => {
    if (val >= 0) setPropertyPrice(val);
  };

  const handleDownPaymentAmountChange = (val: number) => {
    if (val >= 0 && val <= propertyPrice) {
      setDownPaymentAmount(val);
      const percent = (val / propertyPrice) * 100;
      setDownPaymentPercent(parseFloat(percent.toFixed(1)));
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden text-right font-sans" id="mortgage-finance-calculator">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-brand-blue-900 to-brand-blue-800 p-6 sm:p-8 text-white relative">
        <div className="absolute top-4 left-4 opacity-10">
          <Calculator className="w-24 h-24 transform -rotate-12 text-white" />
        </div>
        <div className="space-y-2 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold-500/20 border border-brand-gold-500/30 text-brand-gold-100 text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-brand-gold-400" />
            <span>متوافق مع أحكام الشريعة الإسلامية 🕋</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">حاسبة التمويل العقاري المتكاملة</h3>
          <p className="text-xs sm:text-sm text-brand-blue-100/90 leading-relaxed max-w-2xl">
            احسب قسطك الشهري التقريبي وخطط لتمويل فيلا أو شقة أحلامك بكل سهولة وشفافية وفق أنظمة البنوك السعودية المعتمدة.
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50/50">
        {/* Left Side: Inputs (Takes 7 columns on large screens) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Input 1: Property Price */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 font-medium">سعر العقار الإجمالي</span>
              <label className="text-sm font-extrabold text-brand-blue-950 flex items-center gap-1.5">
                <span>سعر العقار (ريال سعودي)</span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-600"></span>
              </label>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-xs font-bold text-gray-400 shrink-0">ريال</span>
              <input
                type="number"
                min="100000"
                max="10000000"
                step="50000"
                value={propertyPrice}
                onChange={(e) => handlePropertyPriceChange(Number(e.target.value))}
                className="flex-1 bg-slate-50 border border-slate-200 focus:border-brand-blue-600 focus:ring-1 focus:ring-brand-blue-600 rounded-xl px-4 py-2 text-sm font-bold text-left outline-none"
              />
            </div>
            <input
              type="range"
              min="100000"
              max="5000000"
              step="50000"
              value={propertyPrice}
              onChange={(e) => handlePropertyPriceChange(Number(e.target.value))}
              className="w-full accent-brand-blue-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono" dir="ltr">
              <span>5M SAR</span>
              <span>2.5M SAR</span>
              <span>100K SAR</span>
            </div>
          </div>

          {/* Input 2: Down Payment */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-gold-50 text-brand-gold-800 rounded-full">
                  الحد الأدنى 10%
                </span>
                <span className="text-xs text-gray-500 font-medium">الدفعة الأولى المقدمة</span>
              </div>
              <label className="text-sm font-extrabold text-brand-blue-950 flex items-center gap-1.5">
                <span>الدفعة الأولى (الـمُقدم)</span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-600"></span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 block">المبلغ بالريال</span>
                <div className="flex gap-2 items-center">
                  <span className="text-xs text-gray-400">ريال</span>
                  <input
                    type="number"
                    max={propertyPrice}
                    value={downPaymentAmount}
                    onChange={(e) => handleDownPaymentAmountChange(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue-600 focus:ring-1 focus:ring-brand-blue-600 rounded-xl px-3 py-1.5 text-sm font-bold text-left outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 block">النسبة المئوية</span>
                <div className="flex gap-2 items-center">
                  <span className="text-xs text-gray-400">%</span>
                  <input
                    type="number"
                    min="10"
                    max="90"
                    value={downPaymentPercent}
                    onChange={(e) => {
                      const pct = Number(e.target.value);
                      if (pct >= 0 && pct <= 100) setDownPaymentPercent(pct);
                    }}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue-600 focus:ring-1 focus:ring-brand-blue-600 rounded-xl px-3 py-1.5 text-sm font-bold text-left outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Quick preset buttons */}
            <div className="flex gap-2 justify-end pt-1">
              {[10, 15, 20, 30, 50].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDownPaymentPercent(pct)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition duration-300 cursor-pointer ${
                    downPaymentPercent === pct
                      ? 'bg-brand-blue-600 border-brand-blue-600 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-gray-600 hover:bg-slate-100'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {/* Input 3 & 4: Period and Profit Margin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Period */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">{fundingYears} سنة</span>
                <label className="text-sm font-extrabold text-brand-blue-950 flex items-center gap-1.5">
                  <span>مدة السداد</span>
                  <Calendar className="w-4 h-4 text-brand-blue-600" />
                </label>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={fundingYears}
                onChange={(e) => setFundingYears(Number(e.target.value))}
                className="w-full accent-brand-blue-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono" dir="ltr">
                <span>30 Years</span>
                <span>5 Years</span>
              </div>
              <div className="flex justify-center gap-1 text-[11px] font-bold text-brand-blue-800 bg-brand-blue-50/50 py-1 rounded-lg">
                <span>({fundingYears * 12} قسط شهري)</span>
              </div>
            </div>

            {/* Profit Margin */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">{profitRate}% سنوي</span>
                <label className="text-sm font-extrabold text-brand-blue-950 flex items-center gap-1.5">
                  <span>هامش الربح (السنوي)</span>
                  <Percent className="w-4 h-4 text-brand-blue-600" />
                </label>
              </div>
              <input
                type="range"
                min="1.5"
                max="8.0"
                step="0.1"
                value={profitRate}
                onChange={(e) => setProfitRate(Number(e.target.value))}
                className="w-full accent-brand-blue-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono" dir="ltr">
                <span>8.0%</span>
                <span>1.5%</span>
              </div>
              <div className="flex justify-center gap-1 text-[11px] font-bold text-brand-gold-800 bg-brand-gold-50/50 py-1 rounded-lg">
                <span>مرابحة إسلامية ثابتة 🛡️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Results Display (Takes 5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Main Installment Card */}
          <div className="bg-gradient-to-br from-brand-blue-950 to-brand-blue-900 rounded-2xl p-6 text-white shadow-lg space-y-4 relative overflow-hidden border border-brand-gold-500/20">
            <div className="absolute -bottom-6 -left-6 opacity-5">
              <TrendingUp className="w-32 h-32 text-white" />
            </div>
            
            <div className="text-center space-y-1 relative">
              <span className="text-brand-gold-400 text-xs font-bold tracking-wider">القسط الشهري التقريبي</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white flex items-baseline justify-center gap-1.5">
                <span className="text-sm text-brand-gold-300 font-medium">ريال / شهر</span>
                <span className="font-mono">{monthlyInstallment.toLocaleString('ar-SA')}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5 text-xs text-brand-blue-100">
              <div className="flex justify-between">
                <span className="font-mono text-white font-bold">{downPaymentAmount.toLocaleString('ar-SA')} ريال</span>
                <span>الدفعة الأولى ({downPaymentPercent}%)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-white font-bold">{loanAmount.toLocaleString('ar-SA')} ريال</span>
                <span>مبلغ التمويل المطلوب</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-brand-gold-300 font-bold">+{totalProfit.toLocaleString('ar-SA')} ريال</span>
                <span>إجمالي أرباح البنك التقريبية</span>
              </div>
              <div className="border-t border-white/5 my-1.5"></div>
              <div className="flex justify-between text-sm text-brand-gold-400 font-bold">
                <span className="font-mono">{totalRepayment.toLocaleString('ar-SA')} ريال</span>
                <span>إجمالي مبلغ السداد</span>
              </div>
            </div>
          </div>

          {/* SAMA Rules Advice */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-150 text-xs leading-relaxed text-gray-600 space-y-2.5">
            <h4 className="font-extrabold text-brand-blue-950 flex items-center gap-1.5 justify-end">
              <span>تنبيهات هامة ومطابقة أنظمة SAMA 📝</span>
            </h4>
            <p className="text-gray-500 text-[11px] leading-relaxed">
              * حسب تعليمات البنك المركزي السعودي (ساما)، فإن نسبة الاستقطاع الشهري لا تتجاوز عادة 60% من راتب العميل الإجمالي.
              <br />
              * هذه الحاسبة تقديرية تماماً ومبنية على صيغة التمويل بالمرابحة. تختلف الهوامش الفعلية والرسوم الإدارية باختلاف جهة التمويل والملف الائتماني للعميل (سمة).
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/966555614852?text=أهلاً%20بك،%20أرغب%20في%20الحصول%20على%20استشارة%20تمويل%20عقاري"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition duration-300 shadow-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>اطلب استشارة تمويلية فورية عبر الواتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
