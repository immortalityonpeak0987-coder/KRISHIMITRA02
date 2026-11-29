import { useEffect } from 'react';

export const EXACT_TRANSLATIONS = {
  // Navigation, Header, Sidebar, Footer
  'Home': { bn: 'হোম', hi: 'होम' },
  'My Farm': { bn: 'আমার খামার', hi: 'मेरा खेत' },
  'My Plots': { bn: 'আমার জমি', hi: 'मेरे प्लॉट' },
  'Weather & Alerts': { bn: 'আবহাওয়া ও সতর্কবার্তা', hi: 'मौसम और अलर्ट' },
  'Crop Planner': { bn: 'ফসল পরিকল্পনা', hi: 'फसल योजना' },
  'Reports': { bn: 'প্রতিবেদন', hi: 'रिपोर्ट' },
  'Soil Test & Risk': { bn: 'মাটি পরীক্ষা ও ঝুঁকি', hi: 'मिट्टी जांच और जोखिम' },
  'Farm Recovery': { bn: 'খামার পুনরুদ্ধার', hi: 'खेत रिकवरी' },
  'Crop Health Map': { bn: 'ফসলের স্বাস্থ্য মানচিত্র', hi: 'फसल स्वास्थ्य मानचित्र' },
  'Data Sources': { bn: 'তথ্যসূত্র', hi: 'डेटा स्रोत' },
  'Settings': { bn: 'সেটিংস', hi: 'सेटिंग्स' },
  'About': { bn: 'সম্পর্কে', hi: 'परिचय' },
  'About Project': { bn: 'প্রকল্প সম্পর্কে', hi: 'प्रोजेक्ट परिचय' },
  'Farm Portal': { bn: 'খামার পোর্টাল', hi: 'फार्म पोर्टल' },
  'Add New Plot': { bn: 'নতুন জমি যোগ করুন', hi: 'नया प्लॉट जोड़ें' },
  '+ Add New Farm Plot': { bn: '+ নতুন খামার যোগ করুন', hi: '+ नया खेत प्लॉट जोड़ें' },
  'Add New Farm Plot': { bn: 'নতুন খামার যোগ করুন', hi: 'नया खेत प्लॉट जोड़ें' },
  'Weather, soil & next steps': { bn: 'আবহাওয়া, মাটি ও পরবর্তী কাজ', hi: 'मौसम, मिट्टी और अगले कदम' },
  'Map & plot details': { bn: 'মানচিত্র ও জমির বিবরণ', hi: 'मानचित्र और प्लॉट विवरण' },
  'Rain, heat & waterlogging': { bn: 'বৃষ্টি, তাপ ও জলজমা', hi: 'बारिश, गर्मी और जलभराव' },
  'What to grow next season': { bn: 'পরবর্তী মৌসুমে কী চাষ করবেন', hi: 'अगले सीजन में क्या उगाएं' },
  'Print summary & guidance': { bn: 'ছাপা সারাংশ ও পরামর্শ', hi: 'प्रिंट सारांश और मार्गदर्शन' },
  'Soil pH, salinity & hazard screening': { bn: 'মাটির pH, লবণাক্ততা ও ঝুঁকি যাচাই', hi: 'मिट्टी pH, लवणता और जोखिम जांच' },
  'Checklist & field notes': { bn: 'চেকলিস্ট ও খেতের নোট', hi: 'चेकलिस्ट और खेत के नोट्स' },
  'Crop greenness & soil moisture': { bn: 'স্যাটেলাইট সবুজতা ও আর্দ্রতা', hi: 'फसल हरियाली और मिट्टी की नमी' },
  'Weather & soil data sources': { bn: 'আবহাওয়া ও মাটির তথ্যের উৎস', hi: 'मौसम और मिट्टी डेटा स्रोत' },
  'Units, language & theme': { bn: 'একক, ভাষা ও থিম', hi: 'इकाई, भाषा और थीम' },
  'FARMER WORKSPACE': { bn: 'কৃষক মোড', hi: 'किसान वर्कस्पेस' },
  'FARM WORKSPACE': { bn: 'কৃষক মোড', hi: 'फार्म वर्कस्पेस' },
  'Theme': { bn: 'থিম', hi: 'थीम' },
  'Farm': { bn: 'খামার', hi: 'खेत' },
  'Tools': { bn: 'সরঞ্জাম', hi: 'उपकरण' },
  'ACTIVE PLOT': { bn: 'সক্রিয় খামার', hi: 'सक्रिय प्लॉट' },
  'ACTIVE PLOT SNAPSHOT': { bn: 'সক্রিয় খামারের সংক্ষিপ্ত চিত্র', hi: 'सक्रिय प्लॉट स्नैपशॉट' },
  'SELECT FARM PLOT': { bn: 'খামার প্লট নির্বাচন করুন', hi: 'खेत प्लॉट चुनें' },
  'FARM ALERTS & NOTIFICATIONS': { bn: 'খামার সতর্কবার্তা ও বিজ্ঞপ্তি', hi: 'खेत अलर्ट और सूचनाएं' },
  'No unread alerts.': { bn: 'কোনো অপঠিত সতর্কবার্তা নেই।', hi: 'कोई अपठित अलर्ट नहीं है।' },
  'Current Crop:': { bn: 'বর্তমান ফসল:', hi: 'वर्तमान फसल:' },
  'Smart Agriculture & Allied Sector Monitoring': { bn: 'স্মার্ট কৃষি ও অনুষঙ্গী খাত পর্যবেক্ষণ ব্যবস্থা', hi: 'स्मार्ट कृषि एवं संबद्ध क्षेत्र निगरानी प्रणाली' },
  'Smart Agriculture & Allied Sector Monitoring System': { bn: 'স্মার্ট কৃষি ও অনুষঙ্গী খাত পর্যবেক্ষণ ব্যবস্থা', hi: 'स्मार्ट कृषि एवं संबद्ध क्षेत्र निगरानी प्रणाली' },
  'Smart Agriculture & Allied Sector Monitoring System for Indian farmers, rural communities, and agricultural professionals.': {
    bn: 'ভারতীয় কৃষক, গ্রামীণ সম্প্রদায় এবং কৃষি পেশাজীবীদের জন্য স্মার্ট কৃষি ও অনুষঙ্গী খাত পর্যবেক্ষণ ব্যবস্থা।',
    hi: 'भारतीय किसानों, ग्रामीण समुदायों और कृषि पेशेवरों के लिए स्मार्ट कृषि एवं संबद्ध क्षेत्र निगरानी प्रणाली।'
  },
  'Core Features': { bn: 'মূল বৈশিষ্ট্য', hi: 'मुख्य विशेषताएं' },
  'My Farm Dashboard': { bn: 'আমার খামার ড্যাশবোর্ড', hi: 'मेरा खेत डैशबोर्ड' },
  'Printable Report': { bn: 'প্রিন্টযোগ্য প্রতিবেদন', hi: 'प्रिंट करने योग्य रिपोर्ट' },

  // Home Page
  'SEVA FIRST INNOVATION CHALLENGE – EASTERN REGION': { bn: 'সেভা ফার্স্ট ইনোভেশন চ্যালেঞ্জ – পূর্বাঞ্চল', hi: 'सेवा फर्स्ट इनोवेशन चैलेंज – पूर्वी क्षेत्र' },
  'Seva First Innovation Challenge – Eastern Region': { bn: 'সেভা ফার্স্ট ইনোভেশন চ্যালেঞ্জ – পূর্বাঞ্চল', hi: 'सेवा फर्स्ट इनोवेशन चैलेंज – पूर्वी क्षेत्र' },
  'Smart Agriculture': { bn: 'স্মার্ট কৃষি', hi: 'स्मार्ट कृषि' },
  'Simple weather, soil moisture, crop health, and recovery guidance for Indian farmers and rural communities. KRISHI-MITRA helps you make confident farming decisions with clear, plain-language information.': {
    bn: 'ভারতীয় কৃষক ও গ্রামীণ সম্প্রদায়ের জন্য সহজ আবহাওয়া, মাটির আর্দ্রতা, ফসলের স্বাস্থ্য ও পুনরুদ্ধার নির্দেশিকা। KRISHI-MITRA স্পষ্ট ও সহজ ভাষায় আপনাকে খামার সিদ্ধান্ত নিতে সাহায্য করে।',
    hi: 'भारतीय किसानों और ग्रामीण समुदायों के लिए सरल मौसम, मिट्टी की नमी, फसल स्वास्थ्य और रिकवरी मार्गदर्शन। KRISHI-MITRA आपको सरल और स्पष्ट भाषा में खेती के सही फैसले लेने में मदद करता है।'
  },
  'Open My Farm Dashboard': { bn: 'আমার খামার ড্যাশবোর্ড খুলুন', hi: 'मेरा खेत डैशबोर्ड खोलें' },
  '+ Register Your Farm': { bn: '+ আপনার খামার নিবন্ধন করুন', hi: '+ अपना खेत पंजीकृत करें' },
  'Weather': { bn: 'আবহাওয়া', hi: 'मौसम' },
  'Check Weather & Alerts': { bn: 'আবহাওয়া ও সতর্কতা দেখুন', hi: 'मौसम और अलर्ट देखें' },
  'Soil Moisture': { bn: 'মাটির আর্দ্রতা', hi: 'मिट्टी की नमी' },
  'Good': { bn: 'ভালো', hi: 'अच्छा' },
  'Check Soil Test': { bn: 'মাটি পরীক্ষা দেখুন', hi: 'मिट्टी जांच देखें' },
  'Crop Health': { bn: 'ফসলের স্বাস্থ্য', hi: 'फसल स्वास्थ्य' },
  'Healthy': { bn: 'সুস্থ', hi: 'स्वस्थ' },
  'Check Crop Map': { bn: 'ফসলের মানচিত্র দেখুন', hi: 'फसल मानचित्र देखें' },
  'Sample data shown. Register your farm for personalized information.': {
    bn: 'নমুনা তথ্য দেখানো হয়েছে। ব্যক্তিগত তথ্যের জন্য আপনার খামার নিবন্ধন করুন।',
    hi: 'नमूना डेटा दिखाया गया है। व्यक्तिगत जानकारी के लिए अपना खेत पंजीकृत करें।'
  },
  'Register Now →': { bn: 'এখন নিবন্ধন করুন →', hi: 'अभी पंजीकृत करें →' },
  'HOW KRISHI-MITRA WORKS': { bn: 'KRISHI-MITRA কীভাবে কাজ করে', hi: 'KRISHI-MITRA कैसे काम करता है' },
  'Simple Steps for Better Farming': { bn: 'উন্নত চাষাবাদের সহজ ধাপ', hi: 'बेहतर खेती के लिए सरल कदम' },
  'Register your farm, check weather and soil, plan your crops, and track recovery — all in one simple app.': {
    bn: 'আপনার খামার নিবন্ধন করুন, আবহাওয়া ও মাটি পরীক্ষা করুন, ফসল পরিকল্পনা করুন এবং পুনরুদ্ধার ট্র্যাক করুন — সব একটি সহজ অ্যাপে।',
    hi: 'अपना खेत पंजीकृत करें, मौसम और मिट्टी जांचें, फसल की योजना बनाएं और रिकवरी ट्रैक करें — सब कुछ एक सरल ऐप में।'
  },
  'STEP 01 • REGISTER YOUR FARM': { bn: 'ধাপ ০১ • আপনার খামার নিবন্ধন করুন', hi: 'चरण 01 • अपना खेत पंजीकृत करें' },
  'Add Your Farm Plot': { bn: 'আপনার খামারের জমি যোগ করুন', hi: 'अपना खेत प्लॉट जोड़ें' },
  'Tell us your farm location, area, and current crop. Your plot stays private to you.': {
    bn: 'আপনার খামারের অবস্থান, আয়তন ও বর্তমান ফসল জানান। আপনার জমির তথ্য আপনার কাছেই সুরক্ষিত থাকে।',
    hi: 'हमें अपने खेत का स्थान, क्षेत्रफल और वर्तमान फसल बताएं। आपका प्लॉट पूरी तरह निजी रहता है।'
  },
  'STEP 02 • CHECK WEATHER & SOIL': { bn: 'ধাপ ০২ • আবহাওয়া ও মাটি পরীক্ষা করুন', hi: 'चरण 02 • मौसम और मिट्टी जांचें' },
  'Get Simple Guidance': { bn: 'সহজ পরামর্শ পান', hi: 'सरल मार्गदर्शन प्राप्त करें' },
  'See rainfall, temperature, soil moisture, and seasonal advisories in plain language.': {
    bn: 'বৃষ্টিপাত, তাপমাত্রা, মাটির আর্দ্রতা ও মৌসুমীয় পরামর্শ সহজ ভাষায় দেখুন।',
    hi: 'बारिश, तापमान, मिट्टी की नमी और मौसमी सलाह सरल भाषा में देखें।'
  },
  'STEP 03 • PLAN & TRACK': { bn: 'ধাপ ০৩ • পরিকল্পনা ও ট্র্যাক করুন', hi: 'चरण 03 • योजना बनाएं और ट्रैक करें' },
  'Plan Crops & Track Recovery': { bn: 'ফসল পরিকল্পনা ও পুনরুদ্ধার ট্র্যাক করুন', hi: 'फसल योजना बनाएं और रिकवरी ट्रैक करें' },
  'Choose what to grow next season and log field observations after rain or hazards.': {
    bn: 'পরবর্তী মৌসুমে কী চাষ করবেন তা বেছে নিন এবং বৃষ্টি বা দুর্যোগের পর মাঠের পর্যবেক্ষণ রেকর্ড করুন।',
    hi: 'अगले सीजन में क्या उगाना है यह चुनें और बारिश या आपदा के बाद खेत के अवलोकन दर्ज करें।'
  },
  'SAMPLE FARM PLOTS': { bn: 'নমুনা খামার প্লট', hi: 'नमूना खेत प्लॉट' },
  'Explore Sample Farm Plots': { bn: 'নমুনা খামার প্লটগুলি দেখুন', hi: 'नमूना खेत प्लॉट देखें' },
  'Standing crop:': { bn: 'দাঁড়ানো ফসল:', hi: 'खड़ी फसल:' },
  'Soil:': { bn: 'মাটি:', hi: 'मिट्टी:' },
  'Register Your Own Plot': { bn: 'আপনার নিজের খামার নিবন্ধন করুন', hi: 'अपना खुद का प्लॉट पंजीकृत करें' },
  'Manage All Plots →': { bn: 'সব প্লট পরিচালনা করুন →', hi: 'सभी प्लॉट प्रबंधित करें →' },
  'AGRICULTURE & ALLIED SECTORS': { bn: 'কৃষি ও অনুষঙ্গী খাত', hi: 'कृषि एवं संबद्ध क्षेत्र' },
  'Positioned for Indian Agriculture': { bn: 'ভারতীয় কৃষির জন্য নির্মিত', hi: 'भारतीय कृषि के लिए निर्मित' },
  'This system focuses on weather, soil, crop planning, and farm recovery for crop farms. Allied sectors such as livestock, fisheries, poultry, and dairy are part of our future scope.': {
    bn: 'এই ব্যবস্থাটি শস্য খামারের আবহাওয়া, মাটি, ফসল পরিকল্পনা ও পুনরুদ্ধারের উপর গুরুত্ব দেয়। পশুপালন, মৎস্য, পোল্ট্রি ও ডেইরি আমাদের ভবিষ্যৎ পরিকল্পনার অংশ।',
    hi: 'यह प्रणाली फसल खेतों के लिए मौसम, मिट्टी, फसल योजना और खेत रिकवरी पर केंद्रित है। पशुपालन, मत्स्य पालन, पोल्ट्री और डेयरी जैसे संबद्ध क्षेत्र हमारे भविष्य के दायरे का हिस्सा हैं।'
  },
  'Smart Irrigation': { bn: 'স্মার্ট সেচ', hi: 'स्मार्ट सिंचाई' },
  'Weather Alerts': { bn: 'আবহাওয়া সতর্কবার্তা', hi: 'मौसम अलर्ट' },
  'Soil Monitoring': { bn: 'মাটি পর্যবেক্ষণ', hi: 'मिट्टी निगरानी' },
  'Crop Planning': { bn: 'ফসল পরিকল্পনা', hi: 'फसल योजना' },

  // Overview Page
  'My Farm Summary — ': { bn: 'আমার খামারের সারসংক্ষেপ — ', hi: 'मेरे खेत का सारांश — ' },
  'Simple weather, soil moisture, crop health, and next-step guidance for ': {
    bn: 'আপনার খামারের আবহাওয়া, মাটির আর্দ্রতা ও কাজের সহজ নির্দেশিকা — ',
    hi: 'सरल मौसम, मिट्टी की नमी, फसल स्वास्थ्य और अगले कदम का मार्गदर्शन — '
  },
  'View Crop Map': { bn: 'ফসলের মানচিত্র দেখুন', hi: 'फसल मानचित्र देखें' },
  'What to Grow Next': { bn: 'পরবর্তী ফসল পরিকল্পনা', hi: 'आगे क्या उगाएं' },
  'Print Farm Report': { bn: 'প্রতিবেদন প্রিন্ট', hi: 'रिपोर्ट प्रिंट करें' },
  "Today's Weather": { bn: 'আজকের আবহাওয়া', hi: 'आज का मौसम' },
  'Regional Weather': { bn: 'অঞ্চলীয় আবহাওয়া', hi: 'क्षेत्रीय मौसम' },
  'Recent Rainfall (30 Days)': { bn: 'গত ৩০ দিনের বৃষ্টিপাত', hi: 'हाल की बारिश (30 दिन)' },
  'Satellite Rain Check': { bn: 'উপগ্রহ বৃষ্টিপাত পরীক্ষা', hi: 'उपग्रह वर्षा जांच' },
  'Estimated Moisture in Soil': { bn: 'মাটিতে আনুমানিক আর্দ্রতা', hi: 'मिट्टी में अनुमानित नमी' },
  'Estimated Moisture in the Soil': { bn: 'মাটিতে আনুমানিক আর্দ্রতা', hi: 'मिट्टी में अनुमानित नमी' },
  'Regional Soil Moisture': { bn: 'অঞ্চলীয় মাটির আর্দ্রতা', hi: 'क्षेत्रीय मिट्टी की नमी' },
  'How Green & Healthy Crop Looks': { bn: 'ফসল কতটা সবুজ ও সুস্থ', hi: 'फसल कितनी हरी और स्वस्थ है' },
  'How Green and Healthy the Crop Looks': { bn: 'ফসলের সবুজতা ও স্বাস্থ্য', hi: 'फसल कितनी हरी और स्वस्थ दिखती है' },
  'Satellite Crop View': { bn: 'উপগ্রহ থেকে ফসলের দৃশ্য', hi: 'उपग्रह फसल दृश्य' },
  'Farm Plot Map': { bn: 'খামারের মানচিত্র', hi: 'खेत प्लॉट मानचित्र' },
  'View your farm location and nearby plots.': { bn: 'আপনার খামারের অবস্থান এবং নিকটবর্তী প্লটগুলি দেখুন।', hi: 'अपने खेत का स्थान और आस-पास के प्लॉट देखें।' },
  'Soil Profile': { bn: 'মাটির প্রোফাইল', hi: 'मिट्टी प्रोफ़ाइल' },
  '12-Month Crop Calendar': { bn: '১২ মাসের ফসল ক্যালেন্ডার', hi: '12-महीने का फसल कैलेंडर' },
  'View Alternatives →': { bn: 'বিকল্প দেখুন →', hi: 'विकल्प देखें →' },
  'Next Steps': { bn: 'পরবর্তী ধাপসমূহ', hi: 'अगले कदम' },
  'Hazard Screening': { bn: 'ঝুঁকি মূল্যায়ন', hi: 'जोखिम जांच' },
  'Check Crop Rotation Options': { bn: 'ফসল আবর্তনের বিকল্প দেখুন', hi: 'फसल चक्र के विकल्प देखें' },
  'Review your 12-month crop calendar and consider water-saving pulses or mustard.': {
    bn: 'আপনার ১২ মাসের ফসল ক্যালেন্ডার পর্যালোচনা করুন এবং জল-সাশ্রয়ী ডাল বা সরিষা বিবেচনা করুন।',
    hi: 'अपने 12-महीने के फसल कैलेंडर की समीक्षा करें और पानी बचाने वाली दालों या सरसों पर विचार करें।'
  },
  'Open Crop Planner': { bn: 'ফসল পরিকল্পক খুলুন', hi: 'फसल प्लानर खोलें' },
  'Soil Salinity Check': { bn: 'মাটির লবণাক্ততা পরীক্ষা', hi: 'मिट्टी लवणता जांच' },
  'Verify soil salinity before planting sensitive crops like potato.': {
    bn: 'আলুর মতো সংবেদনশীল ফসল বপনের আগে মাটির লবণাক্ততা যাচাই করুন।',
    hi: 'आलू जैसी संवेदनशील फसल लगाने से पहले मिट्टी की लवणता की जांच करें।'
  },
  'Open Soil Test & Risk': { bn: 'মাটি পরীক্ষা ও ঝুঁকি খুলুন', hi: 'मिट्टी जांच और जोखिम खोलें' },
  'Log Field Recovery': { bn: 'মাঠ পুনরুদ্ধার লগ করুন', hi: 'खेत रिकवरी दर्ज करें' },
  'Record field observations after rain or hazards.': {
    bn: 'বৃষ্টি বা দুর্যোগের পর মাঠের পর্যবেক্ষণ রেকর্ড করুন।',
    hi: 'बारिश या आपदा के बाद खेत के अवलोकन दर्ज करें।'
  },
  'Open Recovery Tracker': { bn: 'পুনরুদ্ধার ট্র্যাকার খুলুন', hi: 'रिकवरी ट्रैकर खोलें' },
  'Heuristic screening — verify with local agricultural officer.': {
    bn: 'প্রাথমিক মূল্যায়ন — স্থানীয় কৃষি অফিসারের সাথে যাচাই করুন।',
    hi: 'प्रारंभिक जांच — स्थानीय कृषि अधिकारी से सत्यापित करें।'
  },
  'Full Breakdown →': { bn: 'সম্পূর্ণ বিবরণ →', hi: 'पूरा विवरण →' },
  '+ Update Soil Test →': { bn: '+ মাটি পরীক্ষা আপডেট করুন →', hi: '+ मिट्टी जांच अपडेट करें →' },

  // My Farms Page
  'My Farm Plots': { bn: 'আমার খামারের জমি', hi: 'मेरे खेत प्लॉट' },
  'View your farm locations, check district details, and switch your active plot.': {
    bn: 'আপনার খামারের অবস্থান দেখুন, জেলার বিবরণ যাচাই করুন এবং সক্রিয় প্লট পরিবর্তন করুন।',
    hi: 'अपने खेत के स्थान देखें, जिले का विवरण जांचें और अपना सक्रिय प्लॉट बदलें।'
  },
  'PLOTS': { bn: 'প্লটসমূহ', hi: 'प्लॉट' },
  'Active': { bn: 'সক্রিয়', hi: 'सक्रिय' },
  'Plot Area:': { bn: 'জমির আয়তন:', hi: 'प्लॉट क्षेत्रफल:' },
  'Coordinates:': { bn: 'স্থানাঙ্ক:', hi: 'निर्देशांक:' },
  'Crop:': { bn: 'ফসল:', hi: 'फसल:' },
  'Zone:': { bn: 'অঞ্চল:', hi: 'क्षेत्र:' },
  'Select as Active': { bn: 'সক্রিয় হিসেবে নির্বাচন করুন', hi: 'सक्रिय के रूप में चुनें' },
  'Open My Farm': { bn: 'আমার খামার খুলুন', hi: 'मेरा खेत खोलें' },
  'Search farm, district, village...': { bn: 'খামার, জেলা, গ্রাম খুঁজুন...', hi: 'खेत, जिला, गांव खोजें...' },

  // Register Farm Page
  'Register New Farm Plot': { bn: 'নতুন খামার প্লট নিবন্ধন করুন', hi: 'नया खेत प्लॉट पंजीकृत करें' },
  'Choose how to set your farm location: pick your plot on the interactive map or enter coordinates manually.': {
    bn: 'আপনার খামারের অবস্থান নির্ধারণের পদ্ধতি বেছে নিন: মানচিত্রে নির্বাচন করুন অথবা ম্যানুয়ালি স্থানাঙ্ক লিখুন।',
    hi: 'अपने खेत का स्थान सेट करने का तरीका चुनें: इंटरैक्टिव मानचित्र पर अपना प्लॉट चुनें या मैन्युअल रूप से निर्देशांक दर्ज करें।'
  },
  'Choose How to Provide Your Farm Location:': { bn: 'কীভাবে খামারের অবস্থান দেবেন তা বেছে নিন:', hi: 'अपने खेत का स्थान देने का तरीका चुनें:' },
  'Method 1 — Select on map': { bn: 'পদ্ধতি ১ — মানচিত্রে নির্বাচন করুন', hi: 'विधि 1 — मानचित्र पर चुनें' },
  'Click on the interactive map, drag the farm pin, or use GPS.': {
    bn: 'ইন্টারঅ্যাক্টিভ মানচিত্রে ক্লিক করুন, পিন টেনে ঘুরান, অথবা GPS ব্যবহার করুন।',
    hi: 'इंटरैक्टिव मानचित्र पर क्लिक करें, फार्म पिन खींचें, या GPS का उपयोग करें।'
  },
  'Method 2 — Enter manually': { bn: 'পদ্ধতি ২ — ম্যানুয়ালি লিখুন', hi: 'विधि 2 — मैन्युअल रूप से दर्ज करें' },
  'Type Latitude & Longitude with District, Block, and Village.': {
    bn: 'জেলা, ব্লক ও গ্রামের সাথে অক্ষাংশ ও দ্রাঘিমাংশ লিখুন।',
    hi: 'जिला, ब्लॉक और गांव के साथ अक्षांश और देशांतर टाइप करें।'
  },
  '1. Farm & Crop Details': { bn: '১. খামার ও ফসলের বিবরণ', hi: '1. खेत और फसल का विवरण' },
  'Farm / Plot Name *': { bn: 'খামার / জমির নাম *', hi: 'खेत / प्लॉट का नाम *' },
  'Farmer Name (Optional)': { bn: 'কৃষকের নাম (ঐচ্ছিক)', hi: 'किसान का नाम (वैकल्पिक)' },
  'State': { bn: 'রাজ্য', hi: 'राज्य' },
  'District *': { bn: 'জেলা *', hi: 'जिला *' },
  'Block / Tehsil': { bn: 'ব্লক / তহশিল', hi: 'ब्लॉक / तहसील' },
  'Village / Gram Panchayat': { bn: 'গ্রাম / গ্রাম পঞ্চায়েত', hi: 'गांव / ग्राम पंचायत' },
  'Farm Size / Area *': { bn: 'জমির আয়তন *', hi: 'खेत का आकार / क्षेत्रफल *' },
  'Area Unit': { bn: 'আয়তনের একক', hi: 'क्षेत्रफल की इकाई' },
  'Converted Area:': { bn: 'রূপান্তরিত আয়তন:', hi: 'परिवर्तित क्षेत्रफल:' },
  'Land Type': { bn: 'জমির ধরন', hi: 'भूमि का प्रकार' },
  'Irrigated Alluvial': { bn: 'সেচযুক্ত পলিমাটি', hi: 'सिंचित जलोढ़ भूमि' },
  'Rainfed Medium Land': { bn: 'বর্ষানির্ভর মাঝারি জমি', hi: 'वर्षा आधारित मध्यम भूमि' },
  'Coastal Saline Lowland': { bn: 'উপকূলীয় লবণাক্ত নিচু জমি', hi: 'तटीय लवणीय निचली भूमि' },
  'Red Laterite Upland': { bn: 'লাল ল্যাটেরাইট উঁচু জমি', hi: 'लाल लैटेराइट ऊंची भूमि' },
  'Current Crop': { bn: 'বর্তমান ফসল', hi: 'वर्तमान फसल' },
  '2. Select Location on Map': { bn: '২. মানচিত্রে অবস্থান নির্বাচন করুন', hi: '2. मानचित्र पर स्थान चुनें' },
  '2. Enter Coordinates Manually': { bn: '২. ম্যানুয়ালি স্থানাঙ্ক লিখুন', hi: '2. मैन्युअल रूप से निर्देशांक दर्ज करें' },
  'CONFIRMED': { bn: 'নিশ্চিত', hi: 'पुष्टि की गई' },
  'AWAITING CONFIRMATION': { bn: 'নিশ্চিতকরণের অপেক্ষায়', hi: 'पुष्टि की प्रतीक्षा है' },
  'Click anywhere on the map to place your farm marker, drag the marker to adjust, or use GPS.': {
    bn: 'মানচিত্রে যেকোনো জায়গায় ক্লিক করে আপনার খামারের মার্কার স্থাপন করুন, মার্কার টেনে সমন্বয় করুন, অথবা GPS ব্যবহার করুন।',
    hi: 'अपना खेत मार्कर रखने के लिए मानचित्र पर कहीं भी क्लिक करें, समायोजित करने के लिए मार्कर खींचें, या GPS का उपयोग करें।'
  },
  'Farm Pin Confirmed:': { bn: 'খামারের পিন নিশ্চিত:', hi: 'खेत पिन की पुष्टि हुई:' },
  'Action Needed:': { bn: 'প্রয়োজনীয় পদক্ষেপ:', hi: 'आवश्यक कार्रवाई:' },
  'Click the map, use Live GPS, or press confirm to lock coordinates.': {
    bn: 'মানচিত্রে ক্লিক করুন, লাইভ GPS ব্যবহার করুন অথবা স্থানাঙ্ক লক করার জন্য নিশ্চিত করুন।',
    hi: 'निर्देशांक लॉक करने के लिए मानचित्र पर क्लिक करें, लाइव GPS का उपयोग करें, या पुष्टि करें दबाएं।'
  },
  'Confirm Selected Map Pin': { bn: 'নির্বাচিত ম্যাপ পিন নিশ্চিত করুন', hi: 'चयनित मैप पिन की पुष्टि करें' },
  'Enter your farm plot’s exact Latitude and Longitude, or detect via Live GPS.': {
    bn: 'আপনার খামারের সঠিক অক্ষাংশ ও দ্রাঘিমাংশ লিখুন, অথবা লাইভ GPS দিয়ে শনাক্ত করুন।',
    hi: 'अपने खेत प्लॉट का सटीक अक्षांश और देशांतर दर्ज करें, या लाइव GPS के माध्यम से पता लगाएं।'
  },
  'Detect My Live GPS': { bn: 'আমার লাইভ GPS শনাক্ত করুন', hi: 'मेरा लाइव GPS पता लगाएं' },
  'Auto-Fill Live GPS': { bn: 'অটো-ফিল লাইভ GPS', hi: 'ऑटो-फिल लाइव GPS' },
  'Switch to Street View': { bn: 'স্ট্রিট ভিউতে যান', hi: 'स्ट्रीट व्यू पर जाएं' },
  'Quick Jump:': { bn: 'দ্রুত যান:', hi: 'त्वरित स्थान:' },
  'Latitude (°N) *': { bn: 'অক্ষাংশ (°N) *', hi: 'अक्षांश (°N) *' },
  'Valid range: 21.4°N to 27.3°N': { bn: 'বৈধ সীমা: 21.4°N থেকে 27.3°N', hi: 'मान्य सीमा: 21.4°N से 27.3°N' },
  'Longitude (°E) *': { bn: 'দ্রাঘিমাংশ (°E) *', hi: 'देशांतर (°E) *' },
  'Valid range: 85.8°E to 89.9°E': { bn: 'বৈধ সীমা: 85.8°E থেকে 89.9°E', hi: 'मान्य सीमा: 85.8°E से 89.9°E' },
  "Don't know your exact coordinates? Select a district:": {
    bn: 'সঠিক স্থানাঙ্ক জানেন না? একটি জেলা নির্বাচন করুন:',
    hi: 'सटीक निर्देशांक नहीं जानते? एक जिला चुनें:'
  },
  'Coordinate Privacy:': { bn: 'স্থানাঙ্ক গোপনীয়তা:', hi: 'निर्देशांक गोपनीयता:' },
  'Plot coordinates are used only to retrieve regional weather, soil moisture, and crop health data for your farm.': {
    bn: 'জমির স্থানাঙ্ক শুধুমাত্র আপনার খামারের আঞ্চলিক আবহাওয়া, মাটির আর্দ্রতা ও ফসলের স্বাস্থ্য তথ্য পেতে ব্যবহৃত হয়।',
    hi: 'प्लॉट निर्देशांक का उपयोग केवल आपके खेत के लिए क्षेत्रीय मौसम, मिट्टी की नमी और फसल स्वास्थ्य डेटा प्राप्त करने के लिए किया जाता है।'
  },
  '* Farm name, district, area, and confirmed location are required.': {
    bn: '* খামারের নাম, জেলা, আয়তন এবং নিশ্চিত অবস্থান আবশ্যক।',
    hi: '* खेत का नाम, जिला, क्षेत्रफल और पुष्टि किया गया स्थान आवश्यक है।'
  },
  'Farm name, district, area, and confirmed location are required.': {
    bn: 'খামারের নাম, জেলা, আয়তন এবং নিশ্চিত অবস্থান আবশ্যক।',
    hi: 'खेत का नाम, जिला, क्षेत्रफल और पुष्टि किया गया स्थान आवश्यक है।'
  },
  'Registering Plot...': { bn: 'জমি নিবন্ধন হচ্ছে...', hi: 'प्लॉट पंजीकृत हो रहा है...' },
  'Save Farm & Open Dashboard': { bn: 'খামার সেভ করুন ও ড্যাশবোর্ড খুলুন', hi: 'खेत सहेजें और डैशबोर्ड खोलें' },

  // Climate Page
  'Loading weather data...': { bn: 'আবহাওয়ার তথ্য লোড করা হচ্ছে...', hi: 'मौसम डेटा लोड हो रहा है...' },
  'Weather & Seasonal Insights': { bn: 'আবহাওয়া ও মৌসুমীয় অন্তর্দৃষ্টি', hi: 'मौसम और मौसमी जानकारी' },
  'Monthly weather patterns for ': { bn: 'মাসিক আবহাওয়ার ধরণ — ', hi: 'मासिक मौसम पैटर्न — ' },
  'Full Year': { bn: 'সম্পূর্ণ বছর', hi: 'पूरा वर्ष' },
  'Monsoon (Jun–Oct)': { bn: 'বর্ষা (জুন–অক্টোবর)', hi: 'मानसून (जून–अक्टूबर)' },
  'Winter (Nov–Feb)': { bn: 'শীতকাল (নভেম্বর–ফেব্রুয়ারি)', hi: 'सर्दी / रबी (नवंबर–फरवरी)' },
  'Summer (Mar–May)': { bn: 'গ্রীষ্মকাল (মার্চ–মে)', hi: 'गर्मी / जायद (मार्च–मई)' },
  'Rainfall This Season': { bn: 'এই মৌসুমের বৃষ্টিপাত', hi: 'इस सीजन की बारिश' },
  'Average Temperature': { bn: 'গড় তাপমাত্রা', hi: 'औसत तापमान' },
  'Relative Humidity': { bn: 'আপেক্ষিক আর্দ্রতা', hi: 'सापेक्ष आर्द्रता' },
  'Atmospheric moisture': { bn: 'বায়ুর আর্দ্রতা', hi: 'वायुमंडलीय नमी' },
  'Solar Radiation': { bn: 'সৌর রশ্মি', hi: 'सौर विकिरण' },
  'Sunlight for crops': { bn: 'ফসলের জন্য সূর্যালোক', hi: 'फसलों के लिए धूप' },
  'Seasonal Farming Advisories': { bn: 'মৌসুমীয় কৃষি পরামর্শ', hi: 'मौसमी कृषि सलाह' },
  'Monsoon:': { bn: 'বর্ষা:', hi: 'मानसून:' },
  'Heat Stress:': { bn: 'তাপ চাপ:', hi: 'गर्मी का तनाव:' },
  'Sowing Window:': { bn: 'বপন সময়:', hi: 'बुवाई का समय:' },
  'Rainfall vs Normal (mm)': { bn: 'বৃষ্টিপাত বনাম স্বাভাবিক (মিমি)', hi: 'बारिश बनाम सामान्य (मिमी)' },
  'Compares monthly rainfall against the regional baseline for ': {
    bn: 'মাসিক বৃষ্টিপাত আঞ্চলিক গড়ের সাথে তুলনা করুন — ',
    hi: 'क्षेत्रीय औसत के मुकाबले मासिक बारिश की तुलना — '
  },
  'Observed': { bn: 'পর্যবেক্ষিত', hi: 'दर्ज की गई' },
  'Normal': { bn: 'স্বাভাবিক', hi: 'सामान्य' },
  'Temperature Trends (°C)': { bn: 'তাপমাত্রার ধরণ (°C)', hi: 'तापमान रुझान (°C)' },
  'Thermal envelope for crop planning and heat stress awareness.': {
    bn: 'ফসল পরিকল্পনা ও তাপ চাপ সচেতনতার জন্য তাপমাত্রার সীমা।',
    hi: 'फसल योजना और गर्मी के तनाव से बचाव के लिए तापमान सीमा।'
  },
  'Max Temp': { bn: 'সর্বোচ্চ তাপমাত্রা', hi: 'अधिकतम तापमान' },
  'Mean Temp': { bn: 'গড় তাপমাত্রা', hi: 'औसत तापमान' },
  'Min Temp': { bn: 'সর্বনিম্ন তাপমাত্রা', hi: 'न्यूनतम तापमान' },

  // Crop Planner Page
  'Loading crop rotation planner...': { bn: 'ফসল পরিকল্পক লোড করা হচ্ছে...', hi: 'फसल रोटेशन प्लानर लोड हो रहा है...' },
  'Crop Planner & 12-Month Calendar': { bn: 'ফসল পরিকল্পনা ও ১২ মাসের ক্যালেন্ডার', hi: 'फसल योजना और 12-महीने का कैलेंडर' },
  'Plan your 12-month cropping calendar with weather and soil context for ': {
    bn: 'আবহাওয়া ও মাটির প্রেক্ষাপটে আপনার ১২ মাসের ফসল ক্যালেন্ডার পরিকল্পনা করুন — ',
    hi: 'मौसम और मिट्टी के अनुसार अपना 12-महीने का फसल कैलेंडर बनाएं — '
  },
  '12-Month Cropping Calendar': { bn: '১২ মাসের ফসল ক্যালেন্ডার', hi: '12-महीने का फसल कैलेंडर' },
  'Click any month to adjust crop': { bn: 'যেকোনো মাসে ক্লিক করে ফসল পরিবর্তন করুন', hi: 'फसल बदलने के लिए किसी भी महीने पर क्लिक करें' },
  'Select the standing crop for each month (Jan–Dec). Changes update your farm profile immediately.': {
    bn: 'প্রতি মাসের জন্য (জানু–ডিসেম্বর) দাঁড়ানো ফসল বেছে নিন। পরিবর্তনগুলি তাৎক্ষণিকভাবে আপনার খামার প্রোফাইল আপডেট করে।',
    hi: 'प्रत्येक महीने (जनवरी–दिसंबर) के लिए खड़ी फसल चुनें। बदलाव तुरंत आपकी खेत प्रोफ़ाइल में अपडेट हो जाते हैं।'
  },
  'Cereals': { bn: 'ধান / শস্য', hi: 'अनाज' },
  'Tubers': { bn: 'কন্দ (আলু)', hi: 'कंद (आलू)' },
  'Oilseeds': { bn: 'তৈলবীজ', hi: 'तिलहन' },
  'Legumes': { bn: 'ডাল শস্য', hi: 'दालें' },
  'Recommended Crop Rotation Plans': { bn: 'প্রস্তাবিত ফসল আবর্তন পরিকল্পনা', hi: 'अनुशंसित फसल चक्र योजनाएं' },
  'Regional crop rotation plans optimized for water savings, soil nitrogen, and pest control.': {
    bn: 'জল সাশ্রয়, মাটির নাইট্রোজেন এবং পোকা নিয়ন্ত্রণের জন্য উপযোগী আঞ্চলিক ফসল আবর্তন পরিকল্পনা।',
    hi: 'जल की बचत, मिट्टी के नाइट्रोजन और कीट नियंत्रण के लिए अनुकूलित क्षेत्रीय फसल चक्र योजनाएं।'
  },
  'FEASIBLE CYCLES': { bn: 'সুবিধাজনক চক্র', hi: 'उपयुक्त चक्र' },
  'PRIMARY RECOMMENDED': { bn: 'প্রাথমিক সুপারিশকৃত', hi: 'प्राथमिक अनुशंसित' },
  'ALTERNATIVE STRATEGY': { bn: 'বিকল্প কৌশল', hi: 'वैकल्पिक रणनीति' },
  'Applied to Calendar!': { bn: 'ক্যালেন্ডারে প্রয়োগ করা হয়েছে!', hi: 'कैलेंडर में लागू!' },
  'Apply to Calendar': { bn: 'ক্যালেন্ডারে প্রয়োগ করুন', hi: 'कैलेंडर में लागू करें' },
  'Water Saving': { bn: 'জল সাশ্রয়', hi: 'जल की बचत' },
  'Reduced irrigation demand': { bn: 'সেচের চাহিদা হ্রাস', hi: 'सिंचाई की मांग में कमी' },
  'Soil Nitrogen': { bn: 'মাটির নাইট্রোজেন', hi: 'मिट्टी नाइट्रोजन' },
  'Legume rotation adds nitrogen': { bn: 'ডাল শস্য নাইট্রোজেন যোগ করে', hi: 'दलहनी फसल नाइट्रोजन जोड़ती है' },
  'Pest Cycle Break': { bn: 'পোকা-চক্র ভঙ্গ', hi: 'कीट-चक्र नियंत्रण' },
  'Rotating crops disrupts pest buildup': { bn: 'ফসল আবর্তন পোকা বৃদ্ধি রোধ করে', hi: 'फसल चक्र कीटों को रोकता है' },
  'Test Weather Scenarios (What-If Simulator)': { bn: 'আবহাওয়া পরিস্থিতি পরীক্ষা (সিমুলেটর)', hi: 'मौसम परिदृश्य सिम्युलेटर (What-If)' },
  'Enter custom simulation numbers below (fields can be cleared completely) to evaluate sowing delay, temperature, and rainfall changes for ': {
    bn: 'নিচে আপনার সিমুলেশন সংখ্যা লিখুন (ঘরগুলো সম্পূর্ণ খালি রাখা যাবে) — ',
    hi: 'नीचे अपने सिमुलेशन नंबर दर्ज करें (बॉक्स को पूरी तरह खाली भी रख सकते हैं) — '
  },
  'Sowing Delay (days)': { bn: 'বপন বিলম্ব (দিন)', hi: 'बुवाई में देरी (दिन)' },
  'Temperature Offset (°C)': { bn: 'তাপমাত্রা পার্থক্য (°C)', hi: 'तापमान अंतर (°C)' },
  'Rainfall Offset (%)': { bn: 'বৃষ্টিপাত পার্থক্য (%)', hi: 'वर्षा अंतर (%)' },
  'Run Weather Simulation': { bn: 'সিমুলেশন চালান', hi: 'सिमुलेशन चलाएं' },
  'Clear Inputs': { bn: 'ইনপুট মুছুন', hi: 'इनपुट साफ़ करें' },
  'Simulation Result': { bn: 'সিমুলেশন ফলাফল', hi: 'सिमुलेशन परिणाम' },
  'Review how delay, heat, or rainfall changes affect your crop plan.': {
    bn: 'বিলম্ব, তাপ বা বৃষ্টিপাতের পরিবর্তন আপনার ফসল পরিকল্পনাকে কীভাবে প্রভাবিত করে তা পর্যালোচনা করুন।',
    hi: 'देरी, गर्मी या बारिश में बदलाव आपकी फसल योजना को कैसे प्रभावित करते हैं, इसकी समीक्षा करें।'
  },

  // Risk & Soil Test Page
  'Checking farm weather, soil & salinity risks...': {
    bn: 'খামারের আবহাওয়া, মাটি ও লবণাক্ততা ঝুঁকি যাচাই করা হচ্ছে...',
    hi: 'खेत के मौसम, मिट्टी और लवणता जोखिमों की जांच की जा रही है...'
  },
  'Soil Test & Risk Check': { bn: 'মাটি পরীক্ষা ও ঝুঁকি যাচাই', hi: 'मिट्टी जांच और जोखिम मूल्यांकन' },
  'Check waterlogging, heat, and soil salinity risks, and try soil test numbers to see what they mean for your next crop.': {
    bn: 'জলমগ্নতা, তাপ এবং মাটির লবণাক্ততার ঝুঁকি যাচাই করুন, এবং মাটি পরীক্ষার সংখ্যাগুলো চেষ্টা করে দেখুন যেন আপনার পরবর্তী ফসলের জন্য এগুলোর অর্থ বুঝতে পারেন।',
    hi: 'जलभराव, गर्मी और मिट्टी की लवणता के जोखिमों की जांच करें, और मिट्टी परीक्षण के नंबर डालकर देखें कि आपकी अगली फसल के लिए उनका क्या अर्थ है।'
  },
  'Overall Farm Risk Level:': { bn: 'খামারের সামগ্রিক ঝুঁকির স্তর:', hi: 'खेत का कुल जोखिम स्तर:' },
  'What we noticed:': { bn: 'আমরা কী লক্ষ্য করেছি:', hi: 'हमने क्या देखा:' },
  'What you can do:': { bn: 'আপনি কী করতে পারেন:', hi: 'आप क्या कर सकते हैं:' },
  'Current Soil Health & Salinity': { bn: 'বর্তমান মাটির স্বাস্থ্য ও লবণাক্ততা', hi: 'वर्तमान मिट्टी स्वास्थ्य और लवणता' },
  'SAMPLE SIMULATION': { bn: 'নমুনা সিমুলেশন', hi: 'नमूना सिमुलेशन' },
  'VERIFIED LAB RECORD': { bn: 'যাচাইকৃত ল্যাব রেকর্ড', hi: 'सत्यापित लैब रिकॉर्ड' },
  'REGIONAL BASELINE': { bn: 'অঞ্চলীয় মৌলিক মান', hi: 'क्षेत्रीय आधार रेखा' },
  'Soil Salinity (EC)': { bn: 'মাটির লবণাক্ততা (EC)', hi: 'मिट्टी की लवणता (EC)' },
  'Soil pH': { bn: 'মাটির pH', hi: 'मिट्टी का pH' },
  'Try Soil Test Numbers': { bn: 'মাটি পরীক্ষার সংখ্যার পরীক্ষা', hi: 'मिट्टी परीक्षण नंबर जांचें' },
  'Sample': { bn: 'নমুনা', hi: 'नमूना' },
  'Lab Record': { bn: 'ল্যাব রেকর্ড', hi: 'लैब रिकॉर्ड' },
  'Soil Salinity EC (dS/m)': { bn: 'মাটির লবণাক্ততা EC (dS/m)', hi: 'मिट्टी की लवणता EC (dS/m)' },
  'Nitrogen N (kg/ha)': { bn: 'নাইট্রোজেন N (kg/ha)', hi: 'नाइट्रोजन N (kg/ha)' },
  'Lab Name': { bn: 'ল্যাবের নাম', hi: 'लैब का नाम' },
  'Test Date': { bn: 'পরীক্ষার তারিখ', hi: 'परीक्षण तिथि' },
  'Evaluate Soil Test': { bn: 'মাটি পরীক্ষা মূল্যায়ন করুন', hi: 'मिट्टी परीक्षण जांचें' },
  'What These Soil Numbers Mean': { bn: 'এই মাটি পরীক্ষার সংখ্যাগুলোর অর্থ', hi: 'इन मिट्टी परीक्षण नंबरों का अर्थ' },
  'pH:': { bn: 'pH:', hi: 'pH:' },
  'Salinity:': { bn: 'লবণাক্ততা:', hi: 'लवणता:' },
  'Nitrogen:': { bn: 'নাইট্রোজেন:', hi: 'नाइट्रोजन:' },
  'P & K:': { bn: 'ফসফরাস ও পটাশ:', hi: 'फॉस्फोरस और पोटाश:' },
  'Field Observation Photo': { bn: 'মাঠের পর্যবেক্ষণ ছবি', hi: 'खेत अवलोकन फोटो' },
  'Observation Type': { bn: 'পর্যবেক্ষণের ধরন', hi: 'अवलोकन का प्रकार' },
  'Field Drainage & Emergence': { bn: 'মাঠের নিষ্কাশন ও অঙ্কুরোদগম', hi: 'खेत जल निकासी और अंकुरण' },
  'Waterlogging': { bn: 'জলমগ্নতা', hi: 'जलभराव' },
  'Soil Condition': { bn: 'মাটির অবস্থা', hi: 'मिट्टी की स्थिति' },
  'Crop Condition': { bn: 'ফসলের অবস্থা', hi: 'फसल की स्थिति' },
  'Harvest Status': { bn: 'ফসল কাটার অবস্থা', hi: 'कटाई की स्थिति' },
  'Notes': { bn: 'নোট', hi: 'नोट्स' },
  'Choose field photo': { bn: 'খেতের ছবি বেছে নিন', hi: 'खेत की फोटो चुनें' },
  'Log Field Observation': { bn: 'মাঠের পর্যবেক্ষণ লগ করুন', hi: 'खेत अवलोकन दर्ज करें' },

  // Recovery Page
  'Loading farm recovery progress...': { bn: 'খামার পুনরুদ্ধার অগ্রগতি লোড করা হচ্ছে...', hi: 'खेत रिकवरी प्रगति लोड हो रही है...' },
  'My Farm Recovery Progress': { bn: 'আমার খামারের পুনরুদ্ধার অগ্রগতি', hi: 'मेरे खेत की रिकवरी प्रगति' },
  'Track your farm before, during, and after heavy rain or salinity problems.': {
    bn: 'বর্ষা বা লবণাক্ততার সমস্যার আগে, চলাকালীন ও পরে আপনার খামারের অগ্রগতি ট্র্যাক করুন।',
    hi: 'भारी बारिश या लवणता की समस्या से पहले, दौरान और बाद में अपने खेत की प्रगति ट्रैक करें।'
  },
  'Recorded Tasks': { bn: 'রেকর্ডকৃত কাজ', hi: 'दर्ज किए गए कार्य' },
  'Done': { bn: 'সম্পন্ন', hi: 'पूर्ण' },
  'In progress': { bn: 'চলছে', hi: 'प्रगति पर' },
  'Pending': { bn: 'অপেক্ষমাণ', hi: 'लंबित' },
  'Completed': { bn: 'সম্পন্ন', hi: 'पूर्ण' },
  'Field Observations': { bn: 'মাঠ পর্যবেক্ষণ', hi: 'खेत अवलोकन' },
  'Logged': { bn: 'লগ করা', hi: 'दर्ज' },
  'Across 4 seasonal stages': { bn: '৪টি মৌসুমীয় ধাপ জুড়ে', hi: '4 मौसमी चरणों में' },
  'Regional estimate': { bn: 'অঞ্চলীয় অনুমান', hi: 'क्षेत्रीय अनुमान' },
  'Soil Lab Status': { bn: 'মাটি ল্যাব অবস্থা', hi: 'मिट्टी लैब स्थिति' },
  'Transparent Progress Tracking:': { bn: 'স্বচ্ছ অগ্রগতি ট্র্যাকিং:', hi: 'पारदर्शी प्रगति ट्रैकिंग:' },
  'Completing field preparation tasks updates your recorded tasks count. It never changes satellite soil moisture or laboratory soil chemistry measurements.': {
    bn: 'ক্ষেত্র প্রস্তুতি কাজ সম্পন্ন করলে আপনার রেকর্ডকৃত কাজের সংখ্যা আপডেট হয়। এটি উপগ্রহ মাটি আর্দ্রতা বা ল্যাব মাটি রসায়ন পরিমাপ কখনোই পরিবর্তন করে না।',
    hi: 'खेत की तैयारी के कार्य पूरे करने से आपके दर्ज कार्यों की संख्या अपडेट होती है। यह उपग्रह मिट्टी की नमी या लैब मिट्टी रसायन माप को कभी नहीं बदलता है।'
  },
  '4-Stage Farm Recovery Timeline': { bn: '৪-ধাপের খামার পুনরুদ্ধার টাইমলাইন', hi: '4-चरणीय खेत रिकवरी टाइमलाइन' },
  'OBSERVATIONS': { bn: 'পর্যবেক্ষণসমূহ', hi: 'अवलोकन' },
  'No observations recorded yet.': { bn: 'এখনও কোনো পর্যবেক্ষণ রেকর্ড করা হয়নি।', hi: 'अभी तक कोई अवलोकन दर्ज नहीं किया गया है।' },
  '1. Before the problem': { bn: '১. সমস্যার পূর্বে', hi: '1. समस्या से पहले' },
  '2. During the problem': { bn: '২. সমস্যা চলাকালীন', hi: '2. समस्या के दौरान' },
  '3. Recovery period': { bn: '৩. পুনরুদ্ধার সময়কাল', hi: '3. रिकवरी अवधि' },
  '4. Current condition': { bn: '৪. বর্তমান অবস্থা', hi: '4. वर्तमान स्थिति' },
  'Initial crop establishment and normal seasonal conditions': {
    bn: 'প্রাথমিক ফসল স্থাপন এবং স্বাভাবিক মৌসুমীয় অবস্থা',
    hi: 'प्रारंभिक फसल स्थापना और सामान्य मौसमी स्थिति'
  },
  'Heavy rainfall, waterlogging, tidal surge, or salinity stress event': {
    bn: 'ভারী বৃষ্টিপাত, জলমগ্নতা, জোয়ারের জলোচ্ছ্বাস বা লবণাক্ততার চাপ',
    hi: 'भारी बारिश, जलभराव, ज्वारीय उछाल या लवणता तनाव की घटना'
  },
  'Drainage clearing, soil testing, mulching, and field preparation': {
    bn: 'জল নিষ্কাশন পরিষ্কার, মাটি পরীক্ষা, মালচিং এবং জমি প্রস্তুতি',
    hi: 'जल निकासी सफाई, मिट्टी परीक्षण, मल्चिंग और खेत की तैयारी'
  },
  'Latest soil moisture status, relay sowing, or standing crop progress': {
    bn: 'সর্বশেষ মাটির আর্দ্রতার অবস্থা, রিলে বপন বা দাঁড়ানো ফসলের অগ্রগতি',
    hi: 'नवीनतम मिट्टी की नमी की स्थिति, रिले बुवाई या खड़ी फसल की प्रगति'
  },
  'Recovery Checklist': { bn: 'পুনরুদ্ধার চেকলিস্ট', hi: 'रिकवरी चेकलिस्ट' },
  'Add New Observation': { bn: 'নতুন পর্যবেক্ষণ যোগ করুন', hi: 'नया अवलोकन जोड़ें' },
  'Stage': { bn: 'ধাপ', hi: 'चरण' },
  'Category': { bn: 'বিভাগ', hi: 'श्रेणी' },
  'Title': { bn: 'শিরোনাম', hi: 'शीर्षक' },
  'e.g., Cleared drainage channel': { bn: 'যেমন, জল নিষ্কাশন চ্যানেল পরিষ্কার', hi: 'उदा., जल निकासी नाली साफ की' },
  'Description': { bn: 'বিবরণ', hi: 'विवरण' },
  'What did you observe in the field?': { bn: 'খেতে আপনি কী লক্ষ্য করেছেন?', hi: 'आपने खेत में क्या देखा?' },
  'Photo (Optional)': { bn: 'ছবি (ঐচ্ছিক)', hi: 'फोटो (वैकल्पिक)' },
  'Remove': { bn: 'অপসারণ', hi: 'हटाएं' },
  'Choose photo': { bn: 'ছবি বেছে নিন', hi: 'फोटो चुनें' },
  'Observation saved!': { bn: 'পর্যবেক্ষণ সংরক্ষিত!', hi: 'अवलोकन सहेजा गया!' },
  'Save Observation': { bn: 'পর্যবেক্ষণ সেভ করুন', hi: 'अवलोकन सहेजें' },

  // Satellite Page
  'Loading crop health map...': { bn: 'ফসলের স্বাস্থ্য মানচিত্র লোড হচ্ছে...', hi: 'फसल स्वास्थ्य मानचित्र लोड हो रहा है...' },
  'Satellite-based crop greenness, soil moisture, and rainfall context for ': {
    bn: 'উপগ্রহ-ভিত্তিক ফসলের সবুজতা, মাটির আর্দ্রতা ও বৃষ্টিপাতের প্রেক্ষাপট — ',
    hi: 'उपग्रह-आधारित फसल हरियाली, मिट्टी की नमी और बारिश का संदर्भ — '
  },
  'Observation Date:': { bn: 'পর্যবেক্ষণের তারিখ:', hi: 'अवलोकन तिथि:' },
  'Seasonal Change': { bn: 'মৌসুমীয় পরিবর্তন', hi: 'मौसमी बदलाव' },
  'Crop Greenness Scale — Selected Date:': { bn: 'ফসলের সবুজতার স্কেল — নির্বাচিত তারিখ:', hi: 'फसल हरियाली पैमाना — चयनित तिथि:' },
  'Seasonal Change View': { bn: 'মৌসুমীয় পরিবর্তনের দৃশ্য', hi: 'मौसमी बदलाव दृश्य' },
  'Crop Pixel Distribution (%)': { bn: 'ফসল পিক্সেল বণ্টন (%)', hi: 'फसल पिक्सेल वितरण (%)' },
  'Est. Stress / Affected Area:': { bn: 'আনুমানিক চাপ / প্রভাবিত এলাকা:', hi: 'अनुमानित तनाव / प्रभावित क्षेत्र:' },
  'Map Statistics': { bn: 'মানচিত্র পরিসংখ্যান', hi: 'मानचित्र आंकड़े' },
  'Min. Greenness': { bn: 'সর্বনিম্ন সবুজতা', hi: 'न्यूनतम हरियाली' },
  'Mean Greenness': { bn: 'গড় সবুজতা', hi: 'औसत हरियाली' },
  'Max. Greenness': { bn: 'সর্বোচ্চ সবুজতা', hi: 'अधिकतम हरियाली' },
  'Regional satellite pixel context — not plot-level measurement.': {
    bn: 'আঞ্চলিক উপগ্রহ পিক্সেল প্রেক্ষাপট — প্লট-স্তরের পরিমাপ নয়।',
    hi: 'क्षेत्रीय उपग्रह पिक्सेल संदर्भ — प्लॉट-स्तर का माप नहीं।'
  },
  'Weather & Moisture Context': { bn: 'আবহাওয়া ও আর্দ্রতার প্রেক্ষাপট', hi: 'मौसम और नमी का संदर्भ' },
  'Rainfall (30-day)': { bn: 'বৃষ্টিপাত (৩০ দিন)', hi: 'बारिश (30-दिन)' },
  'Gridded satellite and weather products reflect regional conditions.': {
    bn: 'গ্রিডেড উপগ্রহ ও আবহাওয়া তথ্য আঞ্চলিক অবস্থা প্রতিফলিত করে।',
    hi: 'ग्रिडेड उपग्रह और मौसम उत्पाद क्षेत्रीय स्थितियों को दर्शाते हैं।'
  },
  'Crop Greenness Over Time': { bn: 'সময়ের সাথে ফসলের সবুজতা', hi: 'समय के साथ फसल की हरियाली' },
  'Crop greenness': { bn: 'ফসলের সবুজতা', hi: 'फसल की हरियाली' },

  // Reports Page
  'Compiling farm advisory report...': { bn: 'খামার পরামর্শ প্রতিবেদন তৈরি হচ্ছে...', hi: 'खेत सलाहकार रिपोर्ट तैयार हो रही है...' },
  'Farm Advisory Report': { bn: 'খামার পরামর্শ প্রতিবেদন', hi: 'खेत सलाहकार रिपोर्ट' },
  'Printable farm advisory summary with weather, soil, risk, and crop plan information.': {
    bn: 'আবহাওয়া, মাটি, ঝুঁকি ও ফসল পরিকল্পনার তথ্যসহ প্রিন্টযোগ্য খামার পরামর্শ সারাংশ।',
    hi: 'मौसम, मिट्टी, जोखिम और फसल योजना की जानकारी के साथ प्रिंट करने योग्य खेत सलाहकार सारांश।'
  },
  'Download PDF': { bn: 'PDF ডাউনলোড করুন', hi: 'PDF डाउनलोड करें' },
  'Print Report': { bn: 'প্রতিবেদন প্রিন্ট করুন', hi: 'रिपोर्ट प्रिंट करें' },
  'Export CSV': { bn: 'CSV এক্সপোর্ট করুন', hi: 'CSV निर्यात करें' },
  'Report Ref:': { bn: 'প্রতিবেদন সূত্র:', hi: 'रिपोर्ट संदर्भ:' },
  'Generated:': { bn: 'তৈরির সময়:', hi: 'जनरेट किया गया:' },
  'Registered Plot Information': { bn: 'নিবন্ধিত জমির তথ্য', hi: 'पंजीकृत प्लॉट की जानकारी' },
  'Farm Name:': { bn: 'খামারের নাম:', hi: 'खेत का नाम:' },
  'Location:': { bn: 'অবস্থান:', hi: 'स्थान:' },
  'Soil Classification:': { bn: 'মাটির শ্রেণীবিভাগ:', hi: 'मिट्टी का वर्गीकरण:' },
  'Agro-Climatic Zone:': { bn: 'কৃষি-জলবায়ু অঞ্চল:', hi: 'कृषि-जलवायु क्षेत्र:' },
  'Weather & Soil Summary': { bn: 'আবহাওয়া ও মাটির সারাংশ', hi: 'मौसम और मिट्टी का सारांश' },
  'Temperature (T2M)': { bn: 'তাপমাত্রা (T2M)', hi: 'तापमान (T2M)' },
  'Monthly Rainfall': { bn: 'মাসিক বৃষ্টিপাত', hi: 'मासिक बारिश' },
  'Multi-Hazard Status': { bn: 'বহু-ঝুঁকির অবস্থা', hi: 'बहु-जोखिम स्थिति' },
  'Primary Recommended Crop Rotation': { bn: 'প্রাথমিক সুপারিশকৃত ফসল আবর্তন', hi: 'प्राथमिक अनुशंसित फसल चक्र' },
  'HIGHEST RESILIENCE': { bn: 'সর্বোচ্চ সহনশীলতা', hi: 'उच्चतम सहनशीलता' },
  '• Water Conservation:': { bn: '• জল সংরক্ষণ:', hi: '• जल संरक्षण:' },
  '• Soil Nitrogen Restoration:': { bn: '• মাটির নাইট্রোজেন পুনরুদ্ধার:', hi: '• मिट्टी नाइट्रोजन बहाली:' },
  '• Pest Cycle Interruption:': { bn: '• পোকা-চক্র প্রতিরোধ:', hi: '• कीट चक्र रोकथाम:' },
  'Recommended Field Actions': { bn: 'প্রস্তাবিত মাঠের পদক্ষেপ', hi: 'अनुशंसित खेत कार्रवाइयां' },
  'Conduct a laboratory soil EC/pH test at the nearest agricultural center, especially in coastal areas.': {
    bn: 'নিকটস্থ কৃষি কেন্দ্রে মাটির EC/pH ল্যাব পরীক্ষা করান, বিশেষ করে উপকূলীয় এলাকায়।',
    hi: 'निकटतम कृषि केंद्र में मिट्टी का EC/pH लैब परीक्षण कराएं, विशेष रूप से तटीय क्षेत्रों में।'
  },
  'Retain paddy straw mulch to conserve soil moisture and reduce salt rise.': {
    bn: 'মাটির আর্দ্রতা ধরে রাখতে এবং লবণের উত্থান কমাতে ধানের খড়ের মালচ রাখুন।',
    hi: 'मिट्टी की नमी बनाए रखने और नमक के बढ़ाव को कम करने के लिए धान के पुआल की मल्च रखें।'
  },
  'Introduce a short-duration summer legume (Moong / Lentil / Khesari) to restore nitrogen.': {
    bn: 'নাইট্রোজেন পুনরুদ্ধারের জন্য স্বল্পমেয়াদী গ্রীষ্মকালীন ডাল শস্য (মুগ / মসুর / খেসারি) চাষ করুন।',
    hi: 'नाइट्रोजन बहाल करने के लिए कम अवधि की दलहनी फसल (मूंग / मसूर / खेसारी) लगाएं।'
  },
  'Data Sources:': { bn: 'তথ্যসূত্র:', hi: 'डेटा स्रोत:' },
  'Disclaimer:': { bn: 'দাবিত্যাগ:', hi: 'अस्वीकरण:' },
  'This advisory report synthesizes open weather and soil data with regional agro-ecological guidelines. It provides decision support for farmers. Direct ground verification is recommended before committing significant interventions.': {
    bn: 'এই পরামর্শ প্রতিবেদনটি খোলা আবহাওয়া ও মাটির তথ্যের সাথে আঞ্চলিক কৃষি নির্দেশিকা সমন্বিত করে। গুরুত্বপূর্ণ পদক্ষেপ নেওয়ার আগে সরাসরি মাঠ যাচাইয়ের পরামর্শ দেওয়া হয়।',
    hi: 'यह सलाहकार रिपोर्ट क्षेत्रीय कृषि-पारिस्थितिक दिशानिर्देशों के साथ मौसम और मिट्टी के डेटा को संश्लेषित करती है। बड़े बदलाव करने से पहले प्रत्यक्ष जमीनी सत्यापन की सिफारिश की जाती है।'
  },

  // Research / Data Sources Page
  'Where Our Information Comes From': { bn: 'আমাদের তথ্য কোথা থেকে আসে', hi: 'हमारी जानकारी कहाँ से आती है' },
  'Simple explanations of each weather and soil data source used in KRISHI-MITRA, with expandable technical details.': {
    bn: 'KRISHI-MITRA-এ ব্যবহৃত প্রতিটি আবহাওয়া ও মাটির তথ্যসূত্রের সহজ ব্যাখ্যা ও কারিগরি বিবরণ।',
    hi: 'KRISHI-MITRA में उपयोग किए गए प्रत्येक मौसम और मिट्टी डेटा स्रोत की सरल व्याख्या और तकनीकी विवरण।'
  },
  'Where this information comes from:': { bn: 'এই তথ্যের উৎস:', hi: 'यह जानकारी कहाँ से आती है:' },
  'Where this information comes from': { bn: 'এই তথ্যের উৎস', hi: 'यह जानकारी कहाँ से आती है' },
  'What it helps us understand:': { bn: 'এটি আমাদের কী বুঝতে সাহায্য করে:', hi: 'यह हमें क्या समझने में मदद करता है:' },
  'What it helps us understand': { bn: 'এটি আমাদের কী বুঝতে সাহায্য করে', hi: 'यह हमें क्या समझने में मदद करता है' },
  'Area covered by this data:': { bn: 'এই তথ্যের আওতাধীন এলাকা:', hi: 'इस डेटा द्वारा कवर किया गया क्षेत्र:' },
  'Area covered by this data': { bn: 'এই তথ্যের আওতাধীন এলাকা', hi: 'इस डेटा द्वारा कवर किया गया क्षेत्र' },
  'Dates covered:': { bn: 'তথ্যের সময়কাল:', hi: 'कवर की गई तिथियां:' },
  'Dates covered': { bn: 'তথ্যের সময়কাল', hi: 'कवर की गई तिथियां' },
  'Keep in mind:': { bn: 'মনে রাখবেন:', hi: 'ध्यान रखें:' },
  'Learn more': { bn: 'আরও জানুন', hi: 'और जानें' },
  'Learn More (Show Full Technical Matrix)': { bn: 'আরও জানুন (সম্পূর্ণ কারিগরি টেবিল দেখুন)', hi: 'और जानें (पूरा तकनीकी मैट्रिक्स देखें)' },
  'Technical Specifications & Parameters': { bn: 'কারিগরি বিবরণ ও প্যারামিটার', hi: 'तकनीकी विशिष्टताएं और पैरामीटर' },
  'Source & Product': { bn: 'উৎস ও পণ্য', hi: 'स्रोत और उत्पाद' },
  'Spatial Grid': { bn: 'স্থানিক গ্রিড', hi: 'स्थानिक ग्रिड' },
  'Variables / Parameters': { bn: 'চলক / প্যারামিটার', hi: 'चर / पैरामीटर' },
  'Physical Limitation': { bn: 'ভৌত সীমাবদ্ধতা', hi: 'भौतिक सीमा' },
  'Data Quality & Limitations': { bn: 'তথ্যের গুণমান ও সীমাবদ্ধতা', hi: 'डेटा गुणवत्ता और सीमाएं' },
  'KRISHI-MITRA uses open weather and satellite data combined with regional agro-ecological guidelines. Gridded data reflects regional trends and does not replace plot-level laboratory testing or local agricultural officer verification.': {
    bn: 'KRISHI-MITRA খোলা আবহাওয়া ও উপগ্রহ তথ্য এবং আঞ্চলিক কৃষি নির্দেশিকা সমন্বিত করে। গ্রিডেড তথ্য আঞ্চলিক প্রবণতা প্রতিফলিত করে এবং প্লট-স্তরের ল্যাব পরীক্ষার বিকল্প নয়।',
    hi: 'KRISHI-MITRA क्षेत्रीय कृषि-पारिस्थितिक दिशानिर्देशों के साथ खुले मौसम और उपग्रह डेटा का उपयोग करता है। ग्रिडेड डेटा क्षेत्रीय रुझानों को दर्शाता है और प्लॉट-स्तरीय लैब परीक्षण का विकल्प नहीं है।'
  },
  'Honest Data Labeling': { bn: 'স্বচ্ছ তথ্য লেবেলিং', hi: 'ईमानदार डेटा लेबलिंग' },
  'Sample data is clearly marked as sample. No fabricated sensor readings are shown.': {
    bn: 'নমুনা তথ্য স্পষ্টভাবে নমুনা হিসেবে চিহ্নিত। কোনো কাল্পনিক সেন্সর রিডিং দেখানো হয় না।',
    hi: 'नमूना डेटा को स्पष्ट रूप से नमूना चिह्नित किया गया है। कोई बनावटी सेंसर रीडिंग नहीं दिखाई जाती है।'
  },
  'No Unimplemented AI Claims': { bn: 'কোনো অবাস্তব দাবি নেই', hi: 'कोई अवास्तविक दावा नहीं' },
  'Satellites show crop greenness and moisture context only. They cannot measure chemical N-P-K or soil salt directly.': {
    bn: 'উপগ্রহ শুধুমাত্র ফসলের সবুজতা ও আর্দ্রতার প্রেক্ষাপট দেখায়। এগুলো সরাসরি রাসায়নিক N-P-K বা মাটির লবণ মাপতে পারে না।',
    hi: 'उपग्रह केवल फसल की हरियाली और नमी का संदर्भ दिखाते हैं। वे सीधे रासायनिक N-P-K या मिट्टी के नमक को नहीं माप सकते।'
  },

  // Settings Page
  'Configure measurement units, language, theme, and your farmer profile.': {
    bn: 'পরিমাপ একক, ভাষা, থিম ও আপনার কৃষক প্রোফাইল সাজান।',
    hi: 'माप इकाइयां, भाषा, थीम और अपनी किसान प्रोफ़ाइल कॉन्फ़िगर करें।'
  },
  'Appearance / Theme': { bn: 'দৃশ্যমানতা / থিম', hi: 'दिखावट / थीम' },
  'Choose light or dark mode. Your choice is saved and remembered across visits.': {
    bn: 'হালকা বা গাঢ় মোড বেছে নিন। আপনার পছন্দ সংরক্ষিত হয় এবং পরবর্তী ভিজিটে মনে রাখা হয়।',
    hi: 'लाइट या डार्क मोड चुनें। आपकी पसंद सहेजी जाती है और अगली बार याद रखी जाती है।'
  },
  'Light Mode': { bn: 'আলোকিত মোড', hi: 'लाइट मोड' },
  'Clean off-white background': { bn: 'পরিষ্কার অফ-হোয়াইট ব্যাকগ্রাউন্ড', hi: 'साफ़ ऑफ-व्हाइट बैकग्राउंड' },
  'Dark Mode': { bn: 'অন্ধকার মোড', hi: 'डार्क मोड' },
  'Dim background for night use': { bn: 'রাতের ব্যবহারের জন্য ম্লান ব্যাকগ্রাউন্ড', hi: 'रात के उपयोग के लिए गहरा बैकग्राउंड' },
  'Farm Area Unit Preference': { bn: 'জমির পরিমাপ একক', hi: 'खेत क्षेत्रफल इकाई प्राथमिकता' },
  'Select the primary land measurement unit displayed across the app.': {
    bn: 'অ্যাপ জুড়ে প্রদর্শিত প্রাথমিক জমি পরিমাপ একক বেছে নিন।',
    hi: 'ऐप में प्रदर्शित प्राथमिक भूमि माप इकाई चुनें।'
  },
  'Language / Interface': { bn: 'ভাষা / ইন্টারফেস', hi: 'भाषा / इंटरफ़ेस' },
  'Switch between English, Bengali, and Hindi for interface labels and agronomic guidance.': {
    bn: 'যেকোনো সময় ইংরেজি, বাংলা ও হিন্দির মধ্যে বদল করুন।',
    hi: 'इंटरफ़ेस और कृषि मार्गदर्शन के लिए अंग्रेजी, बंगाली और हिंदी के बीच स्विच करें।'
  },
  'Clear agricultural terminology in English.': { bn: 'ইংরেজিতে পরিষ্কার কৃষি শব্দ।', hi: 'अंग्रेजी में स्पष्ट कृषि शब्दावली।' },
  'Bengali navigation and headings for West Bengal farmers.': {
    bn: 'পশ্চিমবঙ্গের কৃষকদের জন্য বাংলা নেভিগেশন ও শিরোনাম।',
    hi: 'पश्चिम बंगाल के किसानों के लिए बंगाली नेविगेशन और शीर्षक।'
  },
  'Hindi farm interface and agricultural guidance.': {
    bn: 'হিন্দিতে কৃষি ইন্টারফেস ও নির্দেশিকা।',
    hi: 'हिंदी में कृषि इंटरफ़ेस और मार्गदर्शन।'
  },
  'Farmer Contact & Village Record': { bn: 'কৃষক পরিচিতি ও গ্রামের রেকর্ড', hi: 'किसान संपर्क और गांव का रिकॉर्ड' },
  'Operator Identity': { bn: 'অপারেটর পরিচয়', hi: 'किसान पहचान' },
  'Farmer / Operator Name': { bn: 'কৃষক / অপারেটরের নাম', hi: 'किसान / ऑपरेटर का नाम' },
  'Contact Phone (Optional)': { bn: 'যোগাযোগ ফোন (ঐচ্ছিক)', hi: 'संपर्क फ़ोन (वैकल्पिक)' },
  'Village': { bn: 'গ্রাম', hi: 'गांव' },
  'District': { bn: 'জেলা', hi: 'जिला' },
  'Save Profile': { bn: 'প্রোফাইল সেভ করুন', hi: 'प्रोफ़ाइल सहेजें' },
  'Profile saved!': { bn: 'প্রোফাইল সেভ করা হল!', hi: 'प्रोफ़ाइल सहेजी गई!' },
  'Local State & Cache Reset': { bn: 'স্থানীয় অবস্থা ও ক্যাশ রিসেট', hi: 'लोकल डेटा और कैश रीसेट' },
  'Restore default sample plots and clear local storage.': {
    bn: 'ডিফল্ট নমুনা প্লট পুনরুদ্ধার করুন ও স্থানীয় সংগ্রহ পরিষ্কার করুন।',
    hi: 'डिफ़ॉल्ट नमूना प्लॉट बहाल करें और लोकल स्टोरेज साफ़ करें।'
  },
  'Reset Local Cache': { bn: 'স্থানীয় ক্যাশ রিসেট করুন', hi: 'लोकल कैश रीसेट करें' },
  'Confirm Reset': { bn: 'রিসেট নিশ্চিত করুন', hi: 'रीसेट की पुष्टि करें' },
  'Cancel': { bn: 'বাতিল করুন', hi: 'रद्द करें' }
};

// Ordered phrase replacements (longer phrases first) for dynamic text & backend strings
export const PHRASE_REPLACEMENTS = [
  // Dynamic sentences & multi-word phrases
  ['Simple explanations of each weather and soil data source used in KRISHI-MITRA, with expandable technical details.', 'KRISHI-MITRA-এ ব্যবহৃত প্রতিটি আবহাওয়া ও মাটির তথ্যসূত্রের সহজ ব্যাখ্যা ও কারিগরি বিবরণ।', 'KRISHI-MITRA में उपयोग किए गए प्रत्येक मौसम और मिट्टी डेटा स्रोत की सरल व्याख्या और तकनीकी विवरण।'],
  ['Helps understand weather patterns, soil moisture, and how green and healthy the crop looks.', 'আবহাওয়ার ধরন, মাটির আর্দ্রতা এবং ফসল কতটা সবুজ ও সুস্থ তা বুঝতে সাহায্য করে।', 'मौसम के पैटर्न, मिट्टी की नमी और फसल कितनी हरी और स्वस्थ दिखती है, यह समझने में मदद करता है।'],
  ['Gridded data reflects regional trends. Combine with laboratory soil testing before making treatment decisions.', 'গ্রিডেড তথ্য আঞ্চলিক প্রবণতা দেখায়। পরিচর্যার সিদ্ধান্ত নেওয়ার আগে ল্যাব মাটি পরীক্ষার সাথে মিলিয়ে নিন।', 'ग्रिडेड डेटा क्षेत्रीय रुझानों को दर्शाता है। उपचार का निर्णय लेने से पहले प्रयोगशाला मिट्टी परीक्षण के साथ मिलाकर देखें।'],
  ['Gridded weather data reflects regional patterns and may not capture local micro-climates on a single plot.', 'গ্রিডেড আবহাওয়া তথ্য আঞ্চলিক প্রবণতা দেখায় এবং একক জমির ক্ষুদ্র জলবায়ু সম্পূর্ণ প্রতিফলিত নাও করতে পারে।', 'ग्रिडेड मौसम डेटा क्षेत्रीय पैटर्न को दर्शाता है और एकल प्लॉट के सूक्ष्म-जलवायु को पूरी तरह से कैप्चर नहीं कर सकता है।'],
  ['Crop plans are agronomic recommendations based on regional calendars. Always check local market demand and certified seed availability before planting.', 'ফসল পরিকল্পনা আঞ্চলিক ক্যালেন্ডারের উপর ভিত্তি করে কৃষি সুপারিশ। বপনের আগে স্থানীয় বাজারের চাহিদা ও প্রত্যয়িত বীজের প্রাপ্যতা যাচাই করুন।', 'फसल योजनाएं क्षेत्रीय कैलेंडर पर आधारित कृषि सिफारिशें हैं। बुवाई से पहले हमेशा स्थानीय बाजार की मांग और प्रमाणित बीज की उपलब्धता की जांच करें।'],
  ['Risk screening is heuristic and should be verified with local agricultural officers and laboratory soil tests before making treatment decisions.', 'ঝুঁকি মূল্যায়ন প্রাথমিক এবং পরিচর্যার সিদ্ধান্ত নেওয়ার আগে স্থানীয় কৃষি অফিসার ও ল্যাব মাটি পরীক্ষার মাধ্যমে যাচাই করা উচিত।', 'जोखिम जांच प्रारंभिक है और उपचार का निर्णय लेने से पहले स्थानीय कृषि अधिकारियों और लैब मिट्टी परीक्षण से सत्यापित किया जाना चाहिए।'],
  ['Recovery tracking combines farmer observations with regional weather and soil context. Verify with local agricultural officers for critical decisions.', 'পুনরুদ্ধার ট্র্যাকিং কৃষকের পর্যবেক্ষণের সাথে আঞ্চলিক আবহাওয়া ও মাটির তথ্য যুক্ত করে। গুরুত্বপূর্ণ সিদ্ধান্তের জন্য কৃষি অফিসারের পরামর্শ নিন।', 'रिकवरी ट्रैकिंग किसान के अवलोकन को क्षेत्रीय मौसम और मिट्टी के संदर्भ के साथ जोड़ती है। महत्वपूर्ण निर्णयों के लिए स्थानीय कृषि अधिकारियों से सत्यापित करें।'],
  ['Satellite greenness shows plant vigor, not specific pest or nutrient names. Cloud cover may block optical views during monsoon months.', 'উপগ্রহ সবুজতা গাছের সজীবতা দেখায়, নির্দিষ্ট পোকা বা পুষ্টির নাম নয়। বর্ষাকালে মেঘের কারণে দৃশ্য বাধাগ্রস্ত হতে পারে।', 'उपग्रह हरियाली पौधे की ताकत दिखाती है, विशिष्ट कीट या पोषक तत्व के नाम नहीं। मानसून के महीनों में बादल दृश्य को रोक सकते हैं।'],
  ['Plan A: Soil-Restoring Pulse & Oilseed Diversification', 'পরিকল্পনা ক: মাটি-পুনরুদ্ধারকারী ডাল ও তৈলবীজ বহুমুখীকরণ', 'योजना A: मिट्टी सुधारक दाल और तिलहन विविधीकरण'],
  ['Plan B: Water-Conserving Commercial Tuber-Oilseed Rotation', 'পরিকল্পনা খ: জল-সাশ্রয়ী আলু ও তৈলবীজ আবর্তন', 'योजना B: जल-संरक्षण आलू और तिलहन फसल चक्र'],
  ['Plan A: Coastal Salinity-Resilient Pulse Relay', 'পরিকল্পনা ক: উপকূলীয় লবণাক্ততা-সহনশীল ডাল রিলে চাষ', 'योजना A: तटीय लवणता-सहिष्णु दाल रिले फसल चक्र'],
  ['Plan B: Low-Water Mustard & Summer Moong Cycle', 'পরিকল্পনা খ: স্বল্প-জলের সরিষা ও গ্রীষ্মকালীন মুগ চক্র', 'योजना B: कम पानी वाली सरसों और ग्रीष्मकालीन मूंग चक्र'],
  ['42% less water compared to continuous Boro Rice', 'টানা বোরো ধানের তুলনায় ৪২% কম জল লাগে', 'लगातार बोरो धान की तुलना में 42% कम पानी'],
  ['28% less water than Boro Rice; Sesame thrives on residual moisture', 'বোরো ধানের চেয়ে ২৮% কম জল; তিল অবশিষ্ট আর্দ্রতায় ভালো জন্মে', 'बोरो धान से 28% कम पानी; तिल बची हुई नमी में अच्छी तरह उगता है'],
  ['+35 to 45 kg N/ha biological fixation from Rhizobium root nodules', 'রাইজোবিয়াম শিকড়ের গুটি থেকে +৩৫ থেকে ৪৫ কেজি N/হেক্টর জৈব নাইট্রোজেন সংযোজন', 'राइजोबियम जड़ ग्रंथियों से +35 से 45 किग्रा N/हेक्टेयर जैविक नाइट्रोजन स्थिरीकरण'],
  ['Neutral; Sesame utilizes residual P & K applied to Potato', 'নিরপেক্ষ; আলুতে ব্যবহৃত অবশিষ্ট ফসফরাস ও পটাশ তিল গ্রহণ করে', 'संतुलित; आलू में डाले गए बचे हुए P और K का उपयोग तिल करता है'],
  ['High: Switching from Poaceae (Rice) to Brassicaceae (Mustard) and Fabaceae (Moong) breaks Stem Borer and Brown Planthopper carryover.', 'উচ্চ: ধান থেকে সরিষা ও মুগ ডালে পরিবর্তন মাজরা পোকা ও বাদামী শোষক পোকার জীবনচক্র ভেঙে দেয়।', 'उच्च: धान से सरसों और मूंग में बदलाव तना छेदक और भूरे फुदके के कीट चक्र को तोड़ता है।'],
  ['Moderate: Breaks bacterial wilt and nematode cycles with dry summer sesame.', 'মাঝারি: শুষ্ক গ্রীষ্মকালীন তিল চাষ ব্যাকটেরিয়াল উইল্ট ও কৃমির চক্র ভেঙে দেয়।', 'मध्यम: शुष्क ग्रीष्मकालीन तिल बैक्टीरियल विल्ट और नेमाटोड चक्र को तोड़ता है।'],
  ['Normal Non-Saline Soil', 'স্বাভাবিক অ-লবণাক্ত মাটি', 'सामान्य गैर-लवणीय मिट्टी'],
  ['Salt risk is low. Focus on saving winter soil moisture and rotating rice with pulses or oilseeds.', 'লবণের ঝুঁকি কম। শীতকালীন মাটির আর্দ্রতা সংরক্ষণ এবং ধানের সাথে ডাল বা তৈলবীজ আবর্তনে মনোযোগ দিন।', 'नमक का जोखिम कम है। सर्दियों में मिट्टी की नमी बचाने और धान के साथ दालों या तिलहन के फसल चक्र पर ध्यान दें।'],
  ['High Soil Salinity', 'উচ্চ মাটির লবণাক্ততা', 'उच्च मिट्टी लवणता'],
  ['Dry-season salt rise can harm sensitive winter crops. Grow salt-tolerant pulses (Khesari / Moong) and keep paddy straw mulch on the field.', 'শুষ্ক মৌসুমে লবণের উত্থান সংবেদনশীল শীতকালীন ফসলের ক্ষতি করতে পারে। লবণ-সহনশীল ডাল (খেসারি / মুগ) চাষ করুন এবং জমিতে ধানের খড়ের মালচ রাখুন।', 'सूखे मौसम में नमक का बढ़ना संवेदनशील रबी फसलों को नुकसान पहुंचा सकता है। लवण-सहिष्णु दालें (खेसारी / मूंग) उगाएं और खेत में धान के पुआल की मल्च रखें।'],
  ['Flood & Waterlogging', 'বন্যা ও জলমগ্নতা', 'बाढ़ और जलभराव'],
  ['Accumulated rainfall is low; standing water unlikely in current conditions.', 'পুঞ্জীভূত বৃষ্টিপাত কম; বর্তমান অবস্থায় জল জমার সম্ভাবনা কম।', 'संचित बारिश कम है; वर्तमान स्थिति में जलभराव की संभावना नहीं है।'],
  ['Maintain standard field furrows between crop beds.', 'ফসলের বেডের মধ্যে স্বাভাবিক নিষ্কাশন নালা বজায় রাখুন।', 'फसल क्यारियों के बीच सामान्य जल निकासी नालियां बनाए रखें।'],
  ['Coastal Soil Salinity', 'উপকূলীয় মাটির লবণাক্ততা', 'तटीय मिट्टी की लवणता'],
  ['Standard crop agronomy applicable; no special desalinization measures needed.', 'স্বাভাবিক কৃষি পদ্ধতি প্রযোজ্য; বিশেষ লবণ দূরীকরণ ব্যবস্থার প্রয়োজন নেই।', 'सामान्य कृषि पद्धति लागू; किसी विशेष लवण निवारण उपाय की आवश्यकता नहीं है।'],
  ['Seasonal Temperature & Heat Stress', 'মৌসুমীয় তাপমাত্রা ও তাপ চাপ', 'मौसमी तापमान और गर्मी का तनाव'],
  ['Optimal temperature window for active growth and reproductive emergence.', 'সক্রিয় বৃদ্ধি ও ফুল-ফল ধরার জন্য অনুকূল তাপমাত্রা।', 'सक्रिय वृद्धि और फूल आने के लिए अनुकूल तापमान समय।'],
  ['Excess Rainfall', 'অতিরিক্ত বৃষ্টিপাত', 'अत्यधिक वर्षा'],
  ['Precipitation within normal seasonal absorption bounds.', 'বৃষ্টিপাত স্বাভাবিক মৌসুমীয় শোষণ সীমার মধ্যে রয়েছে।', 'वर्षा सामान्य मौसमी अवशोषण सीमा के भीतर है।'],
  ['Normal irrigation schedule may proceed.', 'স্বাভাবিক সেচ সময়সূচী চালিয়ে যাওয়া যেতে পারে।', 'सामान्य सिंचाई कार्यक्रम जारी रखा जा सकता है।'],
  ['Drought & Moisture Stress', 'খরা ও আর্দ্রতার চাপ', 'सूखा और नमी का तनाव'],
  ['Rainfall and soil moisture are adequate for current crop growth stage.', 'বর্তমান ফসলের বৃদ্ধির ধাপের জন্য বৃষ্টিপাত ও মাটির আর্দ্রতা পর্যাপ্ত।', 'वर्तमान फसल वृद्धि चरण के लिए वर्षा और मिट्टी की नमी पर्याप्त है।'],
  ['Continue regular field monitoring.', 'নিয়মিত মাঠ পর্যবেক্ষণ চালিয়ে যান।', 'नियमित खेत निगरानी जारी रखें।'],
  ['Dry harvested grain below 14% moisture before storage', 'সংরক্ষণের আগে কাটা ধান ১৪% আর্দ্রতার নিচে শুকিয়ে নিন', 'भंडारण से पहले कटे हुए अनाज को 14% नमी से नीचे सुखाएं'],
  ['Sun-dry harvested Aman paddy grain below 14% moisture to prevent fungal spoilage and storage loss.', 'ছত্রাকের ক্ষতি ও সংরক্ষণ অপচয় রোধে কাটা আমন ধান রোদে ১৪% আর্দ্রতার নিচে শুকিয়ে নিন।', 'फंगल खराब होने और भंडारण नुकसान को रोकने के लिए कटे हुए अमन धान को धूप में 14% नमी से नीचे सुखाएं।'],
  ['Sun-dry harvested Aman paddy grain below 14% moisture to prevent fungal spoilage.', 'ছত্রাকের ক্ষতি রোধে কাটা আমন ধান রোদে ১৪% আর্দ্রতার নিচে শুকিয়ে নিন।', 'फंगल नुकसान को रोकने के लिए कटे हुए अमन धान को धूप में 14% नमी से नीचे सुखाएं।'],
  ['Clear perimeter drainage channels', 'চারপাশের জল নিষ্কাশন নালা পরিষ্কার করুন', 'खेत के चारों ओर जल निकासी नालियां साफ करें'],
  ['Open field drainage channels so excess surface water drains before winter potato or mustard sowing.', 'শীতকালীন আলু বা সরিষা বপনের আগে অতিরিক্ত জল বের করার জন্য মাঠের নিষ্কাশন নালা খুলে দিন।', 'सर्दियों में आलू या सरसों की बुवाई से पहले अतिरिक्त पानी निकालने के लिए खेत की जल निकासी नालियां खोलें।'],
  ['Open field drainage channels so excess surface water drains before winter sowing.', 'শীতকালীন বপনের আগে অতিরিক্ত জল বের করার জন্য মাঠের নিষ্কাশন নালা খুলে দিন।', 'सर्दियों की बुवाई से पहले अतिरिक्त पानी निकालने के लिए खेत की जल निकासी नालियां खोलें।'],
  ['Keep paddy straw mulch on soil surface (15–20 cm)', 'মাটির উপরে ধানের খড়ের মালচ রাখুন (১৫–২০ সেমি)', 'मिट्टी की सतह पर धान के पुआल की मल्च रखें (15–20 सेमी)'],
  ['Retain crop residue mulch to conserve soil moisture and reduce irrigation need.', 'মাটির আর্দ্রতা সংরক্ষণ ও সেচের প্রয়োজন কমাতে ফসলের অবশিষ্টাংশের মালচ রাখুন।', 'मिट्टी की नमी बचाने और सिंचाई की आवश्यकता कम करने के लिए फसल अवशेष मल्च रखें।'],
  ['Retain crop residue mulch to conserve soil moisture and reduce salt rise.', 'মাটির আর্দ্রতা সংরক্ষণ ও লবণের উত্থান কমাতে ফসলের অবশিষ্টাংশের মালচ রাখুন।', 'मिट्टी की नमी बचाने और नमक का बढ़ाव कम करने के लिए फसल अवशेष मल्च रखें।'],
  ['Prepare certified winter pulse or mustard seed', 'প্রত্যয়িত শীতকালীন ডাল বা সরিষার বীজ প্রস্তুত করুন', 'प्रमाणित शीतकालीन दाल या सरसों के बीज तैयार करें'],
  ['Collect certified Mustard (B-9), Lentil, or Green Gram seed from local block seed store.', 'স্থানীয় ব্লক বীজ ভাণ্ডার থেকে প্রত্যয়িত সরিষা (B-9), মসুর বা মুগ বীজ সংগ্রহ করুন।', 'स्थानीय ब्लॉक बीज भंडार से प्रमाणित सरसों (B-9), मसুর या मूंग के बीज प्राप्त करें।'],
  ['Collect certified Mustard (B-9), Lentil, or Khesari seed for timely Rabi sowing.', 'সময়মতো রবি বপনের জন্য প্রত্যয়িত সরিষা (B-9), মসুর বা খেসারি বীজ সংগ্রহ করুন।', 'समय पर रबी बुवाई के लिए प्रमाणित सरसों (B-9), मसूर या खेसारी के बीज एकत्र करें।'],
  ['Kharif Aman Paddy Transplanting Verified', 'খরিফ আমন ধান রোপণ যাচাইকৃত', 'खरीफ अमन धान रोपाई सत्यापित'],
  ['Normal monsoon onset (245mm June-July rainfall); puddling and paddy transplanting completed on schedule.', 'স্বাভাবিক বর্ষার আগমন (জুন-জুলাইয়ে ২৪৫ মিমি বৃষ্টি); সময়মতো কাদা করা ও ধান রোপণ সম্পন্ন।', 'सामान्य मानसून शुरुआत (जून-जुलाई में 245 मिमी बारिश); समय पर पडलिंग और धान की रोपाई पूरी हुई।'],
  ['Late-October Cyclonic Rain Spell (+38mm/48hr)', 'অক্টোবরের শেষে ঘূর্ণিঝড়ের বৃষ্টি (+৩৮ মিমি/৪৮ ঘণ্টা)', 'अक्टूबर के अंत में चक्रवाती बारिश (+38 मिमी/48 घंटे)'],
  ['Standing water accumulated in low-lying subplots during grain maturity; temporary lodging observed on 15% of plot.', 'ধান পাকার সময় নিচু জমিতে জল জমেছিল; ১৫% জমিতে সাময়িকভাবে ধান হেলে পড়েছিল।', 'अनाज पकने के दौरान निचले हिस्सों में पानी जमा हुआ; 15% प्लॉट में अस्थायी रूप से फसल झुकी।'],
  ['Perimeter Drainage Furrows Cleared & Paddy Harvested', 'চারপাশের নিষ্কাশন নালা পরিষ্কার ও ধান কাটা সম্পন্ন', 'परिधि जल निकासी नालियां साफ और धान की कटाई पूरी'],
  ['Surface water drained into canal within 48 hours; Kharif rice harvested cleanly with 15cm straw stubble retained.', '৪৮ ঘণ্টার মধ্যে উপরিভাগের জল খালে নিষ্কাশিত; ১৫ সেমি খড়ের গোড়া রেখে খরিফ ধান পরিষ্কারভাবে কাটা হয়েছে।', '48 घंटों के भीतर सतह का पानी नहर में निकाला गया; 15 सेमी पुआल छोड़कर खरीफ धान की साफ कटाई हुई।'],
  ['District Laboratory Soil Screening', 'জেলা ল্যাবরেটরি মাটি পরীক্ষা', 'जिला प्रयोगशाला मिट्टी जांच'],
  ['Soil pH 6.5 and EC 0.35 dS/m verified non-saline. Low nitrogen flagged; legume inclusion recommended.', 'মাটির pH 6.5 এবং EC 0.35 dS/m অ-লবণাক্ত হিসেবে যাচাইকৃত। কম নাইট্রোজেন চিহ্নিত; ডাল শস্য অন্তর্ভুক্তির পরামর্শ দেওয়া হয়েছে।', 'मिट्टी pH 6.5 और EC 0.35 dS/m गैर-लवणीय सत्यापित। कम नाइट्रोजन चिह्नित; दलहनी फसल शामिल करने की सिफारिश।'],
  ['Rabi Sowing Window Active (Potato / Mustard)', 'রবি বপনের সময় সক্রিয় (আলু / সরিষা)', 'रबी बुवाई का समय सक्रिय (आलू / सरसों)'],
  ['Root-zone moisture stabilized at 0.32 cm³/cm³; early tuber and oilseed emergence monitored.', 'শিকড় অঞ্চলের আর্দ্রতা 0.32 cm³/cm³-এ স্থিতিশীল; প্রাথমিক আলু ও তৈলবীজের অঙ্কুরোদগম পর্যবেক্ষণ করা হচ্ছে।', 'जड़-क्षेत्र की नमी 0.32 cm³/cm³ पर स्थिर; शुरुआती आलू और तिलहन अंकुरण की निगरानी की जा रही है।'],
  ['Post-Harvest Transition Ready (Optimal Moisture)', 'ফসল কাটার পরবর্তী প্রস্তুতির জন্য উপযুক্ত (সঠিক আর্দ্রতা)', 'कटाई के बाद अगली फसल के लिए तैयार (उत्तम नमी)'],
  ['Intensive agricultural belt with high cropping intensity. Demonstrates alluvial Gangetic farming workflows.', 'উচ্চ শস্য নিবিড়তাসহ নিবিড় কৃষি অঞ্চল। গাঙ্গেয় পলিমাটির কৃষি পদ্ধতি প্রদর্শন করে।', 'उच्च फसल सघनता वाला सघन कृषि क्षेत्र। गांगेय जलोढ़ खेती कार्यप्रणाली को दर्शाता है।'],
  ['Commercial multi-crop rotation scenario balancing water demand and canopy coverage.', 'জলের চাহিদা ও ফসলের আচ্ছাদন ভারসাম্যপূর্ণ বাণিজ্যিক বহু-ফসল আবর্তন।', 'पानी की मांग और फसल आवरण को संतुलित करने वाला व्यावसायिक बहु-फसल चक्र।'],
  ['Coastal delta demonstration profile prone to tidal surge risk and dry-season soil salinity.', 'জোয়ারের জলোচ্ছ্বাস ও শুষ্ক মৌসুমের লবণাক্ততার ঝুঁকিপূর্ণ উপকূলীয় বদ্বীপ খামার প্রোফাইল।', 'ज्वारीय उछाल और सूखे मौसम की मिट्टी की लवणता के प्रति संवेदनशील तटीय डेल्टा प्रोफ़ाइल।'],

  // Common UI Badges, Labels, Units, Crops, Stages, Districts
  ['LIVE DATA', 'লাইভ তথ্য', 'लाइव डेटा'],
  ['SAMPLE DATA', 'নমুনা তথ্য', 'नमूना डेटा'],
  ['SAMPLE', 'নমুনা', 'नमूना'],
  ['GUIDANCE', 'নির্দেশিকা', 'मार्गदर्शन'],
  ['LAB TEST', 'ল্যাব পরীক্ষা', 'लैब टेस्ट'],
  ['OPEN DATA', 'উন্মুক্ত তথ্য', 'ओपन डेटा'],
  ['REGIONAL GRID', 'আঞ্চলিক গ্রিড', 'क्षेत्रीय ग्रिड'],
  ['Evaluated', 'মূল্যায়িত', 'मूल्यांकित'],
  ['Verified', 'যাচাইকৃত', 'सत्यापित'],
  ['Healthy Crop Stand', 'সুস্থ ফসলের অবস্থা', 'स्वस्थ फसल स्थिति'],
  ['Good Moisture', 'ভালো আর্দ্রতা', 'अच्छी नमी'],
  ['Very Wet', 'অতিরিক্ত ভেজা', 'बहुत गीला'],
  ['Day High:', 'দিনের সর্বোচ্চ:', 'दिन का अधिकतम:'],
  ['Night Low:', 'রাতের সর্বনিম্ন:', 'रात का न्यूनतम:'],
  ['Humidity:', 'আর্দ্রতা:', 'आर्द्रता:'],
  ['Last 7 Days:', 'গত ৭ দিন:', 'पिछले 7 दिन:'],
  ['Deep Soil:', 'গভীর মাটি:', 'गहरी मिट्टी:'],
  ['0–100 cm depth', '০–১০০ সেমি গভীরতা', '0–100 सेमी गहराई'],
  ['Threshold:', 'সীমা:', 'सीमा:'],
  ['Organic Carbon', 'জৈব কার্বন', 'जैविक कार्बन'],
  ['Texture:', 'মাটির বুনট:', 'मिट्टी की बनावट:'],
  ['Advice:', 'পরামর্শ:', 'सलाह:'],
  ['Normal:', 'স্বাভাবিক:', 'सामान्य:'],
  ['Peak:', 'সর্বোচ্চ:', 'उच्चतम:'],
  ['Risk:', 'ঝুঁকি:', 'जोखिम:'],
  ['Selected location:', 'নির্বাচিত অবস্থান:', 'चयनित स्थान:'],
  ['Drag pin or tap map', 'পিন টানুন বা মানচিত্রে ট্যাপ করুন', 'पिन खींचें या मानचित्र पर टैप करें'],
  ['West Bengal, India', 'পশ্চিমবঙ্গ, ভারত', 'पश्चिम बंगाल, भारत'],
  ['West Bengal', 'পশ্চিমবঙ্গ', 'पश्चिम बंगाल'],
  ['Burdwan Alluvial Demo Plot', 'বর্ধমান পলিমাটি নমুনা খামার', 'बर्दवान जलोढ़ नमूना प्लॉट'],
  ['Hooghly Multi-Crop Demo Farm', 'হুগলি বহু-ফসল নমুনা খামার', 'हुगली बहु-फसल नमूना खेत'],
  ['Gosaba Coastal & Delta Demo Farm', 'গোসাবা উপকূলীয় ও বদ্বীপ নমুনা খামার', 'गोसाबा तटीय और डेल्टा नमूना खेत'],
  ['Purba Bardhaman', 'পূর্ব বর্ধমান', 'पूर्व बर्दवान'],
  ['Paschim Bardhaman', 'পশ্চিম বর্ধমান', 'पश्चिम बर्दवान'],
  ['South 24 Parganas', 'দক্ষিণ ২৪ পরগনা', 'दक्षिण 24 परगना'],
  ['North 24 Parganas', 'উত্তর ২৪ পরগনা', 'उत्तर 24 परगना'],
  ['Hooghly', 'হুগলি', 'हुगली'],
  ['Nadia', 'নদিয়া', 'नदिया'],
  ['Murshidabad', 'মুর্শিদাবাদ', 'मुर्शिदाबाद'],
  ['Purba Medinipur', 'পূর্ব মেদিনীপুর', 'पूर्व मेदिनीपुर'],
  ['Paschim Medinipur', 'পশ্চিম মেদিনীপুর', 'पश्चिम मेदिनीपुर'],
  ['Bankura', 'বাঁকুড়া', 'बांकुड़ा'],
  ['Purulia', 'পুরুলিয়া', 'पुरुलिया'],
  ['Birbhum', 'বীরভূম', 'बीरभूम'],
  ['Malda', 'মালদা', 'मालदा'],
  ['Howrah', 'হাওড়া', 'हावड़ा'],
  ['Kolkata', 'কলকাতা', 'कोलकाता'],
  ['Burdwan', 'বর্ধমান', 'बर्दवान'],
  ['Gosaba', 'গোসাবা', 'गोसाबा'],
  ['Old Alluvial Zone (Gangetic Plain)', 'পুরাতন পলিমাটি অঞ্চল (গাঙ্গেয় সমভূমি)', 'पुराना जलोढ़ क्षेत्र (गांगेय मैदान)'],
  ['New Alluvial Zone (Lower Gangetic)', 'নতুন পলিমাটি অঞ্চল (নিম্ন গাঙ্গেয়)', 'नया जलोढ़ क्षेत्र (निचला गांगेय)'],
  ['Coastal Saline Delta (Sundarbans)', 'উপকূলীয় লবণাক্ত বদ্বীপ (সুন্দরবন)', 'तटीय लवणीय डेल्टा (सुंदरबन)'],
  ['Gangetic Alluvium (Sandy Clay Loam)', 'গাঙ্গেয় পলিমাটি (বেলে দোআঁশ)', 'गांगेय जलोढ़ (बलुई दोमट मिट्टी)'],
  ['Clay Loam with High Organic Matter', 'উচ্চ জৈব পদার্থযুক্ত এঁটেল দোআঁশ', 'उच्च जैविक पदार्थ वाली चिकनी दोमट मिट्टी'],
  ['Saline Coastal Clay', 'লবণাক্ত উপকূলীয় এঁটেল মাটি', 'लवणीय तटीय चिकनी मिट्टी'],
  ['Rainfed Aman Paddy', 'বর্ষানির্ভর আমন ধান', 'वर्षा आधारित अमन धान'],
  ['Early Aman Paddy', 'আগাম আমন ধান', 'अगेती अमन धान'],
  ['Aman Paddy (Kharif)', 'আমন ধান (খরিফ)', 'अमन धान (खरीफ)'],
  ['Boro Paddy (Summer)', 'বোরো ধান (গ্রীষ্ম)', 'बोरो धान (गर्मी)'],
  ['Potato (Rabi)', 'আলু (রবি)', 'आलू (रबी)'],
  ['Mustard (Rabi)', 'সরিষা (রবি)', 'सरसों (रबी)'],
  ['Jute (Pre-Kharif)', 'পাট (প্রাক-খরিফ)', 'जूट (प्री-खरीफ)'],
  ['Sesame / Til', 'তিল', 'तिल'],
  ['Sesame (Til)', 'তিল', 'तिल'],
  ['Pulses (Moong / Lentil)', 'ডাল (মুগ / মসুর)', 'दालें (मूंग / मसूर)'],
  ['Moong (Green Gram)', 'মুগ ডাল', 'मूंग दाल'],
  ['Kufri Pukhraj Potato', 'কুফরি পোখরাজ আলু', 'कुफरी पुखराज आलू'],
  ['Mustard (B-9 / Binoy)', 'সরিষা (B-9 / বিনয়)', 'सरसों (B-9 / बिनॉय)'],
  ['Mustard (Binoy)', 'সরিষা (বিনয়)', 'सरसों (बिनॉय)'],
  ['Summer Moong (Green Gram)', 'গ্রীষ্মকালীন মুগ ডাল', 'ग्रीष्मकालीन मूंग दाल'],
  ['Summer Sesame (Til)', 'গ্রীষ্মকালীন তিল', 'ग्रीष्मकालीन तिल'],
  ['Jute & Paddy', 'পাট ও ধান', 'जूट और धान'],
  ['Aman Paddy', 'আমন ধান', 'अमन धान'],
  ['Boro Paddy', 'বোরো ধান', 'बोरो धान'],
  ['Potato', 'আলু', 'आलू'],
  ['Mustard', 'সরিষা', 'सरसों'],
  ['Sesame', 'তিল', 'तिल'],
  ['Moong', 'মুগ ডাল', 'मूंग'],
  ['Lentil', 'মসুর ডাল', 'मसूर'],
  ['Khesari', 'খেসারি ডাল', 'खेसारी'],
  ['Jute', 'পাট', 'जूट'],
  ['Fallow / Rest', 'পতিত / বিশ্রাম', 'परती / विश्राम'],
  ['Fallow / Prep', 'পতিত / প্রস্তুতি', 'परती / तैयारी'],
  ['Green Manure / Rest', 'সবুজ সার / বিশ্রাম', 'हरी खाद / विश्राम'],
  ['Fallow', 'পতিত', 'परती'],
  ['Cereal (Poaceae)', 'দানাশস্য (ধান)', 'अनाज (धान)'],
  ['Oilseed (Brassicaceae)', 'তৈলবীজ (সরিষা)', 'तिलहन (सरसों)'],
  ['Oilseed (Pedaliaceae)', 'তৈলবীজ (তিল)', 'तिलहन (तिल)'],
  ['Legume (Fabaceae)', 'ডাল শস্য', 'दलहन फसल'],
  ['Tuber (Solanaceae)', 'কন্দ ফসল (আলু)', 'कंद फसल (आलू)'],
  ['Soil Recovery', 'মাটি পুনরুদ্ধার', 'मिट्टी सुधार'],
  ['Preparation', 'জমি প্রস্তুতি', 'खेत की तैयारी'],
  ['Bulb enlargement', 'কন্দ বৃদ্ধি', 'कंद वृद्धि'],
  ['Maturity / Harvest', 'পক্বতা / ফসল কাটা', 'पकना / कटाई'],
  ['Sowing / Vegetative', 'বপন / অঙ্গজ বৃদ্ধি', 'बुवाई / वानस्पतिक वृद्धि'],
  ['Vegetative growth', 'অঙ্গজ বৃদ্ধি', 'वानस्पतिक वृद्धि'],
  ['Flowering', 'ফুল আসা', 'फूल आना'],
  ['Harvesting', 'ফসল কাটা', 'कटाई'],
  ['Land Puddling', 'জমি কাদা করা', 'पडलिंग / खेत तैयार करना'],
  ['Transplanting', 'চারা রোপণ', 'रोपाई'],
  ['Tillering', 'কুশি ছাড়া', 'कल्ले निकलना'],
  ['Panicle Initiation', 'থোড় আসা', 'बालियां निकलना'],
  ['Land Prep & Sowing', 'জমি প্রস্তুতি ও বপন', 'खेत की तैयारी और बुवाई'],
  ['Active Stand', 'দাঁড়ানো ফসল', 'खड़ी फसल'],
  ['Resting', 'বিশ্রাম', 'विश्राम'],
  ['Scheduled', 'নির্ধারিত', 'निर्धारित'],
  ['Standing', 'দাঁড়ানো', 'खड़ी फसल'],
  ['Base Map:', 'বেস ম্যাপ:', 'बेस मैप:'],
  ['Satellite', 'উপগ্রহ', 'उपग्रह'],
  ['Street', 'রাস্তা', 'स्ट्रीट'],
  ['Terrain', 'ভূপ্রকৃতি', 'भू-भाग'],
  ['Focus Plot', 'জমিতে ফোকাস', 'प्लॉट पर फोकस'],
  ['WB Overview', 'পশ্চিমবঙ্গ মানচিত্র', 'पश्चिम बंगाल दृश्य'],
  ['My GPS', 'আমার GPS', 'मेरा GPS'],
  ['Fullscreen', 'পূর্ণ পর্দা', 'फुलस्क्रीन'],
  ['Map Layers:', 'মানচিত্রের স্তর:', 'मानचित्र परतें:'],
  ['Plot Boundaries', 'জমির সীমানা', 'प्लॉट सीमाएं'],
  ['Crop Greenness', 'ফসলের সবুজতা', 'फसल हरियाली'],
  ['Rainfall', 'বৃষ্টিপাত', 'बारिश'],
  ['Salinity Zone', 'লবণাক্ত অঞ্চল', 'लवणता क्षेत्र'],
  ['Layer opacity:', 'স্তরের স্বচ্ছতা:', 'परत पारदर्शिता:'],
  ['Low', 'কম', 'कम'],
  ['LOW', 'কম', 'कम'],
  ['Fair', 'মোটামুটি', 'सामान्य'],
  ['Moderate', 'মাঝারি', 'मध्यम'],
  ['MODERATE', 'মাঝারি', 'मध्यम'],
  ['High', 'উচ্চ', 'उच्च'],
  ['HIGH', 'উচ্চ', 'उच्च'],
  ['Neutral', 'নিরপেক্ষ', 'उदासीन (संतुलित)'],
  ['Acidic', 'অম্লীয়', 'अम्लीय'],
  ['Alkaline', 'ক্ষারীয়', 'क्षारीय'],
  ['Medium', 'মাঝারি', 'मध्यम'],
  ['✓ Low salt', '✓ কম লবণ', '✓ कम नमक'],
  ['⚠ High salt', '⚠ উচ্চ লবণ', '⚠ अधिक नमक'],
  ['Non-Saline', 'অ-লবণাক্ত', 'गैर-लवणीय'],
  ['Open Weather & Satellite Sources', 'উন্মুক্ত আবহাওয়া ও উপগ্রহ তথ্যসূত্র', 'खुले मौसम और उपग्रह डेटा स्रोत'],
  ['Open Weather & Climate Sources', 'উন্মুক্ত আবহাওয়া ও জলবায়ু তথ্যসূত্র', 'खुले मौसम और जलवायु डेटा स्रोत'],
  ['Open Weather & Crop Calendar Sources', 'উন্মুক্ত আবহাওয়া ও ফসল ক্যালেন্ডার তথ্যসূত্র', 'खुले मौसम और फसल कैलेंडर स्रोत'],
  ['Open Weather, Soil & Hazard Sources', 'উন্মুক্ত আবহাওয়া, মাটি ও ঝুঁকি তথ্যসূত্র', 'खुले मौसम, मिट्टी और जोखिम स्रोत'],
  ['Open Weather, Satellite & Soil Sources', 'উন্মুক্ত আবহাওয়া, উপগ্রহ ও মাটি তথ্যসূত্র', 'खुले मौसम, उपग्रह और मिट्टी स्रोत'],
  ['Open Satellite & Weather Sources', 'উন্মুক্ত উপগ্রহ ও আবহাওয়া তথ্যসূত্র', 'खुले उपग्रह और मौसम स्रोत'],
  ['Regional Grid', 'আঞ্চলিক গ্রিড', 'क्षेत्रीय ग्रिड'],
  ['District Level', 'জেলা স্তর', 'जिला स्तर'],
  ['Current Season', 'চলতি মৌসুম', 'वर्तमान सीजन'],
  ['Current Cropping Season', 'চলতি চাষের মৌসুম', 'वर्तमान फसल सीजन'],
  ['Multi-Year Baseline + Current Season', 'বহু-বছরের গড় + চলতি মৌসুম', 'बहु-वर्षीय आधार + वर्तमान सीजन'],
  ['Normal withdrawal (+4% seasonal cumulative total vs 10-yr baseline)', 'স্বাভাবিক বিদায় (+৪% মৌসুমীয় মোট বৃষ্টিপাত ১০-বছরের গড়ের তুলনায়)', 'सामान्य वापसी (10-वर्षीय औसत की तुलना में +4% मौसमी कुल बारिश)'],
  ['Low (Winter Rabi sowing thermal envelope optimal: 19.5°C–31.8°C)', 'কম (শীতকালীন রবি বপনের তাপমাত্রা অনুকূল: ১৯.৫°C–৩১.৮°C)', 'कम (शीतकालीन रबी बुवाई का तापमान अनुकूल: 19.5°C–31.8°C)'],
  ['Moderate: October late rainfall (+17mm above normal) slightly delayed potato ridge drying.', 'মাঝারি: অক্টোবরের শেষের বৃষ্টিপাত (স্বাভাবিকের চেয়ে +১৭ মিমি) আলুর ভেলির মাটি শুকাতে কিছুটা বিলম্ব করেছে।', 'मध्यम: अक्टूबर के अंत की बारिश (सामान्य से +17 मिमी अधिक) से आलू की मेड़ सूखने में थोड़ी देरी हुई।'],
  ['Soil salinity safe: ECe 0.35 dS/m (District Soil Testing Laboratory, Burdwan) is well within non-saline agricultural threshold (< 2.0 dS/m).', 'মাটির লবণাক্ততা নিরাপদ: ECe 0.35 dS/m (জেলা মাটি পরীক্ষা ল্যাব, বর্ধমান) অ-লবণাক্ত কৃষি সীমার (< 2.0 dS/m) মধ্যে রয়েছে।', 'मिट्टी की लवणता सुरक्षित: ECe 0.35 dS/m (जिला मिट्टी परीक्षण प्रयोगशाला, बर्दवान) गैर-लवणीय कृषि सीमा (< 2.0 dS/m) के भीतर है।'],
  ['Temperatures favorable: Peak max temp 29.4°C is well within safe physiological range (threshold: 35°C).', 'তাপমাত্রা অনুকূল: সর্বোচ্চ তাপমাত্রা ২৯.৪°C নিরাপদ সীমার (৩৫°C) মধ্যে রয়েছে।', 'तापमान अनुकूल: अधिकतम तापमान 29.4°C सुरक्षित सीमा (35°C) के भीतर है।'],
  ['Recent 7-day accumulation: 14.7 mm.', 'গত ৭ দিনের মোট বৃষ্টিপাত: ১৪.৭ মিমি।', 'पिछले 7 दिनों की कुल बारिश: 14.7 मिमी।'],
  ['Non-Saline (EC < 2.0 dS/m)', 'অ-লবণাক্ত (EC < 2.0 dS/m)', 'गैर-लवणीय (EC < 2.0 dS/m)'],
  ['Early Rabi Emergence', 'প্রাথমিক রবি অঙ্কুরোদগম', 'प्रारंभिक रबी अंकुरण'],
  ['Sufficient', 'পর্যাপ্ত', 'पर्याप्त'],
  ['Positive (prevents summer tube-well aquifer drawdown)', 'ইতিবাচক (গ্রীষ্মকালীন টিউবওয়েলের ভূগর্ভস্থ জলস্তর হ্রাস রোধ করে)', 'सकारात्मक (गर्मियों में ट्यूबवेल के भूजल स्तर को गिरने से रोकता है)'],
  ['Open weather and satellite data sources used for regional context.', 'আঞ্চলিক প্রেক্ষাপটের জন্য ব্যবহৃত উন্মুক্ত আবহাওয়া ও উপগ্রহ তথ্যসূত্র।', 'क्षेत्रीय संदर्भ के लिए उपयोग किए गए खुले मौसम और उपग्रह डेटा स्रोत।'],
  ['Open weather and satellite data used for regional conditions, soil moisture, and crop health context. These regional estimates do not replace plot-level laboratory soil testing.', 'আঞ্চলিক আবহাওয়া, মাটির আর্দ্রতা ও ফসলের স্বাস্থ্যের জন্য ব্যবহৃত উন্মুক্ত আবহাওয়া ও উপগ্রহ তথ্য। এই আঞ্চলিক অনুমানগুলি প্লট-স্তরের ল্যাব মাটি পরীক্ষার বিকল্প নয়।', 'क्षेत्रीय स्थितियों, मिट्टी की नमी और फसल स्वास्थ्य संदर्भ के लिए उपयोग किया जाने वाला खुला मौसम और उपग्रह डेटा। ये क्षेत्रीय अनुमान प्लॉट-स्तरीय लैब मिट्टी परीक्षण का विकल्प नहीं हैं।'],
  ['KRISHI-MITRA is an innovation project developed by Team INOVATRIX for the Seva First Innovation Challenge – Eastern Region. It is not officially affiliated with, endorsed by, or sponsored by Seva First, the Government of West Bengal, or any government agency. Satellite and weather references describe open data sources only.', 'KRISHI-MITRA হলো সেভা ফার্স্ট ইনোভেশন চ্যালেঞ্জ – পূর্বাঞ্চলের জন্য Team INOVATRIX দ্বারা নির্মিত একটি উদ্ভাবনী প্রকল্প। উপগ্রহ ও আবহাওয়ার উল্লেখগুলি শুধুমাত্র উন্মুক্ত তথ্যসূত্র বর্ণনা করে।', 'KRISHI-MITRA सेवा फर्स्ट इनोवेशन चैलेंज – पूर्वी क्षेत्र के लिए Team INOVATRIX द्वारा विकसित एक नवाचार परियोजना है। उपग्रह और मौसम संदर्भ केवल खुले डेटा स्रोतों का वर्णन करते हैं।'],
  ['Agricultural decision support', 'কৃষি সিদ্ধান্ত সহায়তা', 'कृषि निर्णय सहायता'],
  ['Open Weather & Climate Archive', 'উন্মুক্ত আবহাওয়া ও জলবায়ু আর্কাইভ', 'खुला मौसम और जलवायु संग्रह'],
  ['Temperature, Sunshine & Seasonal Rainfall Patterns', 'তাপমাত্রা, সূর্যালোক ও মৌসুমীয় বৃষ্টিপাতের ধরণ', 'तापमान, धूप और मौसमी बारिश के पैटर्न'],
  ['Helps us understand normal seasonal temperatures, humidity, soil wetness, and whether recent rainfall is higher or lower than the regional average.', 'স্বাভাবিক মৌসুমীয় তাপমাত্রা, আর্দ্রতা, মাটির ভেজাভাব এবং সাম্প্রতিক বৃষ্টিপাত আঞ্চলিক গড়ের চেয়ে বেশি না কম তা বুঝতে সাহায্য করে।', 'सामान्य मौसमी तापमान, आर्द्रता, मिट्टी की नमी और हाल की बारिश क्षेत्रीय औसत से अधिक है या कम, यह समझने में मदद करता है।'],
  ['Regional weather grid (~50 km area around your district)', 'আঞ্চলিক আবহাওয়া গ্রিড (আপনার জেলার চারপাশে ~৫০ কিমি এলাকা)', 'क्षेत्रीय मौसम ग्रिड (आपके जिले के आसपास ~50 किमी क्षेत्र)'],
  ['Gridded resolution reflects district-level weather patterns and does not capture tree shade or narrow canal micro-climates on a single plot.', 'গ্রিডেড রেজোলিউশন জেলা-স্তরের আবহাওয়ার ধরণ প্রতিফলিত করে এবং একক জমির গাছের ছায়া বা ছোট খালের ক্ষুদ্র জলবায়ু ক্যাপচার করে না।', 'ग्रिडेड रिज़ॉल्यूशन जिला-स्तरीय मौसम पैटर्न को दर्शाता है और एकल प्लॉट पर पेड़ की छाया या संकरी नहर के सूक्ष्म-जलवायु को कैप्चर नहीं करता है।'],
  ['Satellite Rainfall', 'উপগ্রহ বৃষ্টিপাত', 'उपग्रह वर्षा'],
  ['Recent Rainfall Totals', 'সাম্প্রতিক মোট বৃষ্টিপাত', 'हाल की कुल बारिश'],
  ['Helps track heavy rain spells, cyclone downpours, and waterlogging risk across your block.', 'আপনার ব্লক জুড়ে ভারী বৃষ্টি, ঘূর্ণিঝড়ের বর্ষণ এবং জলমগ্নতার ঝুঁকি ট্র্যাক করতে সাহায্য করে।', 'आपके ब्लॉक में भारी बारिश, चक्रवाती बारिश और जलभराव के जोखिम को ट्रैक करने में मदद करता है।'],
  ['Block-level rainfall grid (~10 km area)', 'ব্লক-স্তরের বৃষ্টিপাত গ্রিড (~১০ কিমি এলাকা)', 'ब्लॉक-स्तरीय वर्षा ग्रिड (~10 किमी क्षेत्र)'],
  ['Updated every 1–2 days (Last 7-day & 30-day totals)', 'প্রতি ১–২ দিনে আপডেট হয় (গত ৭-দিন ও ৩০-দিনের মোট)', 'हर 1–2 दिन में अपडेट (पिछले 7-दिन और 30-दिन का कुल)'],
  ['Satellite rain estimates should be paired with local field drainage checks during localized downpours.', 'স্থানীয় ভারী বৃষ্টির সময় উপগ্রহ বৃষ্টিপাতের অনুমানের সাথে মাঠের জল নিষ্কাশন পরীক্ষা করা উচিত।', 'स्थानीय भारी बारिश के दौरान उपग्रह वर्षा अनुमानों को खेत की जल निकासी जांच के साथ जोड़ा जाना चाहिए।'],
  ['Satellite Soil Moisture', 'উপগ্রহ মাটির আর্দ্রতা', 'उपग्रह मिट्टी की नमी'],
  ['9 km grid', '৯ কিমি গ্রিড', '9 किमी ग्रिड'],
  ['Estimated Moisture in the Soil (Surface & Root Zone)', 'মাটিতে আনুমানিক আর্দ্রতা (উপরিভাগ ও শিকড় অঞ্চল)', 'मिट्टी में अनुमानित नमी (सतह और जड़ क्षेत्र)'],
  ['Helps see if the soil has enough residual moisture after monsoon rice harvest to sow winter pulses or mustard without heavy pumping.', 'বর্ষার ধান কাটার পর অতিরিক্ত পাম্পিং ছাড়াই শীতকালীন ডাল বা সরিষা বপনের জন্য মাটিতে পর্যাপ্ত আর্দ্রতা আছে কিনা তা দেখতে সাহায্য করে।', 'यह देखने में मदद करता है कि मानसून धान की कटाई के बाद बिना भारी पंपिंग के शीतकालीन दालें या सरसों बोने के लिए मिट्टी में पर्याप्त नमी है या नहीं।'],
  ['Regional soil moisture grid (9 km area)', 'আঞ্চলিক মাটির আর্দ্রতা গ্রিড (৯ কিমি এলাকা)', 'क्षेत्रीय मिट्टी की नमी ग्रिड (9 किमी क्षेत्र)'],
  ['Provides 9 km regional moisture context; does not replace checking soil by hand or submitting a soil health card test.', '৯ কিমি আঞ্চলিক আর্দ্রতার প্রেক্ষাপট প্রদান করে; হাতে মাটি পরীক্ষা বা সয়েল হেলথ কার্ড পরীক্ষার বিকল্প নয়।', '9 किमी क्षेत्रीय नमी संदर्भ प्रदान करता है; हाथ से मिट्टी की जांच या मृदा स्वास्थ्य कार्ड परीक्षण का विकल्प नहीं है।'],
  ['Satellite Crop Greenness', 'উপগ্রহ ফসলের সবুজতা', 'उपग्रह फसल हरियाली'],
  ['Shows crop growth stages from sowing through peak green canopy and harvest, and highlights patchy stress areas on the map.', 'বপন থেকে শুরু করে সবুজ আচ্ছাদন ও ফসল কাটা পর্যন্ত বৃদ্ধির ধাপ দেখায় এবং মানচিত্রে চাপযুক্ত এলাকা চিহ্নিত করে।', 'बुवाई से लेकर हरी फसल और कटाई तक फसल के विकास चरणों को दिखाता है, और मानचित्र पर तनावग्रस्त क्षेत्रों को उजागर करता है।'],
  ['Field-neighborhood satellite pixels (30 m to 250 m)', 'মাঠ-সংলগ্ন উপগ্রহ পিক্সেল (৩০ মি থেকে ২৫০ মি)', 'खेत-पड़ोस उपग्रह पिक्सेल (30 मीटर से 250 मीटर)'],
  ['Monsoon clouds can block optical views in July–August; greenness shows plant vigor, not specific pest or nutrient names.', 'জুলাই–আগস্ট মাসে বর্ষার মেঘ দৃশ্য আড়াল করতে পারে; সবুজতা গাছের সজীবতা দেখায়, নির্দিষ্ট পোকা বা পুষ্টির নাম নয়।', 'जुलाई-अगस्त में मानसून के बादल दृश्य को रोक सकते हैं; हरियाली पौधे की ताकत दिखाती है, विशिष्ट कीट या पोषक तत्व के नाम नहीं।'],
  ['Regional Crop Calendar', 'আঞ্চলিক ফসল ক্যালেন্ডার', 'क्षेत्रीय फसल कैलेंडर'],
  ['District & Agro-Climatic Zone Level', 'জেলা ও কৃষি-জলবায়ু অঞ্চল স্তর', 'जिला और कृषि-जलवायु क्षेत्र स्तर'],
  ['Seasonal Crop Calendar & Rotation Rules', 'মৌসুমীয় ফসল ক্যালেন্ডার ও আবর্তন নিয়ম', 'मौसमी फसल कैलेंडर और फसल चक्र नियम'],
  ['Guides 12-month crop rotations that save water, add nitrogen with pulses, and support sustainable farming decisions.', 'জল সাশ্রয়, ডাল শস্যের মাধ্যমে নাইট্রোজেন সংযোজন এবং টেকসই কৃষি সিদ্ধান্তের জন্য ১২ মাসের ফসল আবর্তন নির্দেশিকা দেয়।', '12-महीने के फसल चक्र का मार्गदर्शन करता है जो पानी बचाता है, दालों के साथ नाइट्रोजन जोड़ता है और टिकाऊ खेती का समर्थन करता है।'],
  ['Agro-Climatic Zones (Alluvial, Coastal Saline, Red Lateritic)', 'কৃষি-জলবায়ু অঞ্চল (পলিমাটি, উপকূলীয় লবণাক্ত, লাল ল্যাটেরাইট)', 'कृषि-जलवायु क्षेत्र (जलोढ़, तटीय लवणीय, लाल लैटेराइट)'],
  ['12-Month Seasonal Reference Calendar', '১২ মাসের মৌসুমীয় রেফারেন্স ক্যালেন্ডার', '12-महीने का मौसमी संदर्भ कैलेंडर'],
  ['Agronomic suitability reflects soil and climate fit; always check local market demand and certified seed availability.', 'কৃষি উপযোগিতা মাটি ও জলবায়ুর সামঞ্জস্য দেখায়; সর্বদা স্থানীয় বাজারের চাহিদা ও প্রত্যয়িত বীজের প্রাপ্যতা যাচাই করুন।', 'कृषि उपयुक्तता मिट्टी और जलवायु के अनुकूल होने को दर्शाती है; हमेशा स्थानीय बाजार की मांग और प्रमाणित बीज की उपलब्धता की जांच करें।'],
  ['Helps choose crops that save water, improve soil fertility, and reduce pest risk.', 'জল সাশ্রয়ী, মাটির উর্বরতা বৃদ্ধিকারী এবং পোকার ঝুঁকি কমানোর উপযোগী ফসল বেছে নিতে সাহায্য করে।', 'ऐसी फसलें चुनने में मदद करता है जो पानी बचाती हैं, मिट्टी की उर्वरता बढ़ाती हैं और कीट जोखिम कम करती हैं।'],

  // Placeholders & Form hints
  ['e.g., 12 (leave empty for 0)', 'যেমন, ১২ (০ এর জন্য খালি রাখুন)', 'उदा., 12 (0 के लिए खाली छोड़ें)'],
  ['e.g., 1.5 (leave empty for 0)', 'যেমন, ১.৫ (০ এর জন্য খালি রাখুন)', 'उदा., 1.5 (0 के लिए खाली छोड़ें)'],
  ['e.g., -20 (leave empty for 0)', 'যেমন, -২০ (০ এর জন্য খালি রাখুন)', 'उदा., -20 (0 के लिए खाली छोड़ें)'],
  ['e.g., 6.5 (3.0 - 10.5)', 'যেমন, ৬.৫ (৩.০ - ১০.৫)', 'उदा., 6.5 (3.0 - 10.5)'],
  ['e.g., 0.85 (0.0 - 30.0)', 'যেমন, ০.৮৫ (০.০ - ৩০.০)', 'उदा., 0.85 (0.0 - 30.0)'],
  ['e.g., 220 (optional)', 'যেমন, ২২০ (ঐচ্ছিক)', 'उदा., 220 (वैकल्पिक)'],
  ['Describe what you see in the field...', 'মাঠে আপনি কী দেখছেন তা বর্ণনা করুন...', 'खेत में आप जो देख रहे हैं उसका वर्णन करें...'],
  ['e.g., Dakshin Math Plot #4', 'যেমন, দক্ষিণ মাঠ প্লট #৪', 'उदा., दक्षिण मठ प्लॉट #4'],
  ['e.g., Animesh Mondal', 'যেমন, অনিমেশ মণ্ডল', 'उदा., अनिमेष मंडल'],
  ['e.g., Memari / Gosaba', 'যেমন, মেমারি / গোসাবা', 'उदा., मेमारी / गोसाबा'],
  ['e.g., Bagila', 'যেমন, বাগিলা', 'उदा., बागिला'],

  // About Page sections & full paragraphs
  ['Smallholder farmers in Eastern India lack access to simple, affordable tools for weather, soil moisture, and crop health monitoring. Existing agricultural platforms are often too complex, expensive, or technically dense for rural users with limited digital literacy. Farmers need plain-language guidance on what to grow, when to irrigate, and how to recover after climate hazards such as waterlogging, salinity, or drought.', 'পূর্ব ভারতের ক্ষুদ্র চাষীদের আবহাওয়া, মাটির আর্দ্রতা ও ফসলের স্বাস্থ্য পর্যবেক্ষণের জন্য সহজ ও সাশ্রয়ী সরঞ্জামের অভাব রয়েছে। বিদ্যমান প্ল্যাটফর্মগুলি প্রায়শই গ্রামীণ ব্যবহারকারীদের জন্য অত্যন্ত জটিল। কৃষকদের কী চাষ করবেন, কখন সেচ দেবেন এবং জলমগ্নতা, লবণাক্ততা বা খরার পরে কীভাবে খামার পুনরুদ্ধার করবেন সে বিষয়ে সহজ ভাষায় নির্দেশিকা প্রয়োজন।', 'पूर्वी भारत के छोटे किसानों के पास मौसम, मिट्टी की नमी और फसल स्वास्थ्य की निगरानी के लिए सरल और किफायती उपकरणों की कमी है। किसानों को क्या उगाना है, कब सिंचाई करनी है और जलभराव, लवणता या सूखे जैसी जलवायु आपदाओं के बाद कैसे उबरना है, इस पर सरल भाषा में मार्गदर्शन की आवश्यकता है।'],
  ['KRISHI-MITRA is a lightweight, farmer-friendly web application that provides:', 'KRISHI-MITRA হলো একটি হালকা ও কৃষক-বান্ধব ওয়েব অ্যাপ্লিকেশন যা প্রদান করে:', 'KRISHI-MITRA एक हल्का, किसान-अनुकूल वेब एप्लिकेशन है जो प्रदान करता है:'],
  ['Simple weather, rainfall, and soil moisture summaries in plain language.', 'সহজ ভাষায় আবহাওয়া, বৃষ্টিপাত ও মাটির আর্দ্রতার সারাংশ।', 'सरल भाषा में मौसम, बारिश और मिट्टी की नमी का सारांश।'],
  ['12-month crop rotation planning suited to local agro-climatic zones.', 'স্থানীয় কৃষি-জলবায়ু অঞ্চলের উপযোগী ১২ মাসের ফসল আবর্তন পরিকল্পনা।', 'स्थानीय कृषि-जलवायु क्षेत्रों के अनुकूल 12-महीने की फसल चक्र योजना।'],
  ['Soil pH, salinity, and multi-hazard risk screening with practical advisories.', 'বাস্তবসম্মত পরামর্শসহ মাটির pH, লবণাক্ততা ও বহু-ঝুঁকি মূল্যায়ন।', 'व्यावहारिक सलाह के साथ मिट्टी pH, लवणता और बहु-जोखिम जांच।'],
  ['Farm recovery tracking with photo evidence and checklists.', 'ছবির প্রমাণ ও চেকলিস্টসহ খামার পুনরুদ্ধার ট্র্যাকিং।', 'फोटो साक्ष्य और चेकलिस्ट के साथ खेत रिकवरी ट्रैकिंग।'],
  ['Printable farm advisory reports and CSV export.', 'প্রিন্টযোগ্য খামার পরামর্শ প্রতিবেদন এবং CSV এক্সপোর্ট।', 'प्रिंट करने योग्य खेत सलाहकार रिपोर्ट और CSV निर्यात।'],
  ['Bilingual interface (English and Bengali) and light/dark theme support.', 'ত্রিভাষিক ইন্টারফেস (ইংরেজি, বাংলা ও হিন্দি) এবং হালকা/গাঢ় থিম সমর্থন।', 'त्रिभाषी इंटरफ़ेस (अंग्रेजी, बंगाली और हिंदी) और लाइट/डार्क थीम समर्थन।'],
  ['Farmer-first design:', 'কৃষক-প্রথম ডিজাইন:', 'किसान-प्रथम डिज़াইন:'],
  ['Minimal interface with no nested menus, jargon, or unnecessary animations — usable by farmers with limited technical knowledge.', 'কোনো জটিল মেনু বা কারিগরি পরিভাষা ছাড়াই সহজ ইন্টারফেস — সীমিত কারিগরি জ্ঞানের কৃষকদের জন্য সহজে ব্যবহারযোগ্য।', 'बिना किसी जटिल मेनू या तकनीकी शब्दावली के सरल इंटरफ़ेस — सीमित तकनीकी ज्ञान वाले किसानों द्वारा आसानी से उपयोग किया जा सकता है।'],
  ['Honest data:', 'স্বচ্ছ তথ্য:', 'ईमानदार डेटा:'],
  ['Clearly distinguishes sample/demo data from live data. No fabricated sensor readings or unimplemented AI claims.', 'নমুনা তথ্য এবং লাইভ তথ্যের মধ্যে স্পষ্ট পার্থক্য দেখায়। কোনো কাল্পনিক সেন্সর রিডিং দেখানো হয় না।', 'नमूना/डेमो डेटा को लाइव डेटा से स्पष्ट रूप से अलग करता है। कोई बनावटी सेंसर रीडिंग नहीं।'],
  ['Lightweight:', 'হালকা ও দ্রুত:', 'हल्का और तेज़:'],
  ['Optimized for slow rural networks and low-end mobile devices with fast loading and minimal dependencies.', 'ধীর গতির গ্রামীণ ইন্টারনেট ও সাধারণ মোবাইল ফোনের জন্য দ্রুত লোডিংসহ অপ্টিমাইজ করা।', 'धीमे ग्रामीण नेटवर्क और सामान्य मोबाइल उपकरणों के लिए तेज़ लोडिंग के साथ अनुकूलित।'],
  ['Allied-sector ready:', 'অনুষঙ্গী খাতের জন্য প্রস্তুত:', 'संबद्ध क्षेत्र के लिए तैयार:'],
  ['Positioned for horticulture, livestock, dairy, fisheries, and poultry as future scope.', 'ভবিষ্যৎ পরিধি হিসেবে উদ্যানপালন, পশুপালন, ডেইরি, মৎস্য ও পোল্ট্রির জন্য প্রস্তুত।', 'भविष्य के दायरे के रूप में बागवानी, पशुपालन, डेयरी, मत्स्य पालन और पोल्ट्री के लिए तैयार।'],
  ['The solution directly supports:', 'এই সমাধানটি সরাসরি সহায়তা করে:', 'यह समाधान सीधे समर्थन करता है:'],
  ['Smart agriculture and precision farming', 'স্মার্ট কৃষি ও সুনির্দিষ্ট চাষাবাদ', 'स्मार्ट कृषि और सटीक खेती'],
  ['Soil moisture and soil condition monitoring', 'মাটির আর্দ্রতা ও মাটির অবস্থা পর্যবেক্ষণ', 'मिट्टी की नमी और मिट्टी की स्थिति की निगरानी'],
  ['Smart irrigation and water management', 'স্মার্ট সেচ ও জল ব্যবস্থাপনা', 'स्मार्ट सिंचाई और जल प्रबंधन'],
  ['Weather and rainfall monitoring', 'আবহাওয়া ও বৃষ্টিপাত পর্যবেক্ষণ', 'मौसम और वर्षा की निगरानी'],
  ['Crop condition monitoring', 'ফসলের অবস্থা পর্যবেক্ষণ', 'फसल की स्थिति की निगरानी'],
  ['Horticulture and plantation monitoring', 'উদ্যানপালন ও বাগান পর্যবেক্ষণ', 'बागवानी और वृक्षारोपण निगरानी'],
  ['Livestock and dairy management (future scope)', 'পশুপালন ও ডেইরি ব্যবস্থাপনা (ভবিষ্যৎ পরিধি)', 'पशुपालन और डेयरी प्रबंधन (भविष्य का दायरा)'],
  ['Fisheries and aquaculture (future scope)', 'মৎস্য ও জলজ চাষ (ভবিষ্যৎ পরিধি)', 'मत्स्य पालन और जलीय कृषि (भविष्य का दायरा)'],
  ['Poultry farming (future scope)', 'পোল্ট্রি চাষ (ভবিষ্যৎ পরিধি)', 'पोल्ट्री फार्मिंग (भविष्य का दायरा)'],
  ['Agricultural environmental monitoring', 'কৃষি পরিবেশগত পর্যবেক্ষণ', 'कृषि पर्यावरण निगरानी'],
  ['Farmer alerts and notifications', 'কৃষক সতর্কবার্তা ও বিজ্ঞপ্তি', 'किसान अलर्ट और सूचनाएं'],
  ['Resource optimization and sustainability', 'সম্পদ অপ্টিমাইজেশন ও স্থায়িত্ব', 'संसाधन अनुकूलन और स्थिरता'],
  ['KRISHI-MITRA uses a simple full-stack architecture:', 'KRISHI-MITRA একটি সহজ ফুল-স্ট্যাক আর্কিটেকচার ব্যবহার করে:', 'KRISHI-MITRA एक सरल फुल-स्टैक आर्किटेक्चर का उपयोग करता है:'],
  ['Frontend:', 'ফ্রন্টএন্ড:', 'फ्रंटएंड:'],
  ['React 18 + Vite, system fonts, Leaflet maps, Recharts charts.', 'React 18 + Vite, সিস্টেম ফন্ট, Leaflet মানচিত্র, Recharts চার্ট।', 'React 18 + Vite, सिस्टम फ़ॉन्ट, Leaflet मानचित्र, Recharts चार्ट।'],
  ['Backend:', 'ব্যাকএন্ড:', 'बैकएंड:'],
  ['Express.js server with optional MongoDB and in-memory fallback.', 'ঐচ্ছিক MongoDB ও ইন-মেমরি ফলব্যাকসহ Express.js সার্ভার।', 'वैकल्पिक MongoDB और इन-मेमोरी फ़ॉलबैक के साथ Express.js सर्वर।'],
  ['Data:', 'তথ্য:', 'डेटा:'],
  ['Open weather and satellite datasets with regional agricultural baselines.', 'আঞ্চলিক কৃষি ভিত্তিসহ উন্মুক্ত আবহাওয়া ও উপগ্রহ তথ্য।', 'क्षेत्रीय कृषि आधार रेखाओं के साथ खुले मौसम और उपग्रह डेटासेट।'],
  ['Reports:', 'প্রতিবেদন:', 'रिपोर्ट:'],
  ['PDF and CSV generation for printable farm advisories.', 'প্রিন্টযোগ্য খামার পরামর্শের জন্য PDF ও CSV তৈরি।', 'प्रिंट करने योग्य खेत सलाह के लिए PDF और CSV निर्माण।'],
  ['Deployment:', 'ডিপ্লয়মেন্ট:', 'डिप्लॉयमेंट:'],
  ['Vercel-ready serverless functions or standalone Node server.', 'Vercel সার্ভারলেস ফাংশন বা স্বতন্ত্র Node সার্ভার।', 'Vercel सर्वरलेस फ़ंक्शन या स्टैंडअलोन Node सर्वर।'],
  ["The current version runs on a farmer's existing smartphone or computer. No dedicated field sensor hardware is required; sensor integration is part of future scope.", 'বর্তমান সংস্করণটি কৃষকের বিদ্যমান স্মার্টফোন বা কম্পিউটারে চলে। কোনো আলাদা মাঠ সেন্সর হার্ডওয়্যারের প্রয়োজন নেই।', 'वर्तमान संस्करण किसान के मौजूदा स्मार्टफोन या कंप्यूटर पर चलता है। किसी विशेष फील्ड सेंसर हार्डवेयर की आवश्यकता नहीं है।'],
  ['Clear, plain-language weather and soil guidance without technical jargon.', 'কারিগরি জটিলতা ছাড়াই সহজ ভাষায় আবহাওয়া ও মাটির নির্দেশিকা।', 'तकनीकी जटिलता के बिना सरल भाषा में मौसम और मिट्टी का मार्गदर्शन।'],
  ['Better decisions on crop selection, sowing windows, and irrigation.', 'ফসল নির্বাচন, বপনের সময় এবং সেচের বিষয়ে উন্নত সিদ্ধান্ত।', 'फसल चयन, बुवाई के समय और सिंचाई पर बेहतर निर्णय।'],
  ['Early awareness of waterlogging, salinity, and heat stress risks.', 'জলমগ্নতা, লবণাক্ততা এবং তাপ চাপের ঝুঁকি সম্পর্কে আগাম সচেতনতা।', 'जलभराव, लवणता और गर्मी के तनाव के जोखिमों के बारे में प्रारंभिक जागरूकता।'],
  ['Soil recovery tracking after climate hazards.', 'জলবায়ু দুর্যোগের পর মাটি পুনরুদ্ধার ট্র্যাকিং।', 'जलवायु आपदाओं के बाद मिट्टी रिकवरी ट्रैकिंग।'],
  ['Printable reports for sharing with extension officers and Krishi Vigyan Kendras.', 'কৃষি সম্প্রসারণ অফিসার ও কৃষি বিজ্ঞান কেন্দ্রে দেখানোর জন্য প্রিন্টযোগ্য প্রতিবেদন।', 'कृषि अधिकारियों और कृषि विज्ञान केंद्रों के साथ साझा करने के लिए प्रिंट करने योग्य रिपोर्ट।'],
  ['Works on basic smartphones with slow internet connections.', 'ধীর ইন্টারনেট সংযোগসহ সাধারণ স্মার্টফোনে কাজ করে।', 'धीमे इंटरनेट कनेक्शन वाले सामान्य स्मार्टफोन पर काम करता है।'],
  ['KRISHI-MITRA promotes water conservation through crop rotation planning, reduces unnecessary irrigation, supports nitrogen-fixing legume rotations, and helps farmers avoid crop losses from weather hazards — contributing to long-term soil health and sustainable farming.', 'KRISHI-MITRA ফসল আবর্তন পরিকল্পনার মাধ্যমে জল সংরক্ষণ প্রচার করে, অপ্রয়োজনীয় সেচ কমায়, নাইট্রোজেন-সংযোজনকারী ডাল চাষকে উৎসাহিত করে এবং আবহাওয়ার ঝুঁকি থেকে ফসলের ক্ষতি এড়াতে সাহায্য করে।', 'KRISHI-MITRA फसल चक्र योजना के माध्यम से जल संरक्षण को बढ़ावा देता है, अनावश्यक सिंचाई को कम करता है, नाइट्रोजन जोड़ने वाली दलहनी फसलों का समर्थन करता है और किसानों को मौसम के खतरों से होने वाले नुकसान से बचाता है।'],
  ['Daily farming decisions: what to sow, when to irrigate, when to harvest.', 'দৈনন্দিন কৃষি সিদ্ধান্ত: কী বপন করবেন, কখন সেচ দেবেন, কখন ফসল কাটবেন।', 'दैनिक खेती के निर्णय: क्या बोना है, कब सिंचाई करनी है, कब कटाई करनी है।'],
  ['Post-flood or post-cyclone recovery tracking for affected plots.', 'বন্যা বা ঘূর্ণিঝড়-পরবর্তী ক্ষতিগ্রস্ত জমির পুনরুদ্ধার ট্র্যাকিং।', 'बाढ़ या चक्रवात के बाद प्रभावित प्लॉटों के लिए रिकवरी ट्रैकिंग।'],
  ['Soil salinity management in coastal delta regions.', 'উপকূলীয় বদ্বীপ অঞ্চলে মাটির লবণাক্ততা ব্যবস্থাপনা।', 'तटीय डेल्टा क्षेत्रों में मिट्टी की लवणता का प्रबंधन।'],
  ['Crop diversification planning for smallholder farmers.', 'ক্ষুদ্র চাষীদের জন্য ফসল বহুমুখীকরণ পরিকল্পনা।', 'छोटे किसानों के लिए फसल विविधीकरण योजना।'],
  ['Field evidence logging for farmer producer organizations (FPOs) and extension workers.', 'কৃষক উৎপাদক সংগঠন (FPO) ও কৃষি কর্মীদের জন্য মাঠের তথ্য লগিং।', 'किसान उत्पादक संगठनों (FPO) और कृषि कार्यकर्ताओं के लिए खेत साक्ष्य लॉगिंग।'],
  ['The application is architected to scale from a West Bengal pilot to other Indian states and regions. Regional districts, crops, and units (Bigha, Acre, Hectare) are configurable. Future phases can add multilingual support, voice alerts, and allied-sector modules without rewriting the core platform.', 'অ্যাপ্লিকেশনটি পশ্চিমবঙ্গ থেকে ভারতের অন্যান্য রাজ্য ও অঞ্চলে সম্প্রসারণের উপযোগী করে তৈরি করা হয়েছে। জেলা, ফসল এবং জমির একক (বিঘা, একর, হেক্টর) সহজেই কনফিগার করা যায়।', 'यह एप्लिकेशन पश्चिम बंगाल से अन्य भारतीय राज्यों और क्षेत्रों में विस्तार करने के लिए डिज़ाइन किया गया है। क्षेत्रीय जिले, फसलें और इकाइयां (बीघा, एकड़, हेक्टेयर) कॉन्फ़िगर करने योग्य हैं।'],
  ['The following are planned future enhancements and are not yet implemented:', 'নিম্নলিখিত বৈশিষ্ট্যগুলি ভবিষ্যৎ পরিকল্পনার অংশ:', 'निम्नलिखित भविष्य के नियोजित संवर्धन हैं:'],
  ['Livestock and dairy management module', 'পশুপালন ও ডেইরি ব্যবস্থাপনা মডিউল', 'पशुपालन और डेयरी प्रबंधन मॉड्यूल'],
  ['Fisheries and aquaculture monitoring', 'মৎস্য ও জলজ চাষ পর্যবেক্ষণ', 'मत्स्य पालन और जलीय कृषि निगरानी'],
  ['Poultry farming tools', 'পোল্ট্রি চাষের সরঞ্জাম', 'पोल्ट्री फार्मिंग उपकरण'],
  ['Expanded regional coverage beyond West Bengal', 'পশ্চিমবঙ্গের বাইরে আঞ্চলিক সম্প্রসারণ', 'पश्चिम बंगाल से बाहर क्षेत्रीय विस्तार'],
  ['Additional Indian languages and voice-first access', 'অতিরিক্ত ভারতীয় ভাষা ও ভয়েস-ফার্স্ট সুবিধা', 'अतिरिक्त भारतीय भाषाएं और वॉयस-फर्स्ट सुविधा'],
  ['Integration with government soil health and weather portals', 'সরকারি সয়েল হেলথ ও আবহাওয়া পোর্টালের সাথে সংযোগ', 'सरकारी मृदा स्वास्थ्य और मौसम पोर्टलों के साथ एकीकरण'],
  ['Farm registration & plot management', 'খামার নিবন্ধন ও প্লট ব্যবস্থাপনা', 'खेत पंजीकरण और प्लॉट प्रबंधन'],
  ['Weather, rainfall & soil moisture monitoring', 'আবহাওয়া, বৃষ্টিপাত ও মাটির আর্দ্রতা পর্যবেক্ষণ', 'मौसम, बारिश और मिट्टी की नमी की निगरानी'],
  ['Crop health mapping', 'ফসলের স্বাস্থ্য মানচিত্রায়ন', 'फसल स्वास्थ्य मानचित्रण'],
  ['12-month crop planner', '১২ মাসের ফসল পরিকল্পক', '12-महीने का फसल प्लानर'],
  ['Soil pH, salinity & risk screening', 'মাটির pH, লবণাক্ততা ও ঝুঁকি যাচাই', 'मिट्टी pH, लवणता और जोखिम जांच'],
  ['Farm recovery tracker', 'খামার পুনরুদ্ধার ট্র্যাকার', 'खेत रिकवरी ट्रैकर'],
  ['PDF/CSV farm reports', 'PDF/CSV খামার প্রতিবেদন', 'PDF/CSV खेत रिपोर्ट'],
  ['Bilingual EN/BN interface', 'ত্রিভাষিক EN/BN/HI ইন্টারফেস', 'त्रिभाषी EN/BN/HI इंटरफ़ेस'],
  ['Light/dark theme', 'হালকা/গাঢ় থিম', 'लाइट/डार्क थीम'],
  ['Livestock & dairy management', 'পশুপালন ও ডেইরি ব্যবস্থাপনা', 'पशुपालन और डेयरी प्रबंधन'],
  ['Fisheries & aquaculture', 'মৎস্য ও জলজ চাষ', 'मत्स्य पालन और जलीय कृषि'],
  ['Voice-first farmer alerts', 'ভয়েস-ফার্স্ট কৃষক সতর্কবার্তা', 'वॉयस-फर्स्ट किसान अलर्ट'],
  ['Multi-state regional expansion', 'বহু-রাজ্য আঞ্চলিক সম্প্রসারণ', 'बहु-राज्य क्षेत्रीय विस्तार'],
  ['Problem Statement', 'সমস্যার বিবরণ', 'समस्या विवरण'],
  ['Proposed Solution', 'প্রস্তাবিত সমাধান', 'प्रस्तावित समाधान'],
  ['Innovation & Uniqueness', 'উদ্ভাবন ও স্বতন্ত্রতা', 'नवाचार और विशिष्टता'],
  ['Agriculture & Allied Sector Relevance', 'কৃষি ও অনুষঙ্গী খাতের প্রাসঙ্গিকতা', 'कृषि और संबद्ध क्षेत्र की प्रासंगिकता'],
  ['Technical Architecture', 'কারিগরি স্থাপত্য', 'तकनीकी वास्तुकला'],
  ['Hardware & Software Components', 'হার্ডওয়্যার ও সফটওয়্যার উপাদান', 'हार्डवेयर और सॉफ्टवेयर घटक'],
  ['Benefits to Farmers & Rural Communities', 'কৃষক ও গ্রামীণ সম্প্রদায়ের সুবিধা', 'किसानों और ग्रामीण समुदायों को लाभ'],
  ['Sustainability & Resource Optimization', 'স্থায়িত্ব ও সম্পদ অপ্টিমাইজেশন', 'स्थिरता और संसाधन अनुकूलन'],
  ['Real-World Applications', 'বাস্তব প্রয়োগ', 'वास्तविक दुनिया के अनुप्रयोग'],
  ['Scalability', 'সম্প্রসারণযোগ্যতা', 'मापनीयता (स्केलेबिलिटी)'],
  ['Future Scope', 'ভবিষ্যৎ পরিধি', 'भविष्य का दायरा'],
  ['Implemented vs Planned Features', 'বাস্তবায়িত বনাম পরিকল্পিত বৈশিষ্ট্য', 'लागू बनाम नियोजित विशेषताएं'],
  ['✓ Implemented', '✓ বাস্তবায়িত', '✓ लागू किया गया'],
  ['○ Planned (Future Scope)', '○ পরিকল্পিত (ভবিষ্যৎ পরিধি)', '○ नियोजित (भविष्य का दायरा)'],
  ['Agriculture & Allied Sector', 'কৃষি ও অনুষঙ্গী খাত', 'कृषि एवं संबद्ध क्षेत्र'],
  ['How Green & Healthy the Crop Looks', 'ফসল কতটা সবুজ ও সুস্থ', 'फसल कितनी हरी और स्वस्थ दिखती है'],
  ['LIGHT', 'হালকা', 'लाइट'],
  ['DARK', 'গাঢ়', 'डार्क'],
  ['LIVE UNIT CONVERSION', 'লাইভ একক রূপান্তর', 'लाइव इकाई रूपांतरण'],
  ['West Bengal Standard (1 Bigha ≈ 0.3306 Acre / 1,338 m²)', 'পশ্চিমবঙ্গ মান (১ বিঘা ≈ ০.৩৩০৬ একর / ১,৩৩৮ বর্গমি)', 'पश्चिम बंगाल मानक (1 बीघा ≈ 0.3306 एकड़ / 1,338 वर्ग मी)'],
  ['National Standard (1 Acre ≈ 3.025 Bigha)', 'জাতীয় মান (১ একর ≈ ৩.০২৫ বিঘা)', 'राष्ट्रीय मानक (1 एकड़ ≈ 3.025 बीघा)'],
  ['Scientific Metric Standard (1 Hectare ≈ 7.475 Bigha)', 'বৈজ্ঞানিক মেট্রিক মান (১ হেক্টর ≈ ৭.৪৭৫ বিঘা)', 'वैज्ञानिक मीट्रिक मानक (1 हेक्टेयर ≈ 7.475 बीघा)'],
  ['Uttar Dinajpur', 'উত্তর দিনাজপুর', 'उत्तर दिनाजपुर'],
  ['Dakshin Dinajpur', 'দক্ষিণ দিনাজপুর', 'दक्षिण दिनाजपुर'],
  ['Jalpaiguri', 'জলপাইগুড়ি', 'जलपाईगुड़ी'],
  ['Alipurduar', 'আলিপুরদুয়ার', 'अलीपुरद्वार'],
  ['Cooch Behar', 'কোচবিহার', 'कूचबिहार'],
  ['Darjeeling', 'দার্জিলিং', 'दार्जिलिंग'],
  ['Kalimpong', 'কালিম্পং', 'कालिम्पोंग'],
  ['Jhargram', 'ঝাড়গ্রাম', 'झाड़ग्राम'],
  ['Bagila', 'বাগিলা', 'बागिला'],
  ['Memari-I', 'মেমারি-১', 'मेमारी-I'],
  ['Beraberi', 'বেরাবেরি', 'बेराबेरी'],
  ['Satjelia', 'সাতজেলিয়া', 'सातजेलिया'],
  ['OPTION 0', 'বিকল্প ০', 'विकल्प 0'],
  ['Plot:', 'জমি:', 'प्लॉट:'],
  ['Min:', 'সর্বনিম্ন:', 'न्यूनतम:'],
  ['Max:', 'সর্বোচ্চ:', 'अधिकतम:'],
  ['Acres', 'একর', 'एकड़'],

  ['Bigha', 'বিঘা', 'बीघा'],
  ['Acre', 'একর', 'एकड़'],
  ['Hectare', 'হেক্টর', 'हेक्टेयर'],
  ['days', 'দিন', 'दिन'],
  ['Built by Team INOVATRIX', 'Team INOVATRIX দ্বারা নির্মিত', 'Team INOVATRIX द्वारा निर्मित'],
  ['Jan', 'জানু', 'जन'],
  ['Feb', 'ফেব্রু', 'फ़र'],
  ['Mar', 'মার্চ', 'मार्च'],
  ['Apr', 'এপ্রিল', 'अप्रैल'],
  ['May', 'মে', 'मई'],
  ['Jun', 'জুন', 'जून'],
  ['Jul', 'জুলাই', 'जुलाई'],
  ['Aug', 'আগস্ট', 'अगस्त'],
  ['Sep', 'সেপ্টে', 'सितं'],
  ['Oct', 'অক্টো', 'अक्टू'],
  ['Nov', 'নভে', 'नवं'],
  ['Dec', 'ডিসে', 'दिसं']
];

// Build a reverse lookup from Bengali or Hindi back to English key for seamless BN <-> HI switching
const REVERSE_TO_EN = {};
Object.entries(EXACT_TRANSLATIONS).forEach(([enKey, val]) => {
  if (val.bn) REVERSE_TO_EN[val.bn] = enKey;
  if (val.hi) REVERSE_TO_EN[val.hi] = enKey;
});
PHRASE_REPLACEMENTS.forEach(([enP, bnP, hiP]) => {
  if (bnP) REVERSE_TO_EN[bnP] = enP;
  if (hiP) REVERSE_TO_EN[hiP] = enP;
});

export function translateText(rawText, lang, explicitBn, explicitHi) {
  if (!rawText || typeof rawText !== 'string') return rawText;
  if (lang === 'en') return rawText;

  if (lang === 'bn' && explicitBn) return explicitBn;
  if (lang === 'hi' && explicitHi) return explicitHi;

  const trimmed = rawText.trim();
  if (!trimmed) return rawText;

  // Normalize through reverse lookup if the input was already in BN or HI
  const baseEn = REVERSE_TO_EN[trimmed] || trimmed;

  // 1. Exact lookup
  const exact = EXACT_TRANSLATIONS[baseEn] || EXACT_TRANSLATIONS[rawText];
  if (exact && exact[lang]) {
    return rawText.replace(trimmed, exact[lang]);
  }

  // 2. Phrase replacements
  const targetIdx = lang === 'bn' ? 1 : 2;
  let result = baseEn !== trimmed ? rawText.replace(trimmed, baseEn) : rawText;
  for (let i = 0; i < PHRASE_REPLACEMENTS.length; i++) {
    const [enPhrase, bnPhrase, hiPhrase] = PHRASE_REPLACEMENTS[i];
    if (result.includes(enPhrase)) {
      const replacement = targetIdx === 1 ? bnPhrase : hiPhrase;
      result = result.split(enPhrase).join(replacement);
    }
  }

  return result;
}

export function useDomLocalizer(language) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language || 'en';

    const root = document.getElementById('root');
    if (!root) return;

    let isApplying = false;

    const localizeDom = () => {
      if (isApplying) return;
      isApplying = true;
      try {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          const parentEl = node.parentElement;
          const parentTag = parentEl?.tagName;
          if (parentTag === 'SCRIPT' || parentTag === 'STYLE') continue;
          if (parentEl?.closest('[aria-label="Switch language"], [data-no-localize]')) continue;

          const currentVal = node.nodeValue;
          if (!currentVal || !currentVal.trim()) continue;

          // Check if React updated the text node since our last DOM localization pass
          const reactUpdatedNode =
            node.__lastLocalized !== undefined && currentVal !== node.__lastLocalized;

          if (reactUpdatedNode) {
            if (language === 'en') {
              node.__origEn = currentVal;
              node.__lastLocalized = currentVal;
              continue;
            }
            const rev = REVERSE_TO_EN[currentVal.trim()];
            if (rev) {
              node.__origEn = currentVal.replace(currentVal.trim(), rev);
            } else if (!/[\u0900-\u09FF]/.test(currentVal)) {
              node.__origEn = currentVal;
            }
          } else if (node.__origEn === undefined) {
            const rev = REVERSE_TO_EN[currentVal.trim()];
            node.__origEn = rev
              ? currentVal.replace(currentVal.trim(), rev)
              : currentVal;
          }

          if (language === 'en') {
            if (node.__origEn && node.nodeValue !== node.__origEn && !/^[EN|বাংলা|हिंदी]+$/.test(currentVal.trim())) {
              node.nodeValue = node.__origEn;
              node.__lastLocalized = node.__origEn;
            }
          } else {
            // If React already rendered pure target-language text with no Latin letters, keep it
            if (!/[A-Za-z]{2,}/.test(currentVal)) {
              const targetHasBn = /[\u0980-\u09FF]/.test(currentVal);
              const targetHasHi = /[\u0900-\u097F]/.test(currentVal);
              if ((language === 'bn' && targetHasBn) || (language === 'hi' && targetHasHi)) {
                node.__lastLocalized = currentVal;
                continue;
              }
            }
            const source = (!/[\u0900-\u09FF]/.test(currentVal) ? currentVal : node.__origEn) || currentVal;
            const translated = translateText(source, language);
            if (translated && translated !== currentVal) {
              node.nodeValue = translated;
              node.__lastLocalized = translated;
            } else {
              node.__lastLocalized = currentVal;
            }
          }
        }

        // Localize input/textarea placeholders
        const inputs = root.querySelectorAll('input[placeholder], textarea[placeholder]');
        inputs.forEach((el) => {
          const curP = el.getAttribute('placeholder');
          if (!curP) return;
          if (el.__lastLocalizedP !== undefined && curP !== el.__lastLocalizedP) {
            if (!/[\u0900-\u09FF]/.test(curP) || REVERSE_TO_EN[curP.trim()]) {
              el.__origEnP = REVERSE_TO_EN[curP.trim()] || curP;
            }
          } else if (el.__origEnP === undefined) {
            el.__origEnP = REVERSE_TO_EN[curP.trim()] || curP;
          }

          if (language === 'en') {
            if (el.__origEnP && curP !== el.__origEnP) {
              el.setAttribute('placeholder', el.__origEnP);
              el.__lastLocalizedP = el.__origEnP;
            }
          } else {
            const translatedP = translateText(el.__origEnP || curP, language);
            if (translatedP && translatedP !== curP) {
              el.setAttribute('placeholder', translatedP);
              el.__lastLocalizedP = translatedP;
            }
          }
        });
      } finally {
        isApplying = false;
      }
    };

    localizeDom();

    const observer = new MutationObserver(() => {
      localizeDom();
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => observer.disconnect();
  }, [language]);
}
