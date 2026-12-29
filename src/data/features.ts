import type { Lang } from '../i18n/lang';
import type { IconName } from './icons';

type Copy = { title: string; body: string };
type Feature = { icon: IconName; en: Copy; hi: Copy };
type Group = { en: string; hi: string; features: Feature[] };

/** Every shipped feature, shown on /features/ and /hi/features/. Describe only what the app does today. */
export const FEATURE_GROUPS: Group[] = [
  {
    en: 'Getting everything in',
    hi: 'जानकारी जोड़ना',
    features: [
      {
        icon: 'account_balance',
        en: { title: 'All your assets', body: 'Bank accounts, FDs, PPF, mutual funds, insurance, property. Each one has its own page with the details your family would need.' },
        hi: { title: 'आपकी सारी संपत्तियाँ', body: 'बैंक खाते, FD, PPF, म्यूचुअल फंड, बीमा, प्रॉपर्टी। हर एक का अपना पेज है, जिसमें वे बातें लिखी होती हैं जो परिवार को चाहिए होंगी।' },
      },
      {
        icon: 'upload_file',
        en: { title: 'Fill from a document', body: 'Upload or photograph a policy and eKosha fills in the form. Suggested fields are marked, and nothing is saved until you have checked them.' },
        hi: { title: 'दस्तावेज़ से भरें', body: 'पॉलिसी अपलोड करें या उसकी फ़ोटो लें, फ़ॉर्म eKosha भर देगा। जो उसने भरा है उस पर निशान रहता है। आप जाँच लें, तभी सेव होता है।' },
      },
      {
        icon: 'description',
        en: { title: 'Statement import', body: 'Works with CAMS, KFintech, NSDL and CDSL. You get one asset per scheme or holding. Names and identifiers come in, values do not, and we do not keep the statement.' },
        hi: { title: 'स्टेटमेंट से जोड़ें', body: 'CAMS, KFintech, NSDL और CDSL के स्टेटमेंट चलते हैं। हर स्कीम या होल्डिंग की एक अलग एंट्री बन जाती है। सिर्फ़ नाम और पहचान संख्या ली जाती है, रकम नहीं। स्टेटमेंट हम अपने पास नहीं रखते।' },
      },
      {
        icon: 'location_on',
        en: { title: 'Find your bank branch', body: "Don't have the IFSC code? Pick the bank, state, city and branch, and it is filled in." },
        hi: { title: 'बैंक की शाखा खोजें', body: 'IFSC कोड याद नहीं? बैंक, राज्य, शहर और शाखा चुनिए, कोड भर जाएगा।' },
      },
      {
        icon: 'trending_up',
        en: { title: 'Find your fund scheme', body: 'Type part of the name. The fund house, scheme, plan and option follow.' },
        hi: { title: 'फंड स्कीम खोजें', body: 'नाम का थोड़ा हिस्सा लिखिए। फंड हाउस, स्कीम, प्लान और विकल्प अपने-आप भर जाएँगे।' },
      },
      {
        icon: 'attach_file',
        en: { title: 'Paperwork with the asset', body: 'Attach the policy PDF, a photo of the deed or a statement to the asset it belongs to. Family you share that asset with can open it too.' },
        hi: { title: 'कागज़ भी साथ में', body: 'पॉलिसी का PDF, रजिस्ट्री की फ़ोटो या स्टेटमेंट उसी संपत्ति के साथ लगाकर रखें। जिनके साथ वह संपत्ति साझा है, वे भी इसे खोल सकते हैं।' },
      },
    ],
  },
  {
    en: 'Family and sharing',
    hi: 'परिवार और साझा करना',
    features: [
      {
        icon: 'group',
        en: { title: 'Share one asset, or all of them', body: 'You choose the person, what they see, and whether they can edit.' },
        hi: { title: 'एक चीज़ साझा करें, या सब कुछ', body: 'किसे दिखाना है, क्या दिखाना है और वे बदल सकें या नहीं, यह आप चुनते हैं।' },
      },
      {
        icon: 'assignment_ind',
        en: { title: 'Nominees and co-owners', body: 'Record them against each asset. When someone asks who is named on the LIC policy, the answer is already there.' },
        hi: { title: 'नॉमिनी और सह-स्वामी', body: 'हर संपत्ति के साथ उनका नाम दर्ज करें। कोई पूछे कि LIC पॉलिसी में किसका नाम है, तो जवाब तैयार मिलेगा।' },
      },
      {
        icon: 'dashboard',
        en: { title: 'Group it your way', body: 'See the list by type, by institution or by nominee. Open any entry to check who it is shared with.' },
        hi: { title: 'अपने हिसाब से देखें', body: 'सूची को प्रकार, संस्था या नॉमिनी के हिसाब से देखें। कोई भी एंट्री खोलकर देख लें कि वह किसके साथ साझा है।' },
      },
      {
        icon: 'checklist',
        en: { title: 'Vault setup checklist', body: 'Seven steps: bank, insurance, investments, retirement, property, a nominee and a family share. Do them in any order.' },
        hi: { title: 'वॉल्ट सेटअप चेकलिस्ट', body: 'सात चरण हैं: बैंक, बीमा, निवेश, रिटायरमेंट, प्रॉपर्टी, एक नॉमिनी और परिवार में किसी एक के साथ साझा करना।' },
      },
    ],
  },
  {
    en: 'Staying up to date',
    hi: 'समय पर याद दिलाना',
    features: [
      {
        icon: 'notifications',
        en: { title: 'Renewal reminders', body: 'For premiums, FDs and PPF dates. They arrive 7 days, 3 days and 1 day before, then on the day itself. If several fall together you get a single summary.' },
        hi: { title: 'नवीनीकरण रिमाइंडर', body: 'प्रीमियम, FD और PPF की तारीख़ों के लिए। 7 दिन, 3 दिन और 1 दिन पहले, फिर उसी दिन। एक साथ कई हों तो एक ही संदेश आता है।' },
      },
      {
        icon: 'calendar_month',
        en: { title: 'Upcoming renewals', body: "What's overdue, what's due this week and what's coming in the next 30 days. Once you've renewed something, changing the date takes two taps." },
        hi: { title: 'आगामी नवीनीकरण', body: 'क्या बकाया है, इस हफ़्ते क्या भरना है और अगले 30 दिनों में क्या आने वाला है। नवीनीकरण हो जाए तो दो टैप में नई तारीख़ डाल दें।' },
      },
      {
        icon: 'tune',
        en: { title: 'Notifications you control', body: 'Turn push and email on or off separately for reminders, nudges and updates.' },
        hi: { title: 'सूचनाएँ आपकी मर्ज़ी से', body: 'रिमाइंडर, सुझाव और अपडेट के लिए पुश और ईमेल अलग-अलग चालू या बंद करें।' },
      },
    ],
  },
  {
    en: 'Privacy and everyday use',
    hi: 'प्राइवेसी और रोज़ का इस्तेमाल',
    features: [
      {
        icon: 'lock',
        en: { title: 'Encrypted and private', body: 'Asset details and documents are encrypted before they are stored. Only you and the people you have shared with can open them.' },
        hi: { title: 'निजी और एन्क्रिप्टेड', body: 'संपत्ति की जानकारी और दस्तावेज़ सेव होने से पहले एन्क्रिप्ट किए जाते हैं। उन्हें सिर्फ़ आप और वे लोग खोल सकते हैं जिनके साथ आपने साझा किया है।' },
      },
      {
        icon: 'devices',
        en: { title: 'Android and the web', body: 'Add a policy on your phone and it is on your laptop as well.' },
        hi: { title: 'Android और वेब', body: 'फ़ोन पर पॉलिसी जोड़िए, लैपटॉप पर भी दिख जाएगी।' },
      },
      {
        icon: 'translate',
        en: { title: 'Available in Hindi', body: 'Switch the whole app to हिन्दी in Settings. Whatever you typed yourself stays the way you wrote it.' },
        hi: { title: 'हिन्दी में भी', body: 'सेटिंग्स में जाकर पूरा ऐप हिन्दी में कर लें। जो आपने खुद लिखा है, वह वैसा ही रहता है।' },
      },
      {
        icon: 'search',
        en: { title: 'Search', body: 'Type "HDFC" and see everything you hold with them. Search runs on your device, so nothing you type is sent anywhere.' },
        hi: { title: 'खोजें', body: '"HDFC" लिखिए और उनसे जुड़ी हर चीज़ सामने आ जाएगी। खोज आपके फ़ोन पर ही होती है, आपका लिखा कहीं भेजा नहीं जाता।' },
      },
      {
        icon: 'help',
        en: { title: 'Help inside the app', body: 'A plain Help page in English and Hindi. You can replay the tour or write to us from there.' },
        hi: { title: 'ऐप में ही मदद', body: 'अंग्रेज़ी और हिन्दी में आसान हेल्प पेज। वहीं से टूर दोबारा देखें या हमें लिखें।' },
      },
    ],
  },
];

/** The six shown on the homepage. Some join two entries from the full list. */
export const HOME_FEATURES: Feature[] = [
  {
    icon: 'upload_file',
    en: { title: 'Less typing', body: 'Photograph a policy, or upload your CAMS or NSDL statement. eKosha fills in what it can and you check it before saving.' },
    hi: { title: 'टाइप कम करना पड़ता है', body: 'पॉलिसी की फ़ोटो लें, या CAMS या NSDL स्टेटमेंट अपलोड करें। जितना हो सके eKosha भर देता है, सेव करने से पहले आप जाँच लें।' },
  },
  {
    icon: 'group',
    en: { title: 'Sharing you control', body: 'One asset or the whole vault. View only, or edit as well.' },
    hi: { title: 'साझा करना आपके हाथ में', body: 'एक चीज़ या पूरा वॉल्ट। सिर्फ़ देखने के लिए, या बदलने के लिए भी।' },
  },
  {
    icon: 'assignment_ind',
    en: { title: 'Nominees and co-owners', body: 'Record who is named on each asset, so your family is not guessing when the bank asks.' },
    hi: { title: 'नॉमिनी और सह-स्वामी', body: 'हर संपत्ति में किसका नाम है, यह दर्ज रहता है। बैंक पूछे तो परिवार को अंदाज़ा नहीं लगाना पड़ता।' },
  },
  {
    icon: 'notifications',
    en: { title: 'Renewal reminders', body: 'Premiums, FD maturities, PPF dates. Add one once and we will remind you before it arrives.' },
    hi: { title: 'नवीनीकरण रिमाइंडर', body: 'प्रीमियम, FD की मैच्योरिटी, PPF की तारीख़। एक बार डाल दें, वक़्त से पहले याद दिला देंगे।' },
  },
  {
    icon: 'attach_file',
    en: { title: 'The paperwork, attached', body: 'Keep the policy PDF or a photo of the deed with the asset it belongs to. Nobody has to search the cupboard for it.' },
    hi: { title: 'कागज़ भी साथ में', body: 'पॉलिसी का PDF या रजिस्ट्री की फ़ोटो उसी संपत्ति के साथ रखें। अलमारी में ढूँढने की ज़रूरत नहीं।' },
  },
  {
    icon: 'translate',
    en: { title: 'English or हिन्दी', body: 'The whole app works in both, on Android and in any browser.' },
    hi: { title: 'हिन्दी या English', body: 'पूरा ऐप दोनों भाषाओं में चलता है, Android पर भी और ब्राउज़र में भी।' },
  },
];

export const featureCopy = (feature: Feature, lang: Lang): Copy => feature[lang];
