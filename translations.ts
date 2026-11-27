import { LanguageCode } from '../types/scam';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'Simple English', speechLang: 'en-IN' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', speechLang: 'hi-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil', speechLang: 'ta-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu', speechLang: 'te-IN' },
  { code: 'bn', nativeLabel: 'বাংলা', englishLabel: 'Bengali', speechLang: 'bn-IN' },
  { code: 'mr', nativeLabel: 'मराठी', englishLabel: 'Marathi', speechLang: 'mr-IN' },
];

export interface ExampleScenario {
  label: string;
  text: string;
}

export interface UIStrings {
  brandTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  languageLabel: string;
  safetyRuleTitle: string;
  safetyRuleBody: string;
  privacyReminder: string;
  micTapToSpeak: string;
  micListening: string;
  micProcessing: string;
  micHelpText: string;
  inputLabel: string;
  inputPlaceholder: string;
  examplesLabel: string;
  checkButton: string;
  checkingButton: string;
  clearButton: string;
  listenAdviceButton: string;
  loadingVoiceButton: string;
  stopVoiceButton: string;
  warningSignsHeading: string;
  whyRiskyEnglishHeading: string;
  whyRiskyLocalizedHeading: string;
  safeNextStepsHeading: string;
  accuracyDisclaimer: string;
  helplineTitle: string;
  helplineSubtitle: string;
  call1930Label: string;
  portalLabel: string;
  portalHint: string;
  commonSignsTitle: string;
  commonSigns: { title: string; desc: string }[];
  privacyPromiseTitle: string;
  privacyPromiseBody: string;
  navCheck: string;
  navRules: string;
  navHelpline: string;
  examples: ExampleScenario[];
}

export const UI_TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'Check if a message or call is a scam',
    heroSubtitle:
      'Speak into the microphone or type what happened. We will check for warning signs and explain what to do next in simple words.',
    languageLabel: 'Choose Language',
    safetyRuleTitle: 'Golden Safety Rule: Never share OTP, PIN, passwords, or banking details',
    safetyRuleBody:
      'Real banks, police, and government officers will NEVER ask for your OTP, UPI PIN, ATM PIN, or password on a call or link.',
    privacyReminder:
      'Privacy tip: Do not type your real bank account number, card number, or OTP here. Just describe what they asked.',
    micTapToSpeak: 'Tap to Speak',
    micListening: 'Listening... Tap to Stop',
    micProcessing: 'Understanding your voice...',
    micHelpText: 'Tap the big microphone button and tell us what the caller or message said.',
    inputLabel: 'Or type / paste the suspicious message or call details here',
    inputPlaceholder:
      'Example: Someone called saying my bank KYC is expired and asked me to share the 6-digit OTP sent to my phone...',
    examplesLabel: 'Try an example:',
    checkButton: 'Check for Warning Signs',
    checkingButton: 'Checking carefully...',
    clearButton: 'Clear',
    listenAdviceButton: 'Listen to Advice',
    loadingVoiceButton: 'Preparing voice...',
    stopVoiceButton: 'Stop Voice',
    warningSignsHeading: 'Warning Signs Found',
    whyRiskyEnglishHeading: 'Why This Happened (Simple English)',
    whyRiskyLocalizedHeading: 'Explanation',
    safeNextStepsHeading: 'Safe Next Steps',
    accuracyDisclaimer:
      'Please note: Automated safety checks are not 100% accurate. Always verify with your bank using their official number or ask a trusted family member.',
    helplineTitle: 'Need Urgent Help? Report Cyber Fraud',
    helplineSubtitle:
      'If you already shared an OTP, PIN, or sent money to a scammer, act quickly. Call India’s official helpline right away.',
    call1930Label: 'Call Cybercrime Helpline 1930',
    portalLabel: 'Visit cybercrime.gov.in',
    portalHint: 'Official Government of India Cyber Crime Reporting Portal',
    commonSignsTitle: '4 Common Scam Tricks to Watch Out For',
    commonSigns: [
      {
        title: 'Asking for OTP, PIN, or Password',
        desc: 'No bank or delivery agent needs your OTP or UPI PIN to send you money or verify KYC.',
      },
      {
        title: 'Fake Urgency & Threats',
        desc: 'Claims your bank account, SIM card, or electricity will be cut off tonight unless you act fast.',
      },
      {
        title: 'Unknown Links & Apps',
        desc: 'Links in SMS or WhatsApp asking to update KYC, claim a prize, or install apps like AnyDesk.',
      },
      {
        title: 'QR Code to "Receive" Money',
        desc: 'Scanning a QR code or entering your UPI PIN always SENDS money out—it never puts money in.',
      },
    ],
    privacyPromiseTitle: 'No Banking Data Saved',
    privacyPromiseBody:
      'We do not collect, save, or store your messages, phone numbers, or any banking information.',
    navCheck: 'Check Message',
    navRules: 'Safety Rules',
    navHelpline: 'Helpline 1930',
    examples: [
      {
        label: 'Fake Bank KYC Call',
        text: 'A man called saying he is from SBI head office. He said my KYC is blocked today and asked me to tell him the 6-digit OTP on my phone right now.',
      },
      {
        label: 'Electricity Cut SMS',
        text: 'Dear customer your electricity power will be disconnected tonight at 9:30 PM because last month bill was not updated. Call immediately on 98XXXXXXXX and pay via link http://bit.ly/bill-pay-now.',
      },
      {
        label: 'UPI Prize QR Trap',
        text: 'Someone on WhatsApp says I won Rs 25,000 cashback. They sent a QR code and told me to scan it and enter my UPI PIN to receive the money.',
      },
      {
        label: 'Normal Family Message',
        text: 'Hi Amma, I reached the train station safely. I will call you after dinner around 8 PM.',
      },
    ],
  },
  hi: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'जांचें कि कोई संदेश या कॉल धोखाधड़ी तो नहीं है',
    heroSubtitle:
      'माइक्रोफ़ोन में बोलें या संदेश लिखें। हम खतरनाक संकेतों की जांच करेंगे और आसान भाषा में सलाह देंगे।',
    languageLabel: 'भाषा चुनें',
    safetyRuleTitle: 'ज़रूरी नियम: कभी भी OTP, PIN, पासवर्ड या बैंक की जानकारी साझा न करें',
    safetyRuleBody:
      'असली बैंक, पुलिस या सरकारी अधिकारी कभी भी फोन या लिंक पर आपका OTP, UPI PIN या पासवर्ड नहीं मांगते।',
    privacyReminder:
      'गोपनीयता सलाह: यहाँ अपना असली बैंक खाता नंबर, कार्ड नंबर या OTP न लिखें। बस बताएं कि सामने वाले ने क्या कहा।',
    micTapToSpeak: 'बोलने के लिए दबाएं',
    micListening: 'सुन रहे हैं... रोकने के लिए दबाएं',
    micProcessing: 'आपकी आवाज़ समझी जा रही है...',
    micHelpText: 'बड़ा माइक बटन दबाएं और बताएं कि कॉल या संदेश में क्या कहा गया।',
    inputLabel: 'या संदिग्ध संदेश / कॉल की बात यहाँ लिखें',
    inputPlaceholder:
      'उदाहरण: किसी ने बैंक से फोन करके कहा कि मेरा KYC बंद हो गया है और फोन पर आया OTP मांगा...',
    examplesLabel: 'उदाहरण आज़माएं:',
    checkButton: 'खतरे की जांच करें',
    checkingButton: 'जांच हो रही है...',
    clearButton: 'साफ़ करें',
    listenAdviceButton: 'सलाह सुनें',
    loadingVoiceButton: 'आवाज़ तैयार हो रही है...',
    stopVoiceButton: 'आवाज़ रोकें',
    warningSignsHeading: 'मिले हुए खतरे के संकेत',
    whyRiskyEnglishHeading: 'सरल अंग्रेज़ी में कारण (Simple English)',
    whyRiskyLocalizedHeading: 'सरल शब्दों में जानकारी',
    safeNextStepsHeading: 'सुरक्षित अगले कदम',
    accuracyDisclaimer:
      'कृपया ध्यान दें: यह स्वचालित जांच 100% सटीक नहीं होती। हमेशा अपने बैंक के असली नंबर पर या परिवार के किसी सदस्य से पुष्टि करें।',
    helplineTitle: 'तुरंत मदद चाहिए? साइबर धोखाधड़ी की रिपोर्ट करें',
    helplineSubtitle:
      'यदि आपने गलती से OTP, PIN बता दिया है या पैसे भेज दिए हैं, तो तुरंत भारत की आधिकारिक हेल्पलाइन पर कॉल करें।',
    call1930Label: 'साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें',
    portalLabel: 'cybercrime.gov.in पर जाएं',
    portalHint: 'भारत सरकार का आधिकारिक साइबर अपराध रिपोर्टिंग पोर्टल',
    commonSignsTitle: 'धोखाधड़ी के 4 आम तरीके जिनसे सावधान रहें',
    commonSigns: [
      {
        title: 'OTP, PIN या पासवर्ड मांगना',
        desc: 'पैसे भेजने या KYC के लिए कोई भी बैंक आपका OTP या UPI PIN नहीं मांगता।',
      },
      {
        title: 'झूठी जल्दी और डर दिखाना',
        desc: 'यह कहना कि आज रात बैंक खाता, सिम या बिजली कट जाएगी, तुरंत पैसे भेजें।',
      },
      {
        title: 'अनजान लिंक और ऐप',
        desc: 'SMS या WhatsApp में लिंक खोलने या AnyDesk जैसा ऐप डाउनलोड करने को कहना।',
      },
      {
        title: 'पैसे "पाने" के लिए QR कोड',
        desc: 'QR कोड स्कैन करने और UPI PIN डालने से पैसे हमेशा खाते से कटते हैं, आते नहीं हैं।',
      },
    ],
    privacyPromiseTitle: 'कोई बैंक डेटा सहेजा नहीं जाता',
    privacyPromiseBody: 'हम आपके संदेश, फोन नंबर या बैंक की कोई भी जानकारी स्टोर नहीं करते हैं।',
    navCheck: 'संदेश जांचें',
    navRules: 'सुरक्षा नियम',
    navHelpline: 'हेल्पलाइन 1930',
    examples: [
      {
        label: 'नकली बैंक KYC कॉल',
        text: 'एक व्यक्ति ने फोन करके कहा कि वह SBI बैंक से बोल रहा है और मेरा KYC बंद होने वाला है। उसने मेरे फोन पर आया 6 अंकों का OTP मांगा।',
      },
      {
        label: 'बिजली कटने का SMS',
        text: 'प्रिय ग्राहक, पिछला बिल अपडेट न होने के कारण आज रात 9:30 बजे आपकी बिजली काट दी जाएगी। तुरंत इस लिंक पर भुगतान करें।',
      },
      {
        label: 'UPI इनाम QR जाल',
        text: 'WhatsApp पर किसी ने कहा कि मुझे 25,000 रुपये का कैशबैक मिला है। पैसे पाने के लिए उसने QR कोड स्कैन करके UPI PIN डालने को कहा।',
      },
      {
        label: 'सामान्य पारिवारिक संदेश',
        text: 'नमस्ते माँ, मैं सुरक्षित स्टेशन पहुँच गया हूँ। रात 8 बजे खाने के बाद फोन करूँगा।',
      },
    ],
  },
  ta: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'செய்தி அல்லது அழைப்பு மோசடியா எனச் சரிபார்க்கவும்',
    heroSubtitle:
      'மைக்ரோஃபோனில் பேசுங்கள் அல்லது செய்தியைத் தட்டச்சு செய்யுங்கள். ஆபத்து அறிகுறிகளைச் சரிபார்த்து எளிய முறையில் விளக்குவோம்.',
    languageLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    safetyRuleTitle: 'முக்கிய விதி: OTP, PIN, கடவுச்சொல் அல்லது வங்கி விவரங்களைப் பகிராதீர்கள்',
    safetyRuleBody:
      'உண்மையான வங்கிகள், காவல்துறை அல்லது அரசு அதிகாரிகள் ஒருபோதும் உங்கள் OTP, UPI PIN அல்லது கடவுச்சொல்லைக் கேட்க மாட்டார்கள்.',
    privacyReminder:
      'தனியுரிமை குறிப்பு: உங்கள் உண்மையான வங்கி கணக்கு எண் அல்லது OTP-ஐ இங்கே உள்ளிடாதீர்கள்.',
    micTapToSpeak: 'பேச அழுத்தவும்',
    micListening: 'கேட்கிறது... நிறுத்த அழுத்தவும்',
    micProcessing: 'உங்கள் குரலைப் புரிந்துகொள்கிறோம்...',
    micHelpText: 'பெரிய மைக் பட்டனை அழுத்தி அழைப்பு அல்லது செய்தியில் என்ன சொன்னார்கள் என்று கூறுங்கள்.',
    inputLabel: 'அல்லது சந்தேகமான செய்தி / அழைப்பு விவரத்தை இங்கே எழுதுங்கள்',
    inputPlaceholder:
      'எடுத்துக்காட்டு: வங்கியில் இருந்து பேசுவதாகக் கூறி KYC முடிந்துவிட்டது என்றும் OTP சொல்லவும் என்றும் கேட்டார்கள்...',
    examplesLabel: 'உதாரணத்தை முயற்சிக்கவும்:',
    checkButton: 'ஆபத்தைச் சரிபார்க்கவும்',
    checkingButton: 'சரிபார்க்கிறது...',
    clearButton: 'அழி',
    listenAdviceButton: 'ஆலோசனையைக் கேளுங்கள்',
    loadingVoiceButton: 'குரல் தயாராகிறது...',
    stopVoiceButton: 'நிறுத்து',
    warningSignsHeading: 'கண்டறியப்பட்ட எச்சரிக்கை அறிகுறிகள்',
    whyRiskyEnglishHeading: 'Simple English Reason',
    whyRiskyLocalizedHeading: 'எளிய விளக்கம்',
    safeNextStepsHeading: 'பாதுகாப்பான அடுத்த படிகள்',
    accuracyDisclaimer:
      'கவனிக்கவும்: தானியங்கி சோதனை 100% துல்லியமானது அல்ல. எப்போதும் உங்கள் வங்கியின் அதிகாரப்பூர்வ எண்ணில் அல்லது குடும்பத்தினரிடம் சரிபார்க்கவும்.',
    helplineTitle: 'அவசர உதவி தேவையா? சைபர் மோசடியைப் புகாரளிக்கவும்',
    helplineSubtitle:
      'நீங்கள் ஏற்கனவே OTP, PIN பகிர்ந்திருந்தாலோ பணம் அனுப்பியிருந்தாலோ உடனடியாக 1930 என்ற எண்ணிற்கு அழைக்கவும்.',
    call1930Label: 'சைபர் கிரைம் உதவி எண் 1930 அழைக்கவும்',
    portalLabel: 'cybercrime.gov.in பார்க்கவும்',
    portalHint: 'இந்திய அரசின் அதிகாரப்பூர்வ சைபர் குற்றப் புகார் தளம்',
    commonSignsTitle: 'கவனிக்க வேண்டிய 4 பொதுவான மோசடி தந்திரங்கள்',
    commonSigns: [
      {
        title: 'OTP, PIN அல்லது கடவுச்சொல் கேட்டல்',
        desc: 'பணம் அனுப்பவோ KYC சரிபார்க்கவோ எந்த வங்கியும் OTP அல்லது UPI PIN கேட்காது.',
      },
      {
        title: 'அவசரம் மற்றும் பயமுறுத்தல்',
        desc: 'இன்றிரவு வங்கி கணக்கு, சிம் அல்லது மின்சாரம் துண்டிக்கப்படும் என்று மிரட்டுதல்.',
      },
      {
        title: 'தெரியாத இணைப்புகள் மற்றும் செயலிகள்',
        desc: 'SMS/WhatsApp இணைப்பைத் திறக்கவோ AnyDesk போன்ற செயலிகளை நிறுவவோ கூறுதல்.',
      },
      {
        title: 'பணம் "பெற" QR குறியீடு',
        desc: 'QR குறியீட்டை ஸ்கேன் செய்து UPI PIN உள்ளிட்டால் பணம் வெளியே போகும், வராது.',
      },
    ],
    privacyPromiseTitle: 'வங்கித் தரவு சேமிக்கப்படாது',
    privacyPromiseBody: 'உங்கள் செய்திகள், தொலைபேசி எண்கள் அல்லது வங்கி விவரங்களை நாங்கள் சேமிப்பதில்லை.',
    navCheck: 'சரிபார்',
    navRules: 'பாதுகாப்பு விதிகள்',
    navHelpline: 'உதவி 1930',
    examples: [
      {
        label: 'போலி வங்கி KYC அழைப்பு',
        text: 'SBI வங்கியில் இருந்து பேசுவதாக ஒரு நபர் அழைத்து என் KYC முடக்கப்படும் என்றும் போனுக்கு வந்த 6 இலக்க OTP-ஐச் சொல்லவும் என்றும் கேட்டார்.',
      },
      {
        label: 'மின்சாரத் துண்டிப்பு SMS',
        text: 'கட்டணம் செலுத்தாததால் இன்று இரவு 9:30 மணிக்கு மின்சாரம் துண்டிக்கப்படும். உடனே இந்த இணைப்பில் பணம் செலுத்தவும்.',
      },
      {
        label: 'UPI பரிசு QR மோசடி',
        text: 'WhatsApp-ல் 25,000 ரூபாய் பரிசு கிடைத்ததாகக் கூறி QR குறியீட்டை ஸ்கேன் செய்து UPI PIN போடச் சொன்னார்கள்.',
      },
      {
        label: 'சாதாரண குடும்பச் செய்தி',
        text: 'அம்மா, நான் ரயில் நிலையத்திற்குப் பாதுகாப்பாக வந்துவிட்டேன். இரவு 8 மணிக்குப் பேசுகிறேன்.',
      },
    ],
  },
  te: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'సందేశం లేదా కాల్ మోసమా అని తనిఖీ చేయండి',
    heroSubtitle:
      'మైక్రోఫోన్‌లో మాట్లాడండి లేదా సందేశాన్ని టైప్ చేయండి. మేము ప్రమాద సంకేతాలను తనిఖీ చేసి సులభంగా వివరిస్తాము.',
    languageLabel: 'భాషను ఎంచుకోండి',
    safetyRuleTitle: 'ముఖ్య నియమం: OTP, PIN, పాస్‌వర్డ్ లేదా బ్యాంకు వివరాలను ఎవరికీ చెప్పకండి',
    safetyRuleBody:
      'నిజమైన బ్యాంకులు, పోలీసులు లేదా ప్రభుత్వ అధికారులు ఎప్పుడూ ఫోన్ లేదా లింక్ ద్వారా OTP, UPI PIN అడగరు.',
    privacyReminder:
      'గోప్యత సూచన: మీ అసలు బ్యాంకు ఖాతా నంబర్ లేదా OTP ఇక్కడ రాయకండి.',
    micTapToSpeak: 'మాట్లాడటానికి నొక్కండి',
    micListening: 'వింటున్నాము... ఆపడానికి నొక్కండి',
    micProcessing: 'మీ మాటలను అర్థం చేసుకుంటున్నాము...',
    micHelpText: 'పెద్ద మైక్ బటన్‌ను నొక్కి వారు ఏమి చెప్పారో మాట్లాడండి.',
    inputLabel: 'లేదా అనుమానాస్పద సందేశం / కాల్ వివరాలను ఇక్కడ రాయండి',
    inputPlaceholder:
      'ఉదాహరణ: బ్యాంకు నుండి ఫోన్ చేస్తున్నానని చెప్పి KYC కోసం OTP చెప్పమని అడిగారు...',
    examplesLabel: 'ఉదాహరణ ప్రయత్నించండి:',
    checkButton: 'మోసం సంకేతాలు తనిఖీ చేయండి',
    checkingButton: 'తనిఖీ చేస్తోంది...',
    clearButton: 'తుడవండి',
    listenAdviceButton: 'సలహా వినండి',
    loadingVoiceButton: 'వాయిస్ సిద్ధమవుతోంది...',
    stopVoiceButton: 'ఆపండి',
    warningSignsHeading: 'గుర్తించిన హెచ్చరిక సంకేతాలు',
    whyRiskyEnglishHeading: 'Simple English Reason',
    whyRiskyLocalizedHeading: 'సులభమైన వివరణ',
    safeNextStepsHeading: 'సురక్షిత తదుపరి చర్యలు',
    accuracyDisclaimer:
      'గమనిక: ఆటోమేటెడ్ తనిఖీ 100% ఖచ్చితమైనది కాదు. ఎల్లప్పుడూ మీ బ్యాంకు లేదా కుటుంబ సభ్యులతో నిర్ధారించుకోండి.',
    helplineTitle: 'తక్షణ సహాయం కావాలా? సైబర్ మోసాన్ని నివేదించండి',
    helplineSubtitle:
      'మీరు ఇప్పటికే OTP, PIN చెప్పినా లేదా డబ్బు పంపినా వెంటనే 1930కు కాల్ చేయండి.',
    call1930Label: 'సైబర్ క్రైమ్ హెల్ప్‌లైన్ 1930కు కాల్ చేయండి',
    portalLabel: 'cybercrime.gov.in చూడండి',
    portalHint: 'భారత ప్రభుత్వ అధికారిక సైబర్ క్రైమ్ రిపోర్టింగ్ పోర్టల్',
    commonSignsTitle: 'జాగ్రత్తగా ఉండాల్సిన 4 సాధారణ మోసాలు',
    commonSigns: [
      {
        title: 'OTP, PIN లేదా పాస్‌వర్డ్ అడగడం',
        desc: 'డబ్బు పంపడానికి లేదా KYC కోసం ఏ బ్యాంకు OTP లేదా UPI PIN అడగదు.',
      },
      {
        title: 'నకిలీ అత్యవసరం & బెదిరింపులు',
        desc: 'ఈ రాత్రి బ్యాంకు ఖాతా, సిమ్ లేదా కరెంటు కట్ అవుతుందని భయపెట్టడం.',
      },
      {
        title: 'తెలియని లింక్‌లు & యాప్‌లు',
        desc: 'SMS/WhatsApp లింక్ నొక్కమని లేదా AnyDesk యాప్ ఇన్‌స్టాల్ చేయమని చెప్పడం.',
      },
      {
        title: 'డబ్బు "రావడానికి" QR కోడ్',
        desc: 'QR కోడ్ స్కాన్ చేసి UPI PIN వేస్తే డబ్బు బయటకు వెళ్తుంది, లోపలికి రాదు.',
      },
    ],
    privacyPromiseTitle: 'బ్యాంకు డేటా సేవ్ చేయబడదు',
    privacyPromiseBody: 'మేము మీ సందేశాలు, ఫోన్ నంబర్లు లేదా బ్యాంకు వివరాలను నిల్వ చేయము.',
    navCheck: 'తనిఖీ',
    navRules: 'భద్రతా నియమాలు',
    navHelpline: 'హెల్ప్‌లైన్ 1930',
    examples: [
      {
        label: 'నకిలీ బ్యాంకు KYC కాల్',
        text: 'SBI బ్యాంకు నుండి మాట్లాడుతున్నానని ఒకరు ఫోన్ చేసి నా KYC బ్లాక్ అవుతుందని చెప్పి 6 అంకెల OTP అడిగారు.',
      },
      {
        label: 'కరెంటు కట్ SMS',
        text: 'బిల్లు అప్‌డేట్ కానందున ఈ రాత్రి 9:30 గంటలకు మీ కరెంటు కట్ అవుతుంది. వెంటనే ఈ లింక్ ద్వారా చెల్లించండి.',
      },
      {
        label: 'UPI బహుమతి QR మోసం',
        text: 'WhatsAppలో రూ.25,000 క్యాష్‌బ్యాక్ వచ్చిందని చెప్పి డబ్బు పొందడానికి QR కోడ్ స్కాన్ చేసి UPI PIN వేయమన్నారు.',
      },
      {
        label: 'సాధారణ కుటుంబ సందేశం',
        text: 'అమ్మా, నేను రైల్వే స్టేషన్‌కు క్షేమంగా చేరుకున్నాను. రాత్రి 8 గంటలకు ఫోన్ చేస్తాను.',
      },
    ],
  },
  bn: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'মেসেজ বা কলটি প্রতারণা কিনা যাচাই করুন',
    heroSubtitle:
      'মাইক্রোফোনে বলুন অথবা মেসেজটি লিখুন। আমরা সতর্কতামূলক চিহ্ন খুঁজে সহজ ভাষায় পরামর্শ দেব।',
    languageLabel: 'ভাষা নির্বাচন করুন',
    safetyRuleTitle: 'জরুরি নিয়ম: কখনো OTP, PIN, পাসওয়ার্ড বা ব্যাংকের তথ্য শেয়ার করবেন না',
    safetyRuleBody:
      'আসল ব্যাংক, পুলিশ বা সরকারি অফিস কখনোই ফোন বা লিঙ্কে আপনার OTP, UPI PIN বা পাসওয়ার্ড চায় না।',
    privacyReminder:
      'গোপনীয়তা পরামর্শ: এখানে আপনার আসল ব্যাংক অ্যাকাউন্ট নম্বর বা OTP লিখবেন না। শুধু তারা কী বলেছে তা জানান।',
    micTapToSpeak: 'কথা বলতে চাপুন',
    micListening: 'শুনছি... থামাতে চাপুন',
    micProcessing: 'আপনার কথা বোঝা হচ্ছে...',
    micHelpText: 'বড় মাইক্রোফোন বোতামে চাপ দিয়ে কল বা মেসেজের কথা বলুন।',
    inputLabel: 'অথবা সন্দেহজনক মেসেজ / কলের বিবরণ এখানে লিখুন',
    inputPlaceholder:
      'উদাহরণ: কেউ ব্যাংক থেকে ফোন করে বলল আমার KYC বন্ধ হয়ে যাবে এবং ফোনে আসা OTP চাইল...',
    examplesLabel: 'উদাহরণ দেখুন:',
    checkButton: 'সতর্কতা যাচাই করুন',
    checkingButton: 'যাচাই করা হচ্ছে...',
    clearButton: 'মুছুন',
    listenAdviceButton: 'পরামর্শ শুনুন',
    loadingVoiceButton: 'কণ্ঠস্বর তৈরি হচ্ছে...',
    stopVoiceButton: 'থামান',
    warningSignsHeading: 'পাওয়া সতর্কতামূলক চিহ্ন',
    whyRiskyEnglishHeading: 'Simple English Reason',
    whyRiskyLocalizedHeading: 'সহজ ভাষায় ব্যাখ্যা',
    safeNextStepsHeading: 'নিরাপদ পরবর্তী পদক্ষেপ',
    accuracyDisclaimer:
      'মনে রাখবেন: স্বয়ংক্রিয় যাচাই ১০০% নির্ভুল নয়। সবসময় আপনার ব্যাংকের আসল নম্বরে বা পরিবারের কারও সাথে যাচাই করুন।',
    helplineTitle: 'জরুরি সাহায্য দরকার? সাইবার প্রতারণার অভিযোগ জানান',
    helplineSubtitle:
      'আপনি যদি ইতিমধ্যে OTP, PIN দিয়ে থাকেন বা টাকা পাঠিয়ে থাকেন, অবিলম্বে ১৯৩০ নম্বরে কল করুন।',
    call1930Label: 'সাইবার ক্রাইম হেল্পলাইন ১৯৩০-এ কল করুন',
    portalLabel: 'cybercrime.gov.in দেখুন',
    portalHint: 'ভারত সরকারের অফিসিয়াল সাইবার ক্রাইম রিপোর্টিং পোর্টাল',
    commonSignsTitle: 'সতর্ক থাকার ৪টি সাধারণ প্রতারণার কৌশল',
    commonSigns: [
      {
        title: 'OTP, PIN বা পাসওয়ার্ড চাওয়া',
        desc: 'টাকা পাঠাতে বা KYC করতে কোনো ব্যাংক OTP বা UPI PIN চায় না।',
      },
      {
        title: 'মিথ্যা তাড়াহুড়ো ও ভয় দেখানো',
        desc: 'আজ রাতেই অ্যাকাউন্ট, সিম বা বিদ্যুৎ কেটে দেওয়া হবে বলে ভয় দেখানো।',
      },
      {
        title: 'অজানা লিঙ্ক ও অ্যাপ',
        desc: 'SMS বা WhatsApp লিঙ্কে ক্লিক করতে বা AnyDesk অ্যাপ ইনস্টল করতে বলা।',
      },
      {
        title: 'টাকা "পাওয়ার" জন্য QR কোড',
        desc: 'QR কোড স্ক্যান করে UPI PIN দিলে টাকা সবসময় কাটে, কখনো আসে না।',
      },
    ],
    privacyPromiseTitle: 'কোনো ব্যাংক তথ্য সংরক্ষণ করা হয় না',
    privacyPromiseBody: 'আমরা আপনার মেসেজ, ফোন নম্বর বা কোনো ব্যাংক তথ্য জমা রাখি না।',
    navCheck: 'যাচাই করুন',
    navRules: 'নিরাপত্তা নিয়ম',
    navHelpline: 'হেল্পলাইন ১৯৩০',
    examples: [
      {
        label: 'ভুয়ো ব্যাংক KYC কল',
        text: 'একজন ফোন করে বলল সে SBI ব্যাংক থেকে বলছে। আমার KYC বন্ধ হয়ে যাবে বলে সে ফোনে আসা ৬ সংখ্যার OTP চাইল।',
      },
      {
        label: 'বিদ্যুৎ সংযোগ বিচ্ছিন্ন SMS',
        text: 'আগের বিল আপডেট না হওয়ায় আজ রাত ৯:৩০টায় আপনার বিদ্যুৎ সংযোগ কাটা হবে। অবিলম্বে এই লিঙ্কে পেমেন্ট করুন।',
      },
      {
        label: 'UPI পুরস্কার QR ফাঁদ',
        text: 'WhatsApp-এ বলল আমি ২৫,০০০ টাকা ক্যাশব্যাক জিতেছি। টাকা পেতে একটি QR কোড স্ক্যান করে UPI PIN দিতে বলল।',
      },
      {
        label: 'সাধারণ পারিবারিক মেসেজ',
        text: 'মা, আমি নিরাপদে স্টেশনে পৌঁছে গেছি। রাত ৮টায় খাওয়ার পর ফোন করব।',
      },
    ],
  },
  mr: {
    brandTitle: 'ScamShield Voice',
    heroTitle: 'संदेश किंवा कॉल फसवणूक आहे का ते तपासा',
    heroSubtitle:
      'मायक्रोफोनवर बोला किंवा संदेश टाइप करा. आम्ही धोक्याचे संकेत तपासून सोप्या शब्दांत सल्ला देऊ.',
    languageLabel: 'भाषा निवडा',
    safetyRuleTitle: 'महत्त्वाचा नियम: OTP, PIN, पासवर्ड किंवा बँक माहिती कधीही शेअर करू नका',
    safetyRuleBody:
      'खऱ्या बँका, पोलीस किंवा सरकारी अधिकारी कधीही फोनवर किंवा लिंकद्वारे तुमचा OTP, UPI PIN किंवा पासवर्ड मागत नाहीत.',
    privacyReminder:
      'गोपनीयता सूचना: येथे तुमचा खरा बँक खाते क्रमांक किंवा OTP लिहू नका. फक्त समोरच्याने काय विचारले ते सांगा.',
    micTapToSpeak: 'बोलण्यासाठी दाबा',
    micListening: 'ऐकत आहे... थांबवण्यासाठी दाबा',
    micProcessing: 'तुमचा आवाज समजून घेत आहोत...',
    micHelpText: 'मोठे माइक बटण दाबा आणि फोनवर किंवा संदेशात काय सांगितले ते बोला.',
    inputLabel: 'किंवा संशयास्पद संदेश / कॉलची माहिती येथे लिहा',
    inputPlaceholder:
      'उदाहरण: कोणीतरी बँकेतून बोलत असल्याचे सांगून KYC साठी माझ्या फोनवर आलेला OTP मागितला...',
    examplesLabel: 'उदाहरण पहा:',
    checkButton: 'धोक्याचे संकेत तपासा',
    checkingButton: 'तपासणी सुरू आहे...',
    clearButton: 'साफ करा',
    listenAdviceButton: 'सल्ला ऐका',
    loadingVoiceButton: 'आवाज तयार होत आहे...',
    stopVoiceButton: 'थांबवा',
    warningSignsHeading: 'आढळलेले धोक्याचे संकेत',
    whyRiskyEnglishHeading: 'Simple English Reason',
    whyRiskyLocalizedHeading: 'सोप्या शब्दांत माहिती',
    safeNextStepsHeading: 'सुरक्षित पुढची पावले',
    accuracyDisclaimer:
      'कृपया लक्षात घ्या: स्वयंचलित तपासणी १००% अचूक नसते. नेहमी तुमच्या बँकेच्या अधिकृत नंबरवर किंवा कुटुंबातील सदस्याकडे खात्री करा.',
    helplineTitle: 'तातडीची मदत हवी आहे? सायबर फसवणुकीची तक्रार करा',
    helplineSubtitle:
      'तुम्ही चुकून OTP, PIN सांगितला असेल किंवा पैसे पाठवले असतील तर लगेच १९३० वर कॉल करा.',
    call1930Label: 'सायबर क्राइम हेल्पलाइन १९३० वर कॉल करा',
    portalLabel: 'cybercrime.gov.in ला भेट द्या',
    portalHint: 'भारत सरकारचे अधिकृत सायबर गुन्हे तक्रार पोर्टल',
    commonSignsTitle: 'लक्षात ठेवण्यासारखे ४ सामान्य फसवणुकीचे प्रकार',
    commonSigns: [
      {
        title: 'OTP, PIN किंवा पासवर्ड मागणे',
        desc: 'पैसे पाठवण्यासाठी किंवा KYC साठी कोणतीही बँक OTP किंवा UPI PIN मागत नाही.',
      },
      {
        title: 'खोटी घाई आणि भीती दाखवणे',
        desc: 'आज रात्री खाते, सिम कार्ड किंवा वीज बंद होईल अशी भीती दाखवून पैसे मागणे.',
      },
      {
        title: 'अनोळखी लिंक आणि ॲप्स',
        desc: 'SMS/WhatsApp लिंक उघडायला किंवा AnyDesk सारखे ॲप डाउनलोड करायला सांगणे.',
      },
      {
        title: 'पैसे "मिळवण्यासाठी" QR कोड',
        desc: 'QR कोड स्कॅन करून UPI PIN टाकल्यास पैसे नेहमी खात्यातून जातात, येत नाहीत.',
      },
    ],
    privacyPromiseTitle: 'कोणतीही बँक माहिती जतन केली जात नाही',
    privacyPromiseBody: 'आम्ही तुमचे संदेश, फोन नंबर किंवा कोणतीही बँक माहिती साठवत नाही.',
    navCheck: 'तपासा',
    navRules: 'सुरक्षा नियम',
    navHelpline: 'हेल्पलाइन १९३०',
    examples: [
      {
        label: 'बनावट बँक KYC कॉल',
        text: 'एका व्यक्तीने SBI बँकेतून बोलत असल्याचे सांगून माझे KYC बंद होणार आहे असे म्हटले आणि फोनवर आलेला ६ अंकी OTP मागितला.',
      },
      {
        label: 'वीज कट होण्याचा SMS',
        text: 'मागील बिल अपडेट नसल्यामुळे आज रात्री ९:३० वाजता तुमची वीज कापली जाईल. ताबडतोब या लिंकवर पैसे भरा.',
      },
      {
        label: 'UPI बक्षीस QR सापळा',
        text: 'WhatsApp वर मला २५,००० रुपये कॅशबॅक मिळाल्याचे सांगितले आणि पैसे घेण्यासाठी QR कोड स्कॅन करून UPI PIN टाकायला सांगितले.',
      },
      {
        label: 'सामान्य कौटुंबिक संदेश',
        text: 'आई, मी सुरक्षितपणे रेल्वे स्टेशनवर पोहोचलो आहे. रात्री ८ वाजता जेवण झाल्यावर फोन करतो.',
      },
    ],
  },
};
