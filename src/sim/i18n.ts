import type { CareerField, DistrictId, Language, OutfitId } from './types';

const MYANMAR_DIGITS = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];

export function toMyanmarDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => MYANMAR_DIGITS[Number(d)] ?? d);
}

export function formatNumber(value: number, lang: Language): string {
  const formatted = Math.round(value).toLocaleString('en-US');
  return lang === 'my' ? toMyanmarDigits(formatted) : formatted;
}

/**
 * Formats Myanmar Kyat (MMK) authentically:
 * - English compact: "18.5M MMK", "850K MMK", "-12.4M MMK"
 * - Burmese compact: uses Lakhs (သိန်း = 100,000 MMK) which is universal in Myanmar, e.g. "၁၈၅ သိန်း ကျပ်" or "၁,၂၅၀ သိန်း ကျပ်"
 */
export function formatMMK(amount: number, lang: Language, compact = true): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount));

  if (lang === 'my') {
    if (compact) {
      if (abs >= 100_000) {
        const lakhs = abs / 100_000;
        const text =
          lakhs >= 100
            ? Math.round(lakhs).toLocaleString('en-US')
            : Number(lakhs.toFixed(1)).toString();
        return `${sign}${toMyanmarDigits(text)} သိန်း ကျပ်`;
      }
      if (abs === 0) return '၀ ကျပ်';
      return `${sign}${toMyanmarDigits(abs.toLocaleString('en-US'))} ကျပ်`;
    }
    return `${sign}${toMyanmarDigits(abs.toLocaleString('en-US'))} ကျပ်`;
  }

  if (compact) {
    if (abs >= 1_000_000_000) {
      return `${sign}${(abs / 1_000_000_000).toFixed(2)}B MMK`;
    }
    if (abs >= 1_000_000) {
      const m = abs / 1_000_000;
      return `${sign}${m >= 100 ? Math.round(m) : m.toFixed(1)}M MMK`;
    }
    if (abs >= 1_000) {
      return `${sign}${Math.round(abs / 1_000)}K MMK`;
    }
    return `${sign}${abs} MMK`;
  }

  return `${sign}${abs.toLocaleString('en-US')} MMK`;
}

/**
 * Formats an annual MMK figure as a monthly amount (standard way Myanmar salaries & expenses are understood).
 * e.g. 18,000,000/yr -> "1.5M/mo" (en) or "၁၅ သိန်း/လ" (my).
 */
export function formatMonthlyMMK(annualAmount: number, lang: Language): string {
  const monthly = Math.round(annualAmount / 12);
  if (monthly === 0) {
    return lang === 'my' ? '၀ ကျပ်/လ' : '0/mo';
  }
  const sign = monthly < 0 ? '-' : '';
  const abs = Math.abs(monthly);

  if (lang === 'my') {
    if (abs >= 100_000) {
      const lakhs = abs / 100_000;
      const text =
        lakhs >= 100
          ? Math.round(lakhs).toLocaleString('en-US')
          : Number(lakhs.toFixed(1)).toString();
      return `${sign}${toMyanmarDigits(text)} သိန်း/လ`;
    }
    return `${sign}${toMyanmarDigits(abs.toLocaleString('en-US'))} ကျပ်/လ`;
  }

  if (abs >= 1_000_000) {
    const m = abs / 1_000_000;
    return `${sign}${m >= 100 ? Math.round(m) : Number(m.toFixed(1))}M/mo`;
  }
  if (abs >= 1_000) {
    return `${sign}${Math.round(abs / 1_000)}K/mo`;
  }
  return `${sign}${abs}/mo`;
}

export const DISTRICT_LABELS: Record<DistrictId, { en: string; my: string }> = {
  high_school_quad: { en: 'High School Quad', my: 'အထက်တန်းကျောင်းဝင်း' },
  university_campus: { en: 'University Campus', my: 'တက္ကသိုလ်ဝင်း' },
  medical_plaza: { en: 'Medical Plaza', my: 'ဆေးဘက်ဆိုင်ရာရပ်ဝန်း' },
  tech_campus: { en: 'Tech Campus', my: 'နည်းပညာစခန်း' },
  finance_law: { en: 'Finance & Law District', my: 'ဘဏ္ဍာရေးနှင့် ဥပဒေရပ်ကွက်' },
  creative_studios: { en: 'Creative Studios', my: 'ဖန်တီးမှုစတူဒီယိုရပ်ဝန်း' },
  trades_yard: { en: 'Skilled Trades Yard', my: 'လက်မှုနှင့် စက်မှုအလုပ်ရုံဝင်း' },
  science_observatory: { en: 'Science Observatory Park', my: 'သိပ္ပံနှင့် နက္ခတ်တာရာဥယျာဉ်' },
  startup_civic: { en: 'Startup & Civic Commons', my: 'စွန့်ဦးတီထွင်နှင့် ပြည်သူ့ရင်ပြင်' },
};

export const OUTFIT_LABELS: Record<OutfitId, { en: string; my: string }> = {
  student: { en: 'Student Hoodie & Backpack', my: 'ကျောင်းသားဝတ်စုံနှင့် ကျောပိုးအိတ်' },
  grad_cap: { en: 'Graduation Cap & Gown', my: 'ဘွဲ့ဦးထုပ်နှင့် ဘွဲ့ဝတ်စုံ' },
  surgical_scrubs: { en: 'Surgical Scrubs & Mask', my: 'ခွဲစိတ်ခန်းဝတ်စုံ' },
  white_coat: { en: 'White Coat & Stethoscope', my: 'ဆရာဝန်ဂျူတီကုတ်နှင့် နားကြပ်' },
  tech_hoodie: { en: 'Tech Hoodie & Laptop', my: 'နည်းပညာဝတ်စုံနှင့် လက်ပ်တော့' },
  exec_suit: { en: 'Executive Suit & Briefcase', my: 'အမှုဆောင်ဝတ်စုံနှင့် လက်ဆွဲအိတ်' },
  hard_hat: { en: 'Hard Hat, Wrench & Blueprint', my: 'ဘေးကင်းရေးဦးထုပ်နှင့် ပုံကြမ်း' },
  lab_coat: { en: 'Research Lab Coat & Flask', my: 'ဓာတ်ခွဲခန်းကုတ်နှင့် ဖန်ပုလင်း' },
  chef_toque: { en: 'Chef Toque & Kitchen Jacket', my: 'စားဖိုမှူးဦးထုပ်နှင့် ဝတ်စုံ' },
  studio_beret: { en: 'Studio Beret & Palette', my: 'အနုပညာဦးထုပ်နှင့် ဆေးစပ်ခွက်' },
  pilot_uniform: { en: 'Aviator Captain Uniform', my: 'လေယာဉ်မှူးဝတ်စုံ' },
  startup_founder: { en: 'Founder Blazer & Pitch Tablet', my: 'စွန့်ဦးတီထွင်ဝတ်စုံနှင့် တက်ဘလက်' },
};

export const FIELD_LABELS: Record<CareerField, { en: string; my: string }> = {
  general: { en: 'Foundation', my: 'အခြေခံ' },
  medicine: { en: 'Medicine & Healthcare', my: 'ဆေးပညာနှင့် ကျန်းမာရေး' },
  tech: { en: 'CS, AI & Engineering', my: 'ကွန်ပျူတာ၊ AI နှင့် အင်ဂျင်နီယာ' },
  finance: { en: 'Business & Finance', my: 'စီးပွားရေးနှင့် ဘဏ္ဍာရေး' },
  law: { en: 'Law & Public Policy', my: 'ဥပဒေနှင့် ပြည်သူ့မူဝါဒ' },
  creative: { en: 'Arts, Design & Media', my: 'အနုပညာ၊ ဒီဇိုင်းနှင့် မီဒီယာ' },
  science: { en: 'Science & Academia', my: 'သိပ္ပံနှင့် သုတေသန' },
  trades: { en: 'Skilled Trades, Aviation & Culinary', my: 'ကျွမ်းကျင်လုပ်ငန်း၊ လေကြောင်းနှင့် စားဖိုမှူး' },
  entrepreneurship: { en: 'Entrepreneurship', my: 'စွန့်ဦးတီထွင်လုပ်ငန်း' },
};

export const STAGE_TITLES: Array<{ age: number; nextAge: number; en: string; my: string }> = [
  { age: 17, nextAge: 19, en: 'Stage 1: High School Focus', my: 'အဆင့် ၁ - အထက်တန်း ဦးတည်ချက်' },
  { age: 19, nextAge: 23, en: 'Stage 2: Financing & Post-Grad Path', my: 'အဆင့် ၂ - ပညာရေးနှင့် ငွေကြေးလမ်းကြောင်း' },
  { age: 23, nextAge: 27, en: 'Stage 3: Major, Licensing & Specialization', my: 'အဆင့် ၃ - အထူးပြုဘာသာနှင့် လိုင်စင်' },
  { age: 27, nextAge: 33, en: 'Stage 4: Early-Career Hub & Trade-Offs', my: 'အဆင့် ၄ - လုပ်ငန်းခွင်အစနှင့် ရွေးချယ်မှု' },
  { age: 33, nextAge: 41, en: 'Stage 5: Mid-Career Leadership or Pivot', my: 'အဆင့် ၅ - လုပ်ငန်းလယ်ပိုင်း ဦးဆောင်မှု သို့မဟုတ် ပြောင်းလဲမှု' },
  { age: 41, nextAge: 52, en: 'Stage 6: AI Era, Burnout & Peak Craft', my: 'အဆင့် ၆ - AI ခေတ်နှင့် ဘဝဟန်ချက်' },
  { age: 52, nextAge: 64, en: 'Stage 7: Legacy & Financial Independence', my: 'အဆင့် ၇ - အမွေအနှစ်နှင့် ငွေကြေးလွတ်လပ်မှု' },
];

export const UI_STRINGS = {
  en: {
    brandTitle: 'PathCraft 3D',
    tagline: 'Test majors, real careers, and Myanmar Kyat (MMK) outcomes from age 17 to 64.',
    startJourney: 'Start Journey',
    continueJourney: 'Continue Timeline',
    customizeCharacter: 'Customize Character',
    skinTone: 'Skin',
    hairStyle: 'Hair',
    hairColor: 'Hair Color',
    accentColor: 'Jacket',
    controlsHint: 'WASD / Arrows Move · Click Any 3D Gate · I 360° View · P Pause',
    age: 'Age',
    netWorth: 'Net Worth',
    debt: 'Debt',
    debtFree: 'Debt-Free',
    salary: 'Monthly Pay',
    expenses: 'Living / mo',
    skill: 'Skill',
    passion: 'Passion',
    balance: 'Balance',
    stress: 'Stress',
    weeklyHours: 'Hrs / wk',
    statsDetails: 'Stats',
    inspect360: '360°',
    exitInspect: 'Follow Cam',
    careerMap: 'Map',
    customAiPath: 'AI Path',
    aiMentor: 'Mentor',
    signInGoogle: 'Google Sync',
    signedIn: 'Synced',
    signOut: 'Sign Out',
    pause: 'Pause',
    resume: 'Resume',
    restart: 'New Timeline',
    backToTitle: 'Title Screen',
    hideControls: 'Hide Choices',
    showControls: 'Choose Path',
    walkToGate: 'Walk Through',
    gateCost: 'Cost',
    gateDebt: 'Loan',
    gateSalary: 'Pay',
    consequenceTitle: 'Chapter Outcome',
    tabSummary: 'Quick Summary',
    tabDetails: 'Daily Life & Stats',
    prosHeading: 'Main Upside',
    consHeading: 'Main Trade-Off',
    allProsHeading: 'All Upsides',
    allConsHeading: 'All Risks & Trade-Offs',
    lifestyleHeading: 'Day-to-Day Reality',
    tipHeading: 'Real-World Tip',
    financialProjection: 'Money & Time Shift (MMK)',
    continueRoad: 'Continue Down the Road',
    finishRetirement: 'View Age 64 Summary',
    yearsPassed: 'years',
    interestPaid: 'Interest paid',
    mapTabTrajectory: 'Net Worth & Rewind',
    mapTabCompare: 'Compare',
    mapTabSaved: 'Saved & Sync',
    branchWhatIf: 'Try What-If from Age',
    timelineA: 'Timeline A',
    timelineB: 'Timeline B',
    active: 'Active',
    sample: 'Sample Path',
    cloud: 'Cloud',
    local: 'Local',
    aiGeneratorTitle: 'AI Custom Career Path',
    aiGeneratorDesc: 'Type any university major, trade skill, or dream career to build 3 realistic Myanmar MMK choice gates.',
    aiGeneratorPlaceholder: 'e.g., Solar Engineer, Specialty Coffee Shop, Pediatric Nurse...',
    generateGates: 'Create 3D Gates',
    generating: 'Building realistic Myanmar paths...',
    restoreCurated: 'Back to Curated Paths',
    mentorTitle: 'AI Career Mentor',
    mentorSubtitle: 'Advice based on your live Age, Pay, Debt & Stress',
    mentorPlaceholder: 'Ask about tuition cost, salaries in Myanmar, or switching paths...',
    send: 'Ask',
    inspectHint: 'Drag to spin 360° · Scroll to zoom',
    legacyTitle: 'Age 64 Life & Career Summary',
    legacySubtitle: 'Every path trades time, money, and stress. Compare your choices or try a What-If branch from an earlier age.',
    openMapCompare: 'Compare in Career Map',
    startWhatIf: 'Start New Timeline',
    syncHint: 'Sign in with Google to save & compare timelines across devices.',
    customBadge: 'AI Path',
    noHistoryYet: 'Walk through your first 3D gate ahead to start your career map.',
  },
  my: {
    brandTitle: 'PathCraft 3D',
    tagline: 'အသက် ၁၇ မှ ၆၄ အထိ ဘာသာရပ်၊ အလုပ်အကိုင်နှင့် လက်တွေ့မြန်မာကျပ်ငွေ (MMK) ရလဒ်များကို စမ်းသပ်ကြည့်ပါ။',
    startJourney: 'ခရီးစတင်မည်',
    continueJourney: 'ဆက်လက်လေ့လာမည်',
    customizeCharacter: 'ဇာတ်ကောင်ပုံစံ ရွေးရန်',
    skinTone: 'အသားအရောင်',
    hairStyle: 'ဆံပင်ပုံစံ',
    hairColor: 'ဆံပင်အရောင်',
    accentColor: 'အင်္ကျီအရောင်',
    controlsHint: 'WASD / မြားခလုတ် လျှောက်ရန် · ဂိတ်ကိုနှိပ်၍သွားရန် · I 360° · P ရပ်ရန်',
    age: 'အသက်',
    netWorth: 'စုစုပေါင်းပိုင်ဆိုင်မှု',
    debt: 'ကြွေးမြီ',
    debtFree: 'ကြွေးမြီကင်း',
    salary: 'တစ်လလစာ',
    expenses: 'တစ်လစရိတ်',
    skill: 'ကျွမ်းကျင်မှု',
    passion: 'ဝါသနာ',
    balance: 'ဘဝဟန်ချက်',
    stress: 'စိတ်ဖိစီးမှု',
    weeklyHours: 'နာရီ/ပတ်',
    statsDetails: 'အခြေအနေ',
    inspect360: '360°',
    exitInspect: 'နောက်လိုက်ကင်မရာ',
    careerMap: 'မြေပုံ',
    customAiPath: 'AI လမ်းကြောင်း',
    aiMentor: 'AI အကြံပေး',
    signInGoogle: 'Google ချိတ်ဆက်',
    signedIn: 'သိမ်းပြီး',
    signOut: 'ထွက်မည်',
    pause: 'ခေတ္တရပ်',
    resume: 'ဆက်လုပ်မည်',
    restart: 'လမ်းကြောင်းအသစ်',
    backToTitle: 'မူလစာမျက်နှာ',
    hideControls: 'ရွေးချယ်မှုဖျောက်ရန်',
    showControls: 'လမ်းရွေးရန်',
    walkToGate: 'ဤလမ်းကိုရွေးမည်',
    gateCost: 'စရိတ်',
    gateDebt: 'ချေးငွေ',
    gateSalary: 'လစာ',
    consequenceTitle: 'ရွေးချယ်မှုရလဒ်',
    tabSummary: 'အကျဉ်းချုပ်',
    tabDetails: 'နေ့စဉ်ဘဝနှင့် အသေးစိတ်',
    prosHeading: 'အဓိကအားသာချက်',
    consHeading: 'အဓိကအခက်အခဲ',
    allProsHeading: 'အားသာချက်များ',
    allConsHeading: 'အခက်အခဲနှင့် စွန့်စားရမှုများ',
    lifestyleHeading: 'နေ့စဉ်လူနေမှုဘဝ',
    tipHeading: 'လက်တွေ့အကြံပြုချက်',
    financialProjection: 'ငွေကြေးနှင့် အချိန်ပြောင်းလဲမှု (ကျပ်)',
    continueRoad: 'ရှေ့သို့ ဆက်လျှောက်မည်',
    finishRetirement: 'အသက် ၆၄ အနှစ်ချုပ်ကြည့်ရန်',
    yearsPassed: 'နှစ်',
    interestPaid: 'ပေးရသောအတိုး',
    mapTabTrajectory: 'ငွေကြေးနှင့် လမ်းခွဲရန်',
    mapTabCompare: 'နှိုင်းယှဉ်ရန်',
    mapTabSaved: 'သိမ်းဆည်းမှုနှင့် Sync',
    branchWhatIf: 'ဤအသက်မှ ပြန်စမ်းမည် - အသက်',
    timelineA: 'လမ်းကြောင်း (က)',
    timelineB: 'လမ်းကြောင်း (ခ)',
    active: 'လက်ရှိ',
    sample: 'နမူနာ',
    cloud: 'Cloud',
    local: 'စက်တွင်း',
    aiGeneratorTitle: 'AI ကိုယ်ပိုင်အလုပ်အကိုင် ဖန်တီးစက်',
    aiGeneratorDesc: 'စိတ်ဝင်စားသော ဘာသာရပ် သို့မဟုတ် အလုပ်အကိုင်ကို ရိုက်ထည့်ပါ။ လက်တွေ့မြန်မာကျပ်ငွေပါသော 3D ဂိတ် ၃ ခု ဖန်တီးပေးပါမည်။',
    aiGeneratorPlaceholder: 'ဥပမာ - ဆိုလာအင်ဂျင်နီယာ၊ ကော်ဖီဆိုင်လုပ်ငန်း၊ ကလေးသူနာပြု...',
    generateGates: '3D ဂိတ် ၃ ခု ဖန်တီးမည်',
    generating: 'လက်တွေ့လမ်းကြောင်းများ ဖန်တီးနေသည်...',
    restoreCurated: 'မူလလမ်းကြောင်းများ ပြန်ယူရန်',
    mentorTitle: 'AI အလုပ်အကိုင် အကြံပေး',
    mentorSubtitle: 'သင့်လက်ရှိ အသက်၊ လစာ၊ ကြွေးမြီနှင့် စိတ်ဖိစီးမှုအပေါ် အခြေခံဖြေကြားသည်',
    mentorPlaceholder: 'ကျောင်းလခ၊ မြန်မာလစာ သို့မဟုတ် အလုပ်ပြောင်းခြင်းအကြောင်း မေးပါ...',
    send: 'မေးမည်',
    inspectHint: '360° လှည့်ကြည့်ရန် ဆွဲပါ · Scroll ဖြင့် ချဲ့/ချုံ့ပါ',
    legacyTitle: 'အသက် ၆၄ နှစ် ဘဝအနှစ်ချုပ်',
    legacySubtitle: 'လမ်းကြောင်းတိုင်းတွင် အချိန်၊ ငွေနှင့် စိတ်ဖိစီးမှု အလဲအလှယ်ရှိသည်။ အခြားလမ်းနှင့် နှိုင်းယှဉ်ကြည့်ပါ။',
    openMapCompare: 'မြေပုံတွင် နှိုင်းယှဉ်ကြည့်ရန်',
    startWhatIf: 'လမ်းကြောင်းအသစ် စတင်မည်',
    syncHint: 'လမ်းကြောင်းများကို Cloud တွင် သိမ်းဆည်းရန် Google ဖြင့် ဝင်ရောက်ပါ။',
    customBadge: 'AI လမ်းကြောင်း',
    noHistoryYet: 'လမ်းကြောင်းမြေပုံ စတင်ရန် ရှေ့ရှိ 3D ဂိတ်တစ်ခုကို ဖြတ်လျှောက်ပါ။',
  },
} as const;
