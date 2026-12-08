import { DistrictId, Lang, VehicleId } from '../data/shetkariData';

export interface TranslationSet {
  brand: string;
  tag: string;
  demo: string;
  hello: string;
  titleLine1: string;
  titleLine2: string;
  intro: string;
  crop: string;
  cropSearchPlaceholder: string;
  quantity: string;
  quintal: string;
  location: string;
  myLocation: string;
  useLocation: string;
  locationOr: string;
  vehicle: string;
  compare: string;
  dataHint: string;
  resultsEyebrow: string;
  resultsTitle: string;
  best: string;
  bestFor: string;
  net: string;
  headline: string;
  perQ: string;
  less: string;
  fresh: string;
  recent: string;
  stale: string;
  distance: string;
  time: string;
  minUnit: string;
  fromPrefix: string;
  openBreakdown: string;
  footnote: string;
  edit: string;
  backResults: string;
  breakdownEyebrow: string;
  breakdownTitle: string;
  why: string;
  gross: string;
  transport: string;
  hamali: string;
  commission: string;
  weighing: string;
  marketFee: string;
  other: string;
  netLabel: string;
  editable: string;
  backCompare: string;
  footer: string;
  listen: string;
  districts: Record<DistrictId, string>;
  vehicles: Record<VehicleId, string>;
  costReasons: (bestName: string, bestCost: string, currentCost: string) => string;
  loading: string;
  geoSuccess: string;
  geoError: string;
  voice: string;
  noPrices: string;
  offline: string;
  noCropsMatch: string;
  documentTitle: string;
}

export const TRANSLATIONS: Record<Lang, TranslationSet> = {
  mr: {
    brand: 'शेतकरी मित्र',
    tag: 'तुमचा शेतीचा सोबती',
    demo: 'उदाहरण डेटा · थेट भाव नाही',
    hello: 'नमस्कार शेतकरी मित्रा',
    titleLine1: 'आज कुठे विकल्यास',
    titleLine2: 'जास्त पैसे मिळतील?',
    intro: 'भावासोबत प्रवास आणि बाजाराचा खर्चही पाहूया.',
    crop: 'तुमचे पीक निवडा',
    cropSearchPlaceholder: 'पीक शोधा',
    quantity: 'किती माल आहे?',
    quintal: 'क्विंटल',
    location: 'तुमचे ठिकाण',
    myLocation: 'माझे ठिकाण',
    useLocation: 'माझे ठिकाण वापरा',
    locationOr: 'किंवा जिल्हा निवडा',
    vehicle: 'माल कसा नेणार?',
    compare: 'जवळचे बाजार पाहा',
    dataHint: 'भाव उदाहरणासाठी आहेत. जाण्यापूर्वी बाजारात खात्री करा.',
    resultsEyebrow: 'तुमच्या मालासाठी बाजार',
    resultsTitle: 'आज विक्रीसाठी उत्तम ठिकाण',
    best: 'तुमच्यासाठी उत्तम',
    bestFor: 'तुमच्यासाठी उत्तम',
    net: 'हातात अंदाजे',
    headline: 'बाजारभाव',
    perQ: 'प्रति क्विंटल',
    less: 'उदाहरण नफ्यापेक्षा कमी',
    fresh: 'उदाहरण तारीख आज',
    recent: 'उदाहरण तारीख नवी',
    stale: 'उदाहरण तारीख जुनी · तपासा',
    distance: 'अंतर',
    time: 'प्रवास',
    minUnit: 'मि.',
    fromPrefix: 'ठिकाण: ',
    openBreakdown: 'खर्चाचा हिशोब पाहा',
    footnote: 'सर्व भाव, अंतर आणि खर्च उदाहरणासाठी आहेत. प्रत्यक्ष भाव व खर्च वेगळे असू शकतात.',
    edit: 'माहिती बदला',
    backResults: 'बाजारांच्या यादीत जा',
    breakdownEyebrow: 'खर्चाचा हिशोब',
    breakdownTitle: 'तुमच्या हातात किती?',
    why: 'हे ठिकाण का?',
    gross: 'एकूण विक्री',
    transport: 'वाहतूक',
    hamali: 'हमाली / चढ-उतार',
    commission: 'आडत / कमिशन',
    weighing: 'तोलाई',
    marketFee: 'बाजार शुल्क',
    other: 'इतर खर्च',
    netLabel: 'अंदाजे हातात',
    editable: 'खर्च बदलण्यासाठी रकमेवर टॅप करा. एकूण लगेच बदलेल.',
    backCompare: 'बाजारांची तुलना पाहा',
    footer: 'तुमच्या शेताचा, तुमच्या निर्णयाचा सोबती',
    listen: 'ऐकून घ्या',
    districts: {
      pune: 'पुणे',
      nashik: 'नाशिक',
      satara: 'सातारा',
      ahilyanagar: 'अहिल्यानगर',
      solapur: 'सोलापूर',
    },
    vehicles: {
      own: 'स्वतःचे वाहन',
      hired: 'भाड्याचा टेम्पो',
      shared: 'शेअर ट्रक',
    },
    costReasons: (bestName, bestCost, currentCost) =>
      `या ठिकाणी वाहतुकीचा खर्च ${currentCost} आहे; उत्तम पर्याय ${bestName} येथे तो ${bestCost} आहे.`,
    loading: 'माहिती लोड होत आहे',
    geoSuccess: 'ठिकाण मिळाले',
    geoError: 'ठिकाण मिळाले नाही · जिल्हा निवडा',
    voice: 'तुमच्यासाठी उत्तम बाजार',
    noPrices: 'या पिकासाठी उदाहरण भाव उपलब्ध नाही',
    offline: 'ऑफलाइन · जतन केलेली उदाहरण माहिती',
    noCropsMatch: 'कोणतेही पीक सापडले नाही',
    documentTitle: 'शेतकरी मित्र · Shetkari Mitra',
  },
  hi: {
    brand: 'शेतकरी मित्र',
    tag: 'आपका खेती का साथी',
    demo: 'उदाहरण डेटा · लाइव भाव नहीं',
    hello: 'नमस्ते किसान मित्र',
    titleLine1: 'आज कहाँ बेचें',
    titleLine2: 'ताकि ज़्यादा पैसे मिलें?',
    intro: 'भाव के साथ यात्रा और मंडी का खर्च भी देखें।',
    crop: 'अपनी फसल चुनें',
    cropSearchPlaceholder: 'फसल खोजें',
    quantity: 'कितनी उपज है?',
    quintal: 'क्विंटल',
    location: 'आपका स्थान',
    myLocation: 'मेरी लोकेशन',
    useLocation: 'मेरी लोकेशन इस्तेमाल करें',
    locationOr: 'या जिला चुनें',
    vehicle: 'उपज कैसे ले जाएंगे?',
    compare: 'नज़दीकी मंडियाँ देखें',
    dataHint: 'भाव उदाहरण के लिए हैं। जाने से पहले मंडी में पुष्टि करें।',
    resultsEyebrow: 'आपकी उपज के लिए मंडियाँ',
    resultsTitle: 'आज बेचने की सबसे अच्छी जगह',
    best: 'आपके लिए बेहतर',
    bestFor: 'आपके लिए बेहतर',
    net: 'हाथ में अनुमानित',
    headline: 'मंडी भाव',
    perQ: 'प्रति क्विंटल',
    less: 'बेहतर विकल्प से कम',
    fresh: 'उदाहरण तारीख आज',
    recent: 'उदाहरण तारीख नई',
    stale: 'उदाहरण तारीख पुरानी · जाँचें',
    distance: 'दूरी',
    time: 'सफ़र',
    minUnit: 'मिनट',
    fromPrefix: 'स्थान: ',
    openBreakdown: 'खर्च का हिसाब देखें',
    footnote: 'सभी भाव, दूरी और खर्च उदाहरण हैं। असली भाव और खर्च अलग हो सकते हैं।',
    edit: 'जानकारी बदलें',
    backResults: 'मंडी सूची पर जाएँ',
    breakdownEyebrow: 'खर्च का हिसाब',
    breakdownTitle: 'हाथ में कितना बचेगा?',
    why: 'यह जगह क्यों?',
    gross: 'कुल बिक्री',
    transport: 'ढुलाई',
    hamali: 'हमाली / लोडिंग',
    commission: 'आढ़त / कमीशन',
    weighing: 'तुलाई',
    marketFee: 'मंडी शुल्क',
    other: 'अन्य खर्च',
    netLabel: 'अनुमानित हाथ में',
    editable: 'राशि बदलने के लिए रकम पर टैप करें। कुल तुरंत बदलेगा।',
    backCompare: 'मंडी तुलना देखें',
    footer: 'आपके खेत और फैसले का साथी',
    listen: 'सुनें',
    districts: {
      pune: 'पुणे',
      nashik: 'नासिक',
      satara: 'सतारा',
      ahilyanagar: 'अहिल्यानगर',
      solapur: 'सोलापुर',
    },
    vehicles: {
      own: 'अपना वाहन',
      hired: 'किराए का टेम्पो',
      shared: 'साझा ट्रक',
    },
    costReasons: (bestName, bestCost, currentCost) =>
      `इस मंडी में ढुलाई ${currentCost} है; बेहतर विकल्प ${bestName} में यह ${bestCost} है।`,
    loading: 'जानकारी लोड हो रही है',
    geoSuccess: 'लोकेशन मिल गई',
    geoError: 'लोकेशन नहीं मिली · जिला चुनें',
    voice: 'आपके लिए बेहतर मंडी',
    noPrices: 'इस फसल का उदाहरण भाव उपलब्ध नहीं है',
    offline: 'ऑफ़लाइन · सहेजी गई उदाहरण जानकारी',
    noCropsMatch: 'कोई फसल नहीं मिली',
    documentTitle: 'शेतकरी मित्र · किसान साथी',
  },
  en: {
    brand: 'Shetkari Mitra',
    tag: 'Your farming companion',
    demo: 'Sample data · Not live',
    hello: 'Hello, farmer friend',
    titleLine1: 'Where can you sell today',
    titleLine2: 'and take home more?',
    intro: 'Compare the price after travel and selling costs.',
    crop: 'Choose your crop',
    cropSearchPlaceholder: 'Search crops',
    quantity: 'How much produce?',
    quintal: 'quintals',
    location: 'Your location',
    myLocation: 'My location',
    useLocation: 'Use my location',
    locationOr: 'Or choose a district',
    vehicle: 'How will you transport it?',
    compare: 'Compare nearby mandis',
    dataHint: 'Prices are examples. Confirm with the mandi before travelling.',
    resultsEyebrow: 'Markets for your produce',
    resultsTitle: 'Best place to sell today',
    best: 'Best for you',
    bestFor: 'Best for you',
    net: 'Estimated in hand',
    headline: 'Headline price',
    perQ: 'per quintal',
    less: 'less than best option',
    fresh: 'Sample date: today',
    recent: 'Sample date: recent',
    stale: 'Sample date: old · check',
    distance: 'Distance',
    time: 'Travel',
    minUnit: 'min',
    fromPrefix: 'From ',
    openBreakdown: 'See cost breakdown',
    footnote: 'All prices, distances and costs are examples. Actual values may differ.',
    edit: 'Change details',
    backResults: 'Back to mandi list',
    breakdownEyebrow: 'Cost breakdown',
    breakdownTitle: 'How much in your hand?',
    why: 'Why this mandi?',
    gross: 'Gross sale',
    transport: 'Transport',
    hamali: 'Loading / unloading',
    commission: 'Commission',
    weighing: 'Weighing',
    marketFee: 'Market fee',
    other: 'Other costs',
    netLabel: 'Estimated in hand',
    editable: 'Tap an amount to edit it. The total updates instantly.',
    backCompare: 'Back to comparison',
    footer: 'A companion for your farm and your choices',
    listen: 'Listen',
    districts: {
      pune: 'Pune',
      nashik: 'Nashik',
      satara: 'Satara',
      ahilyanagar: 'Ahilyanagar',
      solapur: 'Solapur',
    },
    vehicles: {
      own: 'Own vehicle',
      hired: 'Hired tempo',
      shared: 'Shared truck',
    },
    costReasons: (bestName, bestCost, currentCost) =>
      `Transport here is ${currentCost}; at ${bestName}, it is ${bestCost}.`,
    loading: 'Loading information',
    geoSuccess: 'Location found',
    geoError: 'Could not get location · choose a district',
    voice: 'Best mandi for you',
    noPrices: 'No sample price for this crop',
    offline: 'Offline · saved sample data',
    noCropsMatch: 'No matching crops found',
    documentTitle: 'Shetkari Mitra · Farmer Friend',
  },
};
