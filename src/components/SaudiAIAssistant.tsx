import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, X, Send, Sparkles, User, Mic, MicOff, 
  Volume2, VolumeX, Play, Square, Settings, Radio 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export default function SaudiAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Voice feature states
  const [isListening, setIsListening] = useState(false);
  const [isAutoPlaySpeech, setIsAutoPlaySpeech] = useState(true);
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);

  // New states for voice list and choice
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      content: 'يا هلا والله ومسهلا بك يا بعدي! ☕️ حياك الله في مكتب الوطن للخدمات العقارية.\n\nمعك أخوك "أبو سعود" المستشار الذكي بالمكتب، وتحت إشراف وتوجيه الأستاذ القدير ماجد سعود العميري.\n\nوش بغيت يا طويل العمر؟ تبي تدور لك شقة أو فيلا؟ ولا تبي نوثق لك عقد إيجار إلكتروني معتمد؟ أبشر بعزك وعلمني وش ببالك وحنا بالخدمة من عيوننا والحديث معي متوفر بالكتابة أو بالصوت طال عمرك! 🇸🇦🎤✨',
      timestamp: new Date()
    }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(typeof window !== 'undefined' ? window.speechSynthesis : null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load available SpeechSynthesis voices and look specifically for premium male Arabic/Saudi voices
  useEffect(() => {
    if (!synthRef.current) return;

    const loadVoices = () => {
      const allVoices = synthRef.current?.getVoices() || [];
      // Filter for Arabic voices (e.g. ar-SA, ar-EG, ar, etc.)
      const arabicVoices = allVoices.filter(v => v.lang.toLowerCase().startsWith('ar'));
      setAvailableVoices(arabicVoices);

      if (arabicVoices.length > 0) {
        // Look for common high-quality male Arabic voices:
        // Naif (Microsoft Naif - Saudi male), Maged (Apple male), Tarik, Hassan, Khalid, Zayd, Male, Shakir, Hamdan
        const maleVoice = arabicVoices.find(v => {
          const nameLower = v.name.toLowerCase();
          return nameLower.includes('naif') || 
                 nameLower.includes('maged') || 
                 nameLower.includes('khalid') || 
                 nameLower.includes('tarik') || 
                 nameLower.includes('hassan') || 
                 nameLower.includes('zayd') || 
                 nameLower.includes('male') ||
                 nameLower.includes('shakir') ||
                 nameLower.includes('hamdan');
        });
        
        // Next: any Saudi voice (ar-SA)
        const saudiVoice = arabicVoices.find(v => v.lang.toLowerCase() === 'ar-sa');
        
        const chosenVoice = maleVoice || saudiVoice || arabicVoices[0];
        setSelectedVoiceName(chosenVoice.name);
      }
    };

    loadVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }
  }, []);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'ar-SA'; // Saudi Arabia language profile

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(prev => prev ? prev + ' ' + transcript : transcript);
        }
      };

      rec.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      stopSpeaking();
    };
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Handle Speech Output (Text-To-Speech)
  const startSpeaking = (text: string, messageId: string) => {
    if (!synthRef.current) return;

    // Stop whatever is playing first
    stopSpeaking();

    // Clean text for cleaner TTS readout (remove emojis, clean markdown stars, etc.)
    let cleanText = text
      .replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '') // Emojis
      .replace(/[*#_`~\[\]()\-+]/g, ' ') // markdown chars
      .replace(/(\r\n|\n|\r)/gm, " ") // linebreaks
      .trim();

    // High-fidelity spoken Saudi dialect phonetic transformer
    // This dynamically replaces formal/robotic written words with warm oral Saudi phrasing
    const saudiPhoneticReplacements: [string, string][] = [
      ['مرحباً بك', 'يا هلا والله ومسهلا بك يا بعدي'],
      ['أهلاً بك', 'الله يحييك ويبقيك طال عمرك'],
      ['مرحباً', 'هلا والله ومسهلا'],
      ['أهلاً', 'يا هلا بك'],
      ['عزيزي العميل', 'يا طويل العمر والسلامة'],
      ['عزيزي', 'يا بعدي غالينا'],
      ['العملاء', 'الربع والعملاء الطيبين'],
      ['الآن', 'الحين'],
      ['تريد أن', 'تبي غالينا'],
      ['هل تريد', 'تبي طال عمرك'],
      ['ماذا تريد', 'وش بغيت يا بعدي'],
      ['تريد', 'تبي'],
      ['ماذا', 'وشو'],
      ['كيف يمكنني مساعدتك', 'شلون أقدر أخدمك طال عمرك أبشر بعزك'],
      ['كيف يمكنني', 'شلون أقدر بسدك'],
      ['يمكنني مساعدتك', 'أقدر أخدمك من عيوني'],
      ['مساعدتك', 'أخدمك وأسعى لك بالخير'],
      ['سأقوم بـ', 'بسوي لك طال عمرك'],
      ['سأقوم', 'بسوي لك'],
      ['سوف', 'بيـ'],
      ['لا يوجد', 'ما فيه والله'],
      ['لا توجد', 'ما فيه والله'],
      ['يوجد', 'فيه'],
      ['الخاص بك', 'حقك'],
      ['خاصتك', 'حقك'],
      ['جداً', 'بالحيل بالحيـل'],
      ['ولكن', 'بس طال عمرك'],
      ['عن طريق', 'عبر'],
      ['إذاً', 'أجل يا بعد حيي'],
      ['حسناً', 'أبشر بعزك وسعدك'],
      ['تواصل', 'تواصل معنا وابشر'],
      ['هناك', 'فيه بالمنصة'],
      ['أين', 'وينها'],
      ['كيف', 'وشلون'],
      ['لا تقلق', 'أبشر بسعدك وخاطرك طيب ما عليك خلاف'],
      ['مكتبنا', 'مكتبنا بالوطن تحت إشراف أبو سعود والعميري'],
      ['هاتفك', 'جوالك'],
      ['هاتف', 'جوال'],
      ['الهاتف', 'الجوال'],
      ['الهواتف', 'الجوالات'],
      ['الخصوصية', 'السرية التامة لبياناتك وحقوقك'],
      ['الذكاء الاصطناعي', 'المستشار أبو سعود'],
      ['روبوت', 'أخوك أبو سعود'],
      ['بوابة', 'صفحة مخصصة'],
      ['الموقع', 'المحل والمكتب'],
      ['البرنامج', 'الموقع العقاري المعتمد'],
      ['التطبيق', 'المنصة العقارية المعتمدة بمكتب الوطن'],
    ];

    // Apply replacements safely
    saudiPhoneticReplacements.forEach(([formal, colloquial]) => {
      const regex = new RegExp(formal, 'g');
      cleanText = cleanText.replace(regex, colloquial);
    });

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ar-SA'; // Set Saudi voice/pronunciation
    
    // Set calm, majestic, respectful pace for a native Saudi counselor (around 85% speed is perfect for a warm human voice)
    utterance.rate = 0.85; 

    // Find selected voice or fallback to best male Arabic voice
    const voices = synthRef.current.getVoices();
    let voiceToUse = voices.find(v => v.name === selectedVoiceName);

    if (!voiceToUse) {
      const arabicVoices = voices.filter(v => v.lang.toLowerCase().startsWith('ar'));
      voiceToUse = arabicVoices.find(v => {
        const nameLower = v.name.toLowerCase();
        return nameLower.includes('naif') || 
               nameLower.includes('maged') || 
               nameLower.includes('khalid') || 
               nameLower.includes('tarik') || 
               nameLower.includes('hassan') || 
               nameLower.includes('zayd') || 
               nameLower.includes('male');
      }) || arabicVoices.find(v => v.lang.toLowerCase() === 'ar-sa') || arabicVoices[0];
    }

    if (voiceToUse) {
      utterance.voice = voiceToUse;
    }

    // Deepen pitch dynamically for non-premium robotic voices to simulate a warm, masculine, real adult Saudi man
    // Microsoft Naif and Apple Maged are already highly natural premium male voices, so we don't need to lower pitch too much.
    const isPremiumMale = voiceToUse?.name.toLowerCase().includes('naif') || voiceToUse?.name.toLowerCase().includes('maged');
    utterance.pitch = isPremiumMale ? 0.96 : 0.84; // 0.84 gives a deep, warm, masculine adult male tone!

    utterance.onstart = () => {
      setPlayingMessageId(messageId);
    };

    utterance.onend = () => {
      setPlayingMessageId(null);
    };

    utterance.onerror = () => {
      setPlayingMessageId(null);
    };

    currentUtteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setPlayingMessageId(null);
  };

  const handleToggleSpeakMessage = (messageId: string, content: string) => {
    if (playingMessageId === messageId) {
      stopSpeaking();
    } else {
      startSpeaking(content, messageId);
    }
  };

  const handleToggleListening = () => {
    if (!recognitionRef.current) {
      alert('يا غالي، ميزة الإدخال الصوتي غير مدعومة بالكامل في متصفحك الحالي. ننصحك باستخدام متصفح جوجل كروم أو سفاري لتجربة صوتية متكاملة طال عمرك!');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      stopSpeaking(); // stop any active synthesis first
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Error starting speech recognition:', e);
      }
    }
  };

  // Quick prompt templates
  const quickPrompts = [
    { label: 'وش العقارات المتوفرة حالياً؟ 🏢', prompt: 'وش العقارات والفلل والشقق المتوفرة عندكم في مكتب الوطن حالياً؟' },
    { label: 'أبي شقة إيجار بالرياض 🔑', prompt: 'أبحث عن شقة ممتازة للإيجار في مدينة الرياض، وش المتاح عندكم؟' },
    { label: 'كيف أوثق عقد إيجار إلكتروني؟ 📄', prompt: 'كيف طريقة توثيق العقود الإلكترونية عبر شبكة إيجار عندكم بالمكتب؟' },
    { label: 'كيف أتواصل مع الأستاذ ماجد؟ 📞', prompt: 'أبي معلومات التواصل مع الأستاذ ماجد سعود العميري لإدارة مكتب الوطن.' },
    { label: 'عندي عقار وأبي أعرضه للبيع 💰', prompt: 'عندي عقار خاص وأبي أعرضه للبيع أو الإيجار معكم بمكتب الوطن، وش الإجراء؟' }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    // Stop speaking if playing
    stopSpeaking();

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Build history for API
      const history = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: history })
      });

      if (!response.ok) {
        throw new Error('فشل الاتصال بخادم الذكاء الاصطناعي');
      }

      const data = await response.json();
      
      const modelMsgId = (Date.now() + 1).toString();
      const modelContent = data.text || 'أبشر بعزك يا طويل العمر، بس يبدو صار عندي التماس بالشبكة. جرب تسألني مرة ثانية وعيوني لك!';

      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: 'model',
        content: modelContent,
        timestamp: new Date()
      }]);

      // If Auto Play voice is active, speak out loud!
      if (isAutoPlaySpeech && data.text) {
        setTimeout(() => {
          startSpeaking(modelContent, modelMsgId);
        }, 150);
      }

    } catch (error) {
      console.error('Error contacting Saudi AI:', error);
      const errorMsgId = (Date.now() + 1).toString();
      const errorText = 'يا بعد حيي، السموحة منك صار فيه خلل بسيط بالاتصال بالخادم. تأكد إن الإنترنت عندك مضبوط وحاول مرة ثانية وابشر بسعدك طال عمرك!';
      
      setMessages(prev => [...prev, {
        id: errorMsgId,
        role: 'model',
        content: errorText,
        timestamp: new Date()
      }]);

      if (isAutoPlaySpeech) {
        startSpeaking(errorText, errorMsgId);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans" dir="rtl">
      {/* Floating Action Button */}
      <motion.button
        id="saudi-ai-fab"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-16 w-16 rounded-full bg-gradient-to-br from-brand-green-700 to-brand-green-900 text-white flex items-center justify-center shadow-2xl border-2 border-brand-gold-500 cursor-pointer relative group"
        aria-label="المستشار العقاري الذكي"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <X className="w-8 h-8 text-brand-gold-100" key="close-icon" />
          ) : (
            <div className="flex flex-col items-center justify-center" key="ai-icon">
              <Sparkles className="w-6 h-6 text-brand-gold-400 animate-pulse" />
              <span className="text-[10px] font-bold text-brand-gold-100 mt-0.5">أبو سعود</span>
            </div>
          )}
        </AnimatePresence>
        
        {/* Active notification or voice play indicator */}
        {playingMessageId && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 border border-white">
            <Radio className="w-3 h-3 text-white animate-pulse" />
          </span>
        )}
      </motion.button>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-20 left-0 w-[92vw] sm:w-[460px] max-w-[460px] h-[600px] bg-white rounded-3xl shadow-2xl border border-brand-gold-600/20 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-green-900 to-brand-green-800 p-4 border-b border-brand-gold-500/30 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-brand-gold-100 to-brand-gold-500 p-0.5 shadow-md flex items-center justify-center text-brand-green-900 font-extrabold text-base border border-brand-gold-100/30">
                  🇸🇦
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-base text-brand-gold-100 font-sans">أبو سعود (صوت وكتابة)</h3>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  </div>
                  <p className="text-xs text-gray-200">الوطن للخدمات العقارية • بإشراف أ. ماجد العميري</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                  title="إعدادات الصوت"
                  className={`p-1.5 rounded-full hover:bg-brand-green-800 transition cursor-pointer ${showVoiceSettings ? 'text-brand-gold-400 bg-brand-green-950/40' : 'text-gray-200'}`}
                >
                  <Settings className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-brand-green-800 text-gray-200 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Expanded Voice Settings Panel */}
            <AnimatePresence>
              {showVoiceSettings && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-brand-green-950 text-white px-4 py-3 border-b border-brand-gold-600/20 text-xs flex flex-col gap-3 overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-brand-green-900 pb-1.5">
                    <span className="font-extrabold text-brand-gold-300">⚙️ إعدادات مستشار الصوت (أبو سعود):</span>
                    <button 
                      onClick={() => setShowVoiceSettings(false)}
                      className="text-brand-gold-400 font-bold hover:underline cursor-pointer"
                    >
                      حفظ وإغلاق ✕
                    </button>
                  </div>

                  {/* Voice Selector Dropdown */}
                  <div className="space-y-1">
                    <label className="text-gray-300 font-bold block text-[10px]">اختر معلق الصوت (نوصي بأصوات الرجال الطبيعية للواقعية):</label>
                    {availableVoices.length > 0 ? (
                      <select
                        value={selectedVoiceName}
                        onChange={(e) => {
                          setSelectedVoiceName(e.target.value);
                          stopSpeaking();
                        }}
                        className="w-full bg-brand-green-900 border border-brand-gold-500/30 rounded-lg p-1.5 text-white outline-none font-sans text-xs"
                      >
                        {availableVoices.map((v) => {
                          const nameLower = v.name.toLowerCase();
                          const isMale = nameLower.includes('naif') || 
                                         nameLower.includes('maged') || 
                                         nameLower.includes('khalid') || 
                                         nameLower.includes('tarik') || 
                                         nameLower.includes('hassan') || 
                                         nameLower.includes('zayd') || 
                                         nameLower.includes('male') ||
                                         nameLower.includes('shakir') ||
                                         nameLower.includes('hamdan');
                          const isSaudi = v.lang.toLowerCase() === 'ar-sa';
                          
                          let labelSuffix = '';
                          if (isSaudi && isMale) {
                            labelSuffix = ' (🇸🇦 صوت رجل سعودي طبيعي ممتاز)';
                          } else if (isMale) {
                            labelSuffix = ' (👨‍💼 صوت رجل عربي طبيعي)';
                          } else if (isSaudi) {
                            labelSuffix = ' (🇸🇦 لهجة سعودية)';
                          } else {
                            labelSuffix = ' (عربي)';
                          }

                          return (
                            <option key={v.name} value={v.name}>
                              {v.name.replace('Microsoft', 'مايكروسوفت').replace('Google', 'جوجل')}{labelSuffix}
                            </option>
                          );
                        })}
                      </select>
                    ) : (
                      <p className="text-brand-gold-300 text-[10px] italic">
                        جاري تهيئة قائمة الأصوات الطبيعية من متصفحك.. الرجاء الانتظار ثانية.
                      </p>
                    )}
                  </div>

                  {/* Audio Advice Banner */}
                  <div className="bg-brand-green-900/60 border border-brand-gold-500/20 rounded-xl p-2 text-[10px] leading-relaxed text-gray-200">
                    💡 **نصيحة لصوت رجالي فائق الواقعية:**
                    <br />
                    للحصول على نبرة **رجل سعودي حقيقي تماماً وعفوية**، ننصحك بتصفح المنصة عبر **متصفح Microsoft Edge** واختيار صوت **"Naif"** (نايف)، أو عبر **Apple Safari/آيفون** واختيار صوت **"Maged"** (ماجد)، حيث تقدم هذه الأنظمة تقنية القراءة البشرية الطبيعية الدقيقة بلهجة نجدية دافئة.
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      type="button"
                      onClick={() => setIsAutoPlaySpeech(!isAutoPlaySpeech)}
                      className={`p-2 rounded-xl border flex items-center justify-center gap-2 transition cursor-pointer text-[11px] ${
                        isAutoPlaySpeech 
                          ? 'bg-brand-gold-600 text-white border-brand-gold-500 font-extrabold' 
                          : 'bg-brand-green-900/40 text-gray-300 border-brand-green-800'
                      }`}
                    >
                      {isAutoPlaySpeech ? <Volume2 className="w-4 h-4 text-brand-gold-100" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
                      <span>النطق التلقائي: {isAutoPlaySpeech ? 'مفعّل' : 'ملغي'}</span>
                    </button>
                    
                    <button 
                      type="button"
                      onClick={stopSpeaking}
                      disabled={!playingMessageId}
                      className="p-2 rounded-xl bg-red-950 text-red-200 border border-red-900/50 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50 text-[11px]"
                    >
                      <Square className="w-4 h-4" />
                      <span>إيقاف الصوت الجاري</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Status Bar */}
            <div className="bg-brand-gold-50/50 border-b border-brand-gold-100 px-4 py-2 flex items-center gap-2 justify-between text-[11px] text-brand-gold-800 shrink-0">
              <div className="flex items-center gap-1.5">
                <Radio className={`w-3.5 h-3.5 ${playingMessageId ? 'text-red-500 animate-pulse' : 'text-brand-gold-600'}`} />
                <span>الذكاء الاصطناعي الصوتي والمكتوب بلهجة سعودية حقيقية ☕️</span>
              </div>
              <div className="font-extrabold flex items-center gap-1">
                <span>تحدث أو اكتب</span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-600"></span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/70">
              {messages.map((m) => {
                const isMessageSpeaking = playingMessageId === m.id;
                return (
                  <div 
                    key={m.id} 
                    className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'} items-start gap-2`}
                  >
                    {/* User profile picture */}
                    {m.role === 'user' && (
                      <div className="h-8 w-8 rounded-full bg-brand-gold-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                    
                    <div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm font-sans relative group ${
                      m.role === 'user'
                        ? 'bg-brand-gold-150 text-brand-gold-950 rounded-tr-none border border-brand-gold-250'
                        : isMessageSpeaking
                          ? 'bg-brand-green-50 text-brand-green-950 rounded-tl-none border-2 border-brand-green-600/40 ring-2 ring-brand-green-500/10'
                          : 'bg-white text-gray-800 rounded-tl-none border border-slate-100'
                    }`}>
                      {/* Preserve line breaks */}
                      {m.content.split('\n').map((line, i) => (
                        <p key={i} className={line.trim() === '' ? 'h-2' : 'my-0.5'}>{line}</p>
                      ))}

                      {/* Interactive Controls Bar inside Message Card */}
                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-dashed border-slate-100 text-[11px] text-gray-400">
                        <span className="font-mono text-[10px]">
                          {m.timestamp.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        
                        {/* Audio play/stop control button */}
                        <button
                          type="button"
                          onClick={() => handleToggleSpeakMessage(m.id, m.content)}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full transition cursor-pointer text-xs ${
                            isMessageSpeaking
                              ? 'bg-red-100 text-red-800 font-bold hover:bg-red-200'
                              : m.role === 'user'
                                ? 'bg-brand-gold-200 text-brand-gold-900 hover:bg-brand-gold-300'
                                : 'bg-brand-green-50 text-brand-green-800 hover:bg-brand-green-100'
                          }`}
                          title={isMessageSpeaking ? "إيقاف الصوت" : "استمع للمستشار أبو سعود"}
                        >
                          {isMessageSpeaking ? (
                            <>
                              <Square className="w-3 h-3 text-red-600 fill-red-600" />
                              <span className="animate-pulse">إيقاف الصوت 🛑</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3 text-brand-green-700" />
                              <span>اسمع الصوت 🔊</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Real-time audio waveform animation when this specific message is speaking */}
                      {isMessageSpeaking && (
                        <div className="absolute top-2 left-2 flex items-center gap-0.5 bg-brand-green-800/10 px-2 py-1 rounded-full border border-brand-green-500/20">
                          <span className="h-3 w-0.5 bg-brand-green-600 rounded animate-[bounce_1s_infinite_100ms]"></span>
                          <span className="h-4.5 w-0.5 bg-brand-green-600 rounded animate-[bounce_1.2s_infinite_300ms]"></span>
                          <span className="h-3 w-0.5 bg-brand-green-600 rounded animate-[bounce_0.8s_infinite_500ms]"></span>
                        </div>
                      )}
                    </div>

                    {/* AI / Model profile badge */}
                    {m.role === 'model' && (
                      <div className={`h-8 w-8 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0 shadow border transition duration-300 ${
                        isMessageSpeaking 
                          ? 'bg-brand-gold-500 border-brand-gold-600 animate-pulse' 
                          : 'bg-brand-green-800 border-brand-gold-500/20'
                      }`}>
                        <Sparkles className="w-4 h-4 text-brand-gold-400" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-end items-start gap-2">
                  <div className="max-w-[82%] bg-white rounded-2xl rounded-tl-none px-4 py-3 text-sm text-gray-500 border border-slate-100 shadow-sm flex items-center gap-2">
                    <span className="flex gap-1">
                      <span className="h-2 w-2 bg-brand-green-700 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="h-2 w-2 bg-brand-green-700 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="h-2 w-2 bg-brand-green-700 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </span>
                    <span className="text-xs text-brand-green-800 font-bold">أبو سعود يكتب لك ردّاً وافياً... ☕️</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-brand-green-800 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow">
                    <Sparkles className="w-4 h-4 text-brand-gold-400" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions Scroll */}
            <div className="p-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp.prompt)}
                  disabled={isLoading}
                  className="px-3 py-1.5 bg-brand-green-50 hover:bg-brand-green-100 text-brand-green-800 border border-brand-green-200/50 rounded-full text-xs font-bold transition duration-300 cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Input Form with Voice Dictation */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
            >
              {/* Voice input button */}
              <button
                type="button"
                onClick={handleToggleListening}
                className={`h-11 w-11 rounded-2xl flex items-center justify-center shadow-sm transition shrink-0 cursor-pointer ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
                    : 'bg-brand-green-50 hover:bg-brand-green-100 text-brand-green-800 border border-brand-green-200/40'
                }`}
                title={isListening ? "انقر لإيقاف الاستماع" : "انقر للتحدث بصوتك مباشرة للمستشار"}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5 text-white" />
                ) : (
                  <Mic className="w-5 h-5 text-brand-green-800" />
                )}
              </button>

              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? "جاري الاستماع لصوتك.. تكلم الآن طال عمرك 🎤" : "تكلم بصوتك أو اكتب هنا للاستشارة..."}
                  disabled={isLoading}
                  className={`w-full bg-slate-50 border border-slate-200 focus:border-brand-green-700 focus:ring-1 focus:ring-brand-green-700 rounded-2xl px-4 py-2.5 text-sm outline-none transition disabled:opacity-70 font-sans ${
                    isListening ? 'border-red-400 bg-red-50/20 text-red-900 placeholder-red-500' : ''
                  }`}
                />
                
                {isListening && (
                  <span className="absolute left-3 top-3.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="h-11 w-11 rounded-2xl bg-gradient-to-r from-brand-gold-600 to-brand-gold-700 text-white flex items-center justify-center shadow-md hover:from-brand-gold-700 hover:to-brand-gold-800 transition cursor-pointer disabled:opacity-50 shrink-0"
              >
                <Send className="w-5 h-5 transform rotate-180 text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
