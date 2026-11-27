import type { CareerField, ChoiceGate, TimelineState } from './types';

/**
 * Curated, realistic 7-stage branching career curriculum (Ages 17 -> 19 -> 23 -> 27 -> 33 -> 41 -> 52 -> 64).
 * All figures are in realistic Myanmar Kyat (MMK) reflecting local, regional, and remote/international pathways.
 */

export const STAGE_AGES = [17, 19, 23, 27, 33, 41, 52, 64] as const;

export const STAGE_0_HIGH_SCHOOL_GATES: ChoiceGate[] = [
  {
    id: 'hs_stem_coding',
    title: { en: 'STEM Honors & Coding Olympiads', my: 'STEM ဂုဏ်ထူးနှင့် ကွန်ပျူတာအိုလံပစ်' },
    subtitle: {
      en: 'Science/math honors, coding prep & exam tuition',
      my: 'သိပ္ပံ/သင်္ချာဂုဏ်ထူးနှင့် ပရိုဂရမ်မင်း အခြေခံပြင်ဆင်ခြင်း',
    },
    roleTitle: { en: 'STEM & Olympiad Senior', my: 'STEM နှင့် အိုလံပစ် ကျောင်းသား' },
    district: 'high_school_quad',
    outfit: 'student',
    field: 'tech',
    accentColor: '#0284c7',
    upfrontCostMMK: 400_000,
    addedDebtMMK: 0,
    annualSalaryMMK: 0,
    annualExpensesMMK: 300_000,
    deltas: { skill: 14, passion: 8, balance: -8, stress: 12 },
    weeklyHours: 52,
    consequence: {
      pros: {
        en: [
          'Opens competitive seats in Medicine, AI/CS, Engineering, and Science research.',
          'Builds strong quantitative problem-solving habits early.',
        ],
        my: [
          'ဆေးပညာ၊ AI/ကွန်ပျူတာ၊ အင်ဂျင်နီယာနှင့် သိပ္ပံသုတေသန လမ်းကြောင်းများ ပွင့်စေသည်။',
          'ငယ်ရွယ်စဉ်ကတည်းက တွေးခေါ်ဆင်ခြင်မှုနှင့် သင်္ချာအခြေခံ ခိုင်မာစေသည်။',
        ],
      },
      cons: {
        en: [
          'Heavy exam prep cuts into sleep, hobbies, and social life.',
          'High academic pressure can trigger early perfectionism burnout.',
        ],
        my: [
          'စာမေးပွဲပြင်ဆင်ချိန်များသဖြင့် အိပ်ချိန်နှင့် ဝါသနာအချိန် လျော့နည်းသည်။',
          'အမှတ်ပြိုင်ဆိုင်မှုကြောင့် စိတ်ဖိစီးမှု စောစီးစွာ ဖြစ်ပေါ်နိုင်သည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'You spend evenings solving problem sets and lab sheets while friends hang out—banking academic credentials for later.',
        my: 'သူငယ်ချင်းများ အနားယူချိန်တွင် သင်သည် ပုစ္ဆာများနှင့် ဓာတ်ခွဲခန်းစာရွက်များ ဖြေရှင်းရင်း အနာဂတ်အတွက် ရင်းနှီးမြှုပ်နှံနေရသည်။',
      },
      actionableTip: {
        en: 'Build one small real project (a mini app or lab log) instead of memorizing textbooks alone—it shows whether you genuinely enjoy the daily craft.',
        my: 'စာအုပ်ကျက်ရုံသက်သက်မဟုတ်ဘဲ လက်တွေ့ပရောဂျက်ငယ်တစ်ခု လုပ်ကြည့်ပါ—ထိုဘာသာရပ်ကို တကယ်နှစ်သက်မနှစ်သက် သိနိုင်ပါမည်။',
      },
    },
  },
  {
    id: 'hs_debate_business',
    title: { en: 'Debate, Economics & Side Business', my: 'စကားရည်လု၊ စီးပွားရေးနှင့် လုပ်ငန်းငယ်' },
    subtitle: {
      en: 'Debate club + small online shop or tutoring (~2 Lakhs/mo)',
      my: 'စကားရည်လုနှင့် အွန်လိုင်းဆိုင်/ကျူရှင်ငယ် (တစ်လ ၂ သိန်းခန့်)',
    },
    roleTitle: { en: 'Debate Captain & Student Founder', my: 'စကားရည်လုခေါင်းဆောင်နှင့် လုပ်ငန်းငယ်ရှင်' },
    district: 'startup_civic',
    outfit: 'startup_founder',
    field: 'finance',
    accentColor: '#d97706',
    upfrontCostMMK: 300_000,
    addedDebtMMK: 0,
    annualSalaryMMK: 2_400_000,
    annualExpensesMMK: 900_000,
    deltas: { skill: 11, passion: 10, balance: -4, stress: 8 },
    weeklyHours: 46,
    consequence: {
      pros: {
        en: [
          'Earns real Myanmar Kyat early while sharpening persuasion, negotiation, and accounting.',
          'Creates a strong launchpad for Law, Finance, Public Policy, and Entrepreneurship.',
        ],
        my: [
          'ငယ်ငယ်ရွယ်ရွယ်ဖြင့် ကျပ်ငွေဝင်ငွေရရှိပြီး စေ့စပ်ညှိနှိုင်းမှုနှင့် ငွေစာရင်းပညာ တတ်မြောက်စေသည်။',
          'ဥပဒေ၊ ဘဏ္ဍာရေး၊ ပြည်သူ့မူဝါဒနှင့် စွန့်ဦးတီထွင်လုပ်ငန်းများအတွက် ခိုင်မာသောအခြေခံ ဖြစ်စေသည်။',
        ],
      },
      cons: {
        en: [
          'Juggling customers and school exams creates unpredictable weeks.',
          'Less exposure to advanced lab sciences if you later want Medicine or Physics.',
        ],
        my: [
          'ဖောက်သည်များနှင့် ကျောင်းစာမေးပွဲကို တပြိုင်တည်းစီမံရသဖြင့် အချိန်ဇယား မတည်ငြိမ်တတ်ပါ။',
          'နောင်တွင် ဆေးပညာ သို့မဟုတ် ရူပဗေဒဘက်ပြောင်းလိုပါက သိပ္ပံအခြေခံ ပြန်ဖြည့်ရနိုင်သည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'You learn how cash flow actually works before turning 19, trading quiet study afternoons for client messages and debate rounds.',
        my: 'အသက် ၁၉ နှစ်မပြည့်မီ ငွေလည်ပတ်မှုကို လက်တွေ့သိရှိလာပြီး အားလပ်ချိန်များကို ဖောက်သည်ဆက်သွယ်ရေးနှင့် စကားရည်လုပွဲများတွင် အသုံးပြုရသည်။',
      },
      actionableTip: {
        en: 'Track every kyat of revenue and cost in a simple spreadsheet—learning gross margin at 18 beats reading ten business books.',
        my: 'ဝင်ငွေနှင့် ကုန်ကျစရိတ် ကျပ်တိုင်းကို ဇယားဖြင့် မှတ်တမ်းတင်ပါ—အသက် ၁၈ နှစ်တွင် အမြတ်အစွန်းတွက်တတ်ခြင်းသည် စီးပွားရေးစာအုပ် ၁၀ အုပ်ဖတ်ခြင်းထက် ထိရောက်သည်။',
      },
    },
  },
  {
    id: 'hs_creative_trade',
    title: { en: 'Creative Portfolio & Trade Cert', my: 'ဖန်တီးမှုလက်ရာစုနှင့် လက်မှုလက်မှတ်' },
    subtitle: {
      en: 'Design portfolio + part-time trade/assistant cert (~1.5 Lakhs/mo)',
      my: 'ဒီဇိုင်းလက်ရာစုနှင့် လက်မှု/အကူသင်တန်း (တစ်လ ၁.၅ သိန်းခန့်)',
    },
    roleTitle: { en: 'Portfolio Maker & Junior Apprentice', my: 'ဖန်တီးသူနှင့် အလုပ်သင်လူငယ်' },
    district: 'creative_studios',
    outfit: 'studio_beret',
    field: 'creative',
    accentColor: '#059669',
    upfrontCostMMK: 450_000,
    addedDebtMMK: 0,
    annualSalaryMMK: 1_800_000,
    annualExpensesMMK: 900_000,
    deltas: { skill: 12, passion: 14, balance: 2, stress: 4 },
    weeklyHours: 42,
    consequence: {
      pros: {
        en: [
          'Builds tangible hands-on proof of skill that employers and clients can see immediately.',
          'Opens Arts/UX/Architecture, Culinary, Aviation, and High-Demand Skilled Trades.',
        ],
        my: [
          'အလုပ်ရှင်နှင့် ဖောက်သည်များ ချက်ချင်းမြင်နိုင်သည့် လက်တွေ့လက်ရာနှင့် ကျွမ်းကျင်မှုကို တည်ဆောက်ပေးသည်။',
          'ဒီဇိုင်း၊ ဗိသုကာ၊ စားဖိုမှူး၊ လေကြောင်းနှင့် ဝယ်လိုအားမြင့် လက်မှုနည်းပညာလမ်းကြောင်းများ ဖွင့်ပေးသည်။',
        ],
      },
      cons: {
        en: [
          'Family or peers may undervalue non-traditional paths compared to exam rankings.',
          'Early freelance or trade rates start modest until you earn senior credentials.',
        ],
        my: [
          'စာမေးပွဲအဆင့်များထက် လက်တွေ့လမ်းကြောင်းကို မိသားစု သို့မဟုတ် ပတ်ဝန်းကျင်က အထင်သေးတတ်သည်။',
          'အစပိုင်းတွင် လုပ်ခလစာ နည်းပါးနိုင်ပြီး အဆင့်မြင့်လက်မှတ်ရမှ ဝင်ငွေတက်လာတတ်သည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'Your hands stay busy building physical or visual work, enjoying higher creative energy with less rote memorization.',
        my: 'အလွတ်ကျက်စာများအစား လက်တွေ့ဖန်တီးမှုနှင့် တည်ဆောက်မှုများဖြင့် တက်ကြွပျော်ရွှင်စွာ ဖြတ်သန်းရသည်။',
      },
      actionableTip: {
        en: 'Publish a clean portfolio of 5 finished pieces or earn 1 recognized safety/trade license before graduating high school.',
        my: 'အထက်တန်းမပြီးမီ ပြီးပြည့်စုံသော လက်ရာ ၅ ခုစုစည်းထားပါ သို့မဟုတ် အသိအမှတ်ပြု လက်မှု/ဘေးကင်းရေးလက်မှတ် ၁ ခု ရယူထားပါ။',
      },
    },
  },
];

export const STAGE_1_POSTGRAD_GATES: ChoiceGate[] = [
  {
    id: 'edu_intl_university',
    title: { en: 'Prestigious International University', my: 'နိုင်ငံတကာ ထိပ်တန်းတက္ကသိုလ်' },
    subtitle: {
      en: 'Study abroad (ASEAN/UK/AU): 140M MMK loan (7% APR), global doors',
      my: 'ပြည်ပတက္ကသိုလ် (သိန်း ၁,၄၀၀ ချေးငွေ) — နိုင်ငံတကာအခွင့်အလမ်း',
    },
    roleTitle: { en: 'International University Scholar', my: 'နိုင်ငံတကာတက္ကသိုလ် ကျောင်းသား' },
    district: 'university_campus',
    outfit: 'grad_cap',
    field: 'general',
    accentColor: '#2563eb',
    upfrontCostMMK: 20_000_000,
    addedDebtMMK: 140_000_000,
    annualSalaryMMK: 10_800_000,
    annualExpensesMMK: 21_600_000,
    deltas: { skill: 18, passion: 8, balance: -4, stress: 14 },
    weeklyHours: 50,
    consequence: {
      pros: {
        en: [
          'Access to international laboratories, internships, and higher-paying global employer pipelines.',
          'Rapid independence and cross-cultural communication skills.',
        ],
        my: [
          'နိုင်ငံတကာ ဓာတ်ခွဲခန်းများ၊ အလုပ်သင်အခွင့်အလမ်းများနှင့် လစာမြင့် ကမ္ဘာ့ကုမ္ပဏီများသို့ ဝင်ရောက်နိုင်သည်။',
          'ကိုယ်ပိုင်ရပ်တည်နိုင်စွမ်းနှင့် နိုင်ငံတကာဆက်ဆံရေးစွမ်းရည် လျင်မြန်စွာ တိုးတက်စေသည်။',
        ],
      },
      cons: {
        en: [
          '140M MMK (1,400 Lakhs) in education financing compounds at 7% annually—adding 40M+ MMK in interest if repaid slowly.',
          'Heavy repayment pressure limits you from low-pay passion roles right after graduation.',
        ],
        my: [
          'ကျပ်သိန်း ၁,၄၀၀ ချေးငွေသည် တစ်နှစ် ၇% အတိုးတက်နေပြီး ဖြည်းဖြည်းဆပ်ပါက အတိုးကျပ်သိန်း ၄၀၀ ကျော် ထပ်ပေါင်းလာမည်။',
          'ကြွေးမြီဖိအားကြောင့် ဘွဲ့ရပြီးချင်း လစာနည်းသော ဝါသနာအလုပ် ရွေးချယ်ရန် ခက်ခဲသည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'You gain world-class campus resources, but every semester carries the quiet weight of tuition debt and part-time shifts.',
        my: 'ကမ္ဘာ့အဆင့် ပညာရေးအရင်းအမြစ်များ ရရှိသော်လည်း စာသင်နှစ်တိုင်း ကျောင်းလခကြွေးမြီနှင့် အချိန်ပိုင်းအလုပ် ဖိအားရှိနေမည်။',
      },
      actionableTip: {
        en: 'Compare total 4-year loan repayment against the realistic entry-level salary in your target major—never borrow more than 1.5x your expected first-year salary.',
        my: '၄ နှစ်စာ ချေးငွေစုစုပေါင်းကို သင်ရည်မှန်းသည့် အလုပ်၏ ပထမနှစ်လစာနှင့် နှိုင်းယှဉ်ပါ—ပထမနှစ်လစာ၏ ၁.၅ ဆထက် ပိုမချေးသင့်ပါ။',
      },
    },
  },
  {
    id: 'edu_public_scholarship',
    title: { en: 'Local Public Uni + Scholarship', my: 'ပြည်တွင်းတက္ကသိုလ် + ပညာသင်ဆု' },
    subtitle: {
      en: 'Debt-free local uni + private English/IT classes (~12 Lakhs upfront)',
      my: 'ကြွေးမြီကင်း ပြည်တွင်းတက္ကသိုလ် + အင်္ဂလိပ်/IT သင်တန်း (၁၂ သိန်း)',
    },
    roleTitle: { en: 'Public University Honors Student', my: 'ပြည်တွင်းတက္ကသိုလ် ဂုဏ်ထူးတန်းကျောင်းသား' },
    district: 'university_campus',
    outfit: 'grad_cap',
    field: 'general',
    accentColor: '#059669',
    upfrontCostMMK: 1_200_000,
    addedDebtMMK: 0,
    annualSalaryMMK: 3_000_000,
    annualExpensesMMK: 3_000_000,
    deltas: { skill: 14, passion: 6, balance: 6, stress: 5 },
    weeklyHours: 44,
    consequence: {
      pros: {
        en: [
          'Graduate nearly debt-free, preserving freedom to take internships, grad school, or start a business.',
          'Living near family keeps annual living expenses remarkably low.',
        ],
        my: [
          'ကြွေးမြီမရှိသလောက်ဖြင့် ဘွဲ့ရနိုင်ပြီး အလုပ်သင်၊ မဟာဘွဲ့ သို့မဟုတ် ကိုယ်ပိုင်လုပ်ငန်း လွတ်လပ်စွာ ရွေးချယ်နိုင်သည်။',
          'မိသားစုနှင့်အတူ နေထိုင်နိုင်သဖြင့် နေထိုင်စရိတ် အလွန်သက်သာသည်။',
        ],
      },
      cons: {
        en: [
          'Outdated curriculum requires self-discipline to learn modern global tools independently.',
          'Less automatic brand prestige when applying directly to overseas firms.',
        ],
        my: [
          'သင်ရိုးညွှန်းတမ်းအချို့ ခေတ်နောက်ကျနေသဖြင့် ခေတ်မီနည်းပညာများကို ကိုယ်တိုင်လေ့လာရန် စည်းကမ်းလိုအပ်သည်။',
          'နိုင်ငံခြားကုမ္ပဏီကြီးများ လျှောက်ထားရာတွင် ကျောင်းနာမည်အရှိန်အဝါ နည်းပါးနိုင်သည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'Zero crushing debt buys calm nights and flexibility, provided you proactively build your own portfolio and mentors.',
        my: 'ကြွေးမြီဖိအားကင်းသဖြင့် စိတ်အေးချမ်းသော်လည်း ကိုယ်ပိုင်လက်ရာနှင့် လမ်းညွှန်ဆရာများကို ကိုယ်တိုင်တက်ကြွစွာ ရှာဖွေရသည်။',
      },
      actionableTip: {
        en: 'Use the millions of MMK saved on tuition to fund global certificates, English fluency, and 2 real summer internships.',
        my: 'ကျောင်းလခသက်သာသွားသော ကျပ်သိန်းပေါင်းများစွာကို နိုင်ငံတကာလက်မှတ်များ၊ အင်္ဂလိပ်စာနှင့် လက်တွေ့အလုပ်သင် ၂ ခုအတွက် ရင်းနှီးမြှုပ်နှံပါ။',
      },
    },
  },
  {
    id: 'edu_apprenticeship_bootcamp',
    title: { en: 'Paid Apprenticeship / Trade / Bootcamp', my: 'လစာရ အလုပ်သင် / စက်မှုသင်တန်း / Bootcamp' },
    subtitle: {
      en: 'Earn 400K MMK/mo right away in coding, solar, trades, or kitchen',
      my: 'ကြွေးမြီမရှိဘဲ တစ်လ ၄ သိန်း ချက်ချင်းရပြီး လက်တွေ့ပညာသင်ယူခြင်း',
    },
    roleTitle: { en: 'Paid Technical Apprentice', my: 'လစာရ နည်းပညာအလုပ်သင်' },
    district: 'trades_yard',
    outfit: 'hard_hat',
    field: 'trades',
    accentColor: '#ea580c',
    upfrontCostMMK: 1_500_000,
    addedDebtMMK: 0,
    annualSalaryMMK: 4_800_000,
    annualExpensesMMK: 3_000_000,
    deltas: { skill: 16, passion: 9, balance: 2, stress: 7 },
    weeklyHours: 48,
    consequence: {
      pros: {
        en: [
          'Four-year financial head start: you earn and save MMK while university peers accumulate tuition bills.',
          'Learn directly on live job sites, kitchens, workshops, or production codebases.',
        ],
        my: [
          '၄ နှစ်စောပြီး ငွေစုနိုင်သည်—တက္ကသိုလ်ကျောင်းသားများ ကျောင်းလခပေးနေချိန် သင်သည် လစာရနေပြီဖြစ်သည်။',
          'လက်တွေ့အလုပ်ခွင်၊ စက်ရုံ၊ မီးဖိုချောင် သို့မဟုတ် ဆော့ဖ်ဝဲပရောဂျက်များတွင် တိုက်ရိုက်သင်ယူရသည်။',
        ],
      },
      cons: {
        en: [
          'Cannot directly enter degree-gated licensed professions like Medical Doctor or Corporate Attorney.',
          'Physically or operationally demanding early shifts.',
        ],
        my: [
          'ဘွဲ့လိုအပ်သော ဆရာဝန် သို့မဟုတ် ရှေ့နေကဲ့သို့ လိုင်စင်ရအသက်မွေးမှုများသို့ တိုက်ရိုက်မဝင်နိုင်ပါ။',
          'အစပိုင်းတွင် ကိုယ်ကာယပင်ပန်းမှု သို့မဟုတ် အလုပ်ချိန်တင်းကျပ်မှု ရှိတတ်သည်။',
        ],
      },
      lifestyleTradeoff: {
        en: 'You skip campus lectures and step straight into adult paychecks, toolbelts, and real operational accountability at age 19.',
        my: 'တက္ကသိုလ်စာသင်ခန်းအစား အသက် ၁၉ နှစ်ကတည်းက လစာ၊ လက်တွေ့ကိရိယာများနှင့် လုပ်ငန်းတာဝန်ကို တိုက်ရိုက်ထမ်းဆောင်ရသည်။',
      },
      actionableTip: {
        en: 'Invest 25% of your early paycheck into savings and stack recognized master-level or cloud certifications to double your rate by age 25.',
        my: 'စောစီးစွာရသောလစာ၏ ၂၅% ကို စုဆောင်းပြီး အသက် ၂၅ မတိုင်မီ အဆင့်မြင့်လိုင်စင် သို့မဟုတ် နိုင်ငံတကာလက်မှတ်များ ထပ်ဆင့်ရယူပါ။',
      },
    },
  },
];

// Stage 2 (Age 23 -> 27): Major, Licensing & Specialization (4 curated tracks covering ALL 8 career domains)
export const STAGE_2_TRACKS: Record<'stem_med' | 'biz_law' | 'creative_trades' | 'science_tech', ChoiceGate[]> = {
  stem_med: [
    {
      id: 'spec_med_residency',
      title: { en: 'Medical School & Surgical Residency', my: 'ဆေးတက္ကသိုလ်နှင့် ခွဲစိတ်အထူးကုသင်တန်း' },
      subtitle: {
        en: '68-hr hospital shifts, ~6 Lakhs/mo early pay, high future ceiling',
        my: 'တစ်ပတ် ၆၈ နာရီ ဂျူတီ (တစ်လ ၆ သိန်းခန့်) — ရေရှည်အထူးကုလစာမြင့်',
      },
      roleTitle: { en: 'Surgical Resident (M.D.)', my: 'ခွဲစိတ်အထူးကု အလုပ်သင်ဆရာဝန်' },
      district: 'medical_plaza',
      outfit: 'surgical_scrubs',
      field: 'medicine',
      accentColor: '#0d9488',
      upfrontCostMMK: 3_000_000,
      addedDebtMMK: 6_000_000,
      annualSalaryMMK: 7_200_000,
      annualExpensesMMK: 5_400_000,
      deltas: { skill: 22, passion: 10, balance: -18, stress: 22 },
      weeklyHours: 68,
      consequence: {
        pros: {
          en: [
            'Unmatched job security, deep societal respect, and strong specialist income after age 30.',
            'Direct, unmistakable impact saving human lives every week.',
          ],
          my: [
            'အလုပ်အကိုင်လုံခြုံမှု အမြင့်ဆုံးဖြစ်ပြီး အသက် ၃၀ နောက်ပိုင်းတွင် အထူးကုဝင်ငွေ အလွန်ကောင်းမွန်သည်။',
            'လူ့အသက်များကို နေ့စဉ်တိုက်ရိုက်ကယ်တင်နိုင်သော မွန်မြတ်သည့်အကျိုးသက်ရောက်မှု ရှိသည်။',
          ],
        },
        cons: {
          en: [
            'Delayed gratification: 65-75 hr weeks and overnight calls drain your mid-20s.',
            'High emotional fatigue and licensing exam fees on top of student loans.',
          ],
          my: [
            'အသက် ၂၀ ကျော်အရွယ်ကို တစ်ပတ် ၆၅-၇၅ နာရီ ညဂျူတီများဖြင့် ပင်ပန်းစွာ ဖြတ်သန်းရသည်။',
            'စိတ်ပိုင်းဆိုင်ရာ ပင်ပန်းနွမ်းနယ်မှုနှင့် အထူးကုစာမေးပွဲစရိတ်များ များပြားသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'While peers take weekend trips, you work 24-hour hospital rotations in scrubs—investing a decade to earn specialist autonomy.',
          my: 'ရွယ်တူများ ခရီးထွက်နေချိန် သင်သည် ၂၄ နာရီ ဆေးရုံဂျူတီကျရင်း အထူးကုဖြစ်ရန် ဆယ်စုနှစ်တစ်ခု ရင်းနှီးမြှုပ်နှံနေရသည်။',
        },
        actionableTip: {
          en: 'Shadow both a surgeon and a clinic physician for a full 12-hour shift before committing—love the daily workflow, not just the title.',
          my: 'ဆေးပညာမရွေးမီ ဆရာဝန်တစ်ဦး၏ ၁၂ နာရီ ဂျူတီကို အနီးကပ်လေ့လာပါ—ရာထူးဂုဏ်ပုဒ်ထက် နေ့စဉ်အလုပ်ပုံစံကို တကယ်ချစ်မြတ်နိုးရန် လိုသည်။',
        },
      },
    },
    {
      id: 'spec_nursing_allied',
      title: { en: 'Nursing & Clinical Allied Health', my: 'သူနာပြုနှင့် ဆေးဘက်ဆိုင်ရာကျွမ်းကျင်ပညာ' },
      subtitle: {
        en: 'Fast license, ~10 Lakhs/mo pay, Singapore/Japan/UK pathways',
        my: 'လိုင်စင်မြန် (တစ်လ ၁၀ သိန်းခန့်) — စင်ကာပူ/ဂျပန်/UK အခွင့်အလမ်း',
      },
      roleTitle: { en: 'Registered Clinical Nurse', my: 'မှတ်ပုံတင် သူနာပြုဆရာမ/ဆရာ' },
      district: 'medical_plaza',
      outfit: 'white_coat',
      field: 'medicine',
      accentColor: '#0284c7',
      upfrontCostMMK: 3_500_000,
      addedDebtMMK: 2_000_000,
      annualSalaryMMK: 12_000_000,
      annualExpensesMMK: 6_000_000,
      deltas: { skill: 16, passion: 9, balance: 2, stress: 10 },
      weeklyHours: 46,
      consequence: {
        pros: {
          en: [
            'Enters paid healthcare years earlier than physicians with far lower training debt.',
            'High international demand opens regional hospital salaries in MMK-equivalent savings.',
          ],
          my: [
            'ဆရာဝန်ထက် နှစ်ပေါင်းများစွာ စောပြီး လစာကောင်းရရှိကာ ကျောင်းကြွေးမြီ နည်းပါးသည်။',
            'နိုင်ငံတကာဝယ်လိုအား မြင့်မားသဖြင့် ပြည်ပဆေးရုံများတွင် လစာမြင့်မားစွာ စုဆောင်းနိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Rotating night shifts and long hours on your feet require physical stamina.',
            'Lower top-end earning ceiling than senior surgical specialists.',
          ],
          my: [
            'ညဆိုင်းအလှည့်ကျတာဝန်နှင့် အချိန်ကြာမတ်တပ်ရပ်ရသဖြင့် ကျန်းမာရေးကြံ့ခိုင်မှု လိုအပ်သည်။',
            'အထူးကုဆရာဝန်ကြီးများထက် အမြင့်ဆုံးလစာမျက်နှာကြက် နိမ့်ပါးသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Three or four intense 12-hour shifts a week leave multi-day blocks off for family, rest, or further ICU specialization.',
          my: 'တစ်ပတ် ၃-၄ ရက် ပြင်းထန်သော ၁၂ နာရီဆိုင်းပြီးလျှင် မိသားစုနှင့် အနားယူရန် ရက်ဆက်အားလပ်ရက်များ ရရှိတတ်သည်။',
        },
        actionableTip: {
          en: 'Combine nursing licensing with ICU/ER certification and language proficiency (IELTS/JLPT) to unlock 3x international pay.',
          my: 'သူနာပြုလိုင်စင်နှင့်အတူ ICU/အရေးပေါ်အထူးပြုလက်မှတ်နှင့် ဘာသာစကား (IELTS/JLPT) တွဲဖက်ပါက ဝင်ငွေ ၃ ဆ တိုးနိုင်သည်။',
        },
      },
    },
    {
      id: 'spec_biotech_rd',
      title: { en: 'Biotech & Pharmaceutical R&D', my: 'ဇီဝနည်းပညာနှင့် ဆေးဝါးသုတေသန' },
      subtitle: {
        en: 'Lab diagnostics & pharma trials (~11 Lakhs/mo), steady weekday hours',
        my: 'ဓာတ်ခွဲခန်းနှင့် ဆေးဝါးသုတေသန (တစ်လ ၁၁ သိန်းခန့်) — ညဂျူတီမရှိ',
      },
      roleTitle: { en: 'Biotech Research Scientist', my: 'ဇီဝနည်းပညာ သုတေသနပညာရှင်' },
      district: 'science_observatory',
      outfit: 'lab_coat',
      field: 'science',
      accentColor: '#7c3aed',
      upfrontCostMMK: 3_000_000,
      addedDebtMMK: 2_500_000,
      annualSalaryMMK: 13_200_000,
      annualExpensesMMK: 6_600_000,
      deltas: { skill: 19, passion: 12, balance: 4, stress: 8 },
      weeklyHours: 45,
      consequence: {
        pros: {
          en: [
            'Predictable lab hours compared to hospital residency while solving meaningful health problems.',
            'Strong bridge between biology, data science, and commercial pharma.',
          ],
          my: [
            'ဆေးရုံဂျူတီများထက် အချိန်ဇယားတည်ငြိမ်ပြီး ကျန်းမာရေးပြဿနာကြီးများကို သိပ္ပံနည်းကျ ဖြေရှင်းရသည်။',
            'ဇီဝဗေဒ၊ ဒေတာသိပ္ပံနှင့် ဆေးဝါးလုပ်ငန်းတို့ကို ချိတ်ဆက်ပေးသော ခေတ်မီနယ်ပယ်ဖြစ်သည်။',
          ],
        },
        cons: {
          en: [
            'Many experiments fail over months, requiring patience with grant and funding cycles.',
            'Senior Principal Investigator roles often require a PhD or overseas lab transfer.',
          ],
          my: [
            'စမ်းသပ်မှုအများအပြား လပေါင်းများစွာ ကျရှုံးနိုင်ပြီး ရန်ပုံငွေရရှိမှုအပေါ် မူတည်သည်။',
            'အကြီးတန်းသုတေသနမှူးဖြစ်ရန် PhD သို့မဟုတ် ပြည်ပဓာတ်ခွဲခန်းအတွေ့အကြုံ လိုအပ်တတ်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Quiet focus in white lab coats with steady weekdays, trading patient bedside energy for deep analytical discovery.',
          my: 'လူနာကုသမှုအစား တိတ်ဆိတ်သောဓာတ်ခွဲခန်းတွင် တည်ငြိမ်သည့် ရုံးချိန်ဖြင့် နက်နဲသော သုတေသနပြုလုပ်ရသည်။',
        },
        actionableTip: {
          en: 'Learn Python bioinformatics alongside wet-lab skills—hybrid bio-data scientists earn 40% more and find remote contracts.',
          my: 'ဓာတ်ခွဲခန်းပညာနှင့်အတူ Python ဒေတာခွဲခြမ်းစိတ်ဖြာမှုကို တွဲသင်ပါ—လစာ ၄၀% ပိုမိုပြီး အဝေးထိန်းအလုပ်များပါ ရရှိနိုင်သည်။',
        },
      },
    },
  ],
  science_tech: [
    {
      id: 'spec_software_ai',
      title: { en: 'Software & AI Systems Engineering', my: 'ဆော့ဖ်ဝဲနှင့် AI စနစ် အင်ဂျင်နီယာ' },
      subtitle: {
        en: 'Apps, cloud & AI dev (~18 Lakhs/mo Yangon/regional remote pay)',
        my: 'ဆော့ဖ်ဝဲနှင့် AI (တစ်လ ၁၈ သိန်းခန့်) — ပြည်တွင်း/Remote လစာမြင့်',
      },
      roleTitle: { en: 'Software & AI Engineer', my: 'ဆော့ဖ်ဝဲနှင့် AI အင်ဂျင်နီယာ' },
      district: 'tech_campus',
      outfit: 'tech_hoodie',
      field: 'tech',
      accentColor: '#0284c7',
      upfrontCostMMK: 1_800_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 21_600_000,
      annualExpensesMMK: 7_800_000,
      deltas: { skill: 20, passion: 11, balance: 2, stress: 10 },
      weeklyHours: 48,
      consequence: {
        pros: {
          en: [
            'High salary-to-tuition ROI with ability to work remotely for regional/global teams while living locally.',
            'Skills transfer across fintech, healthcare, logistics, and entrepreneurship.',
          ],
          my: [
            'ပညာရေးကုန်ကျစရိတ်နှင့်ယှဉ်လျှင် ဝင်ငွေပြန်ရနှုန်း အလွန်မြင့်မားပြီး ပြည်ပကုမ္ပဏီများတွင် Remote လုပ်နိုင်သည်။',
            'ဘဏ္ဍာရေး၊ ကျန်းမာရေးနှင့် စွန့်ဦးလုပ်ငန်း နယ်ပယ်တိုင်းတွင် အသုံးချနိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Tools and AI frameworks evolve rapidly—you must keep re-learning every 2-3 years.',
            'On-call production outages and tight product sprints create spikes in screen fatigue.',
          ],
          my: [
            'နည်းပညာနှင့် AI များ လျင်မြန်စွာပြောင်းလဲနေသဖြင့် ၂-၃ နှစ်တစ်ကြိမ် အသစ်ပြန်သင်နေရသည်။',
            'စနစ်ချို့ယွင်းမှုဖြေရှင်းရခြင်းနှင့် ပရောဂျက်အချိန်ကန့်သတ်ချက်ကြောင့် မျက်စိနှင့် ဦးနှောက်ပင်ပန်းတတ်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Flexible dress code and strong cash flow, paired with constant learning pressure and long hours solving abstract bugs.',
          my: 'လွတ်လပ်သောအလုပ်ပုံစံနှင့် ဝင်ငွေကောင်းသော်လည်း အဆက်မပြတ် လေ့လာနေရပြီး ကွန်ပျူတာရှေ့ အချိန်ကြာထိုင်ရသည်။',
        },
        actionableTip: {
          en: 'Contribute to open-source or ship 2 deployed apps with real users—engineering managers hire proven builders over GPAs.',
          my: 'တကယ်အသုံးပြုသူရှိသော ဆော့ဖ်ဝဲ ၂ ခုကို ကိုယ်တိုင်လွှင့်တင်ပြသပါ—နည်းပညာကုမ္ပဏီများသည် အမှတ်စာရင်းထက် လက်တွေ့လက်ရာကို ဦးစားပေးသည်။',
        },
      },
    },
    {
      id: 'spec_phd_science',
      title: { en: 'PhD Research & Observatory Science', my: 'PhD သုတေသနနှင့် တက္ကသိုလ်ပညာရှင်' },
      subtitle: {
        en: 'Funded PhD abroad (~12 Lakhs/mo stipend), deep research freedom',
        my: 'ပြည်ပ PhD ပညာသင်ဆု (တစ်လ ၁၂ သိန်းခန့်) — သုတေသနလွတ်လပ်မှု',
      },
      roleTitle: { en: 'Doctoral Research Fellow', my: 'PhD သုတေသနပညာရှင်' },
      district: 'science_observatory',
      outfit: 'lab_coat',
      field: 'science',
      accentColor: '#4f46e5',
      upfrontCostMMK: 2_500_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 14_400_000,
      annualExpensesMMK: 8_400_000,
      deltas: { skill: 22, passion: 15, balance: -2, stress: 11 },
      weeklyHours: 52,
      consequence: {
        pros: {
          en: [
            'Paid fellowship covers tuition while letting you push the frontier of human knowledge.',
            'Builds rare deep-research credentials valued by top AI labs, universities, and think tanks.',
          ],
          my: [
            'ပညာသင်ဆုထောက်ပံ့ကြေးဖြင့် ကျောင်းလခကင်းလွတ်ပြီး လူသားမျိုးနွယ်အတွက် အသိပညာအသစ်များ ရှာဖွေနိုင်သည်။',
            'ထိပ်တန်း AI ဓာတ်ခွဲခန်းများနှင့် တက္ကသိုလ်ကြီးများက တန်ဖိုးထားသော နက်နဲသည့် ကျွမ်းကျင်မှု ရရှိသည်။',
          ],
        },
        cons: {
          en: [
            'Stipend is half of industry engineering pay for 4-5 years (significant opportunity cost).',
            'Permanent tenured professor openings are fiercely competitive worldwide.',
          ],
          my: [
            '၄-၅ နှစ်ကြာ ထောက်ပံ့ကြေးသည် ပုဂ္ဂလိကလစာ၏ တစ်ဝက်ခန့်သာရှိသဖြင့် ဝင်ငွေအခွင့်အလမ်း ကွာဟသည်။',
            'တက္ကသိုလ်ပါမောက္ခ အမြဲတမ်းရာထူးများအတွက် ကမ္ဘာနှင့်အဝှမ်း ပြိုင်ဆိုင်မှု အလွန်ပြင်းထန်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Rich curiosity, conferences, and deep thinking—traded for delayed savings and publish-or-perish deadlines.',
          my: 'စူးစမ်းလေ့လာမှုနှင့် ညီလာခံများဖြင့် စိတ်ကျေနပ်မှုရသော်လည်း ငွေစုဆောင်းမှု နောက်ကျပြီး စာတမ်းတင်ဖိအား ရှိသည်။',
        },
        actionableTip: {
          en: 'Only enter a PhD if it is fully funded and you keep an industry-applied portfolio as a parallel exit option.',
          my: 'ထောက်ပံ့ကြေးအပြည့်ရမှသာ PhD တက်ပါ—လုပ်ငန်းခွင်တွင်ပါ အသုံးချနိုင်မည့် လက်တွေ့ကျွမ်းကျင်မှုကို တပြိုင်တည်း တည်ဆောက်ထားပါ။',
        },
      },
    },
    {
      id: 'spec_ai_compliance',
      title: { en: 'AI Governance & Data Compliance', my: 'AI စည်းမျဉ်းနှင့် ဒေတာလုံခြုံရေးပညာရှင်' },
      subtitle: {
        en: 'Cybersecurity & AI risk for banks/telecom (~15 Lakhs/mo, 44h/wk)',
        my: 'ဘဏ်/ဆက်သွယ်ရေး AI နှင့် ဒေတာလုံခြုံရေး (တစ်လ ၁၅ သိန်းခန့်)',
      },
      roleTitle: { en: 'AI & Data Compliance Analyst', my: 'AI နှင့် ဒေတာစည်းမျဉ်း စစ်ဆေးရေးမှူး' },
      district: 'finance_law',
      outfit: 'exec_suit',
      field: 'law',
      accentColor: '#0f766e',
      upfrontCostMMK: 2_500_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 18_000_000,
      annualExpensesMMK: 7_200_000,
      deltas: { skill: 17, passion: 8, balance: 6, stress: 8 },
      weeklyHours: 44,
      consequence: {
        pros: {
          en: [
            'Fast-growing hybrid niche with lower competition than pure coding or traditional law.',
            'Strong salaries across banking, telecom, and multinational cloud providers.',
          ],
          my: [
            'ပြိုင်ဆိုင်မှုနည်းပါးပြီး အလျင်အမြန်တိုးတက်နေသော နည်းပညာ+ဥပဒေ ပေါင်းစပ်နယ်ပယ်ဖြစ်သည်။',
            'ဘဏ်လုပ်ငန်း၊ ဆက်သွယ်ရေးနှင့် နိုင်ငံတကာ Cloud ကုမ္ပဏီများတွင် လစာကောင်းမွန်သည်။',
          ],
        },
        cons: {
          en: [
            'Heavy documentation, risk audits, and regulatory reviews can feel bureaucratic.',
            'Requires translating technical risks to skeptical executives.',
          ],
          my: [
            'စာရွက်စာတမ်း၊ စည်းမျဉ်းစစ်ဆေးမှုနှင့် အစီရင်ခံစာများ များပြားသဖြင့် ငြီးငွေ့စရာဖြစ်နိုင်သည်။',
            'နည်းပညာအန္တရာယ်များကို အမှုဆောင်အရာရှိများ နားလည်အောင် ရှင်းပြရသည့် တာဝန်ကြီးသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Structured 44-hour weeks with solid MMK savings and steady promotions, minus the chaos of startup coding.',
          my: 'တစ်ပတ် ၄၄ နာရီ တည်ငြိမ်သောအလုပ်ချိန်နှင့် ငွေစုနိုင်စွမ်းကောင်းမွန်ပြီး စွန့်ဦးလုပ်ငန်းကဲ့သို့ ဖရိုဖရဲမဖြစ်ပါ။',
        },
        actionableTip: {
          en: 'Pair ISO 27001 or CIPP/E privacy certifications with hands-on SQL/Python literacy to stand out immediately.',
          my: 'ISO 27001 သို့မဟုတ် ဒေတာလုံခြုံရေးလက်မှတ်ကို SQL/Python အခြေခံနှင့် တွဲဖက်လေ့လာပါက ချက်ချင်းထင်ရှားစေသည်။',
        },
      },
    },
  ],
  biz_law: [
    {
      id: 'spec_law_bar',
      title: { en: 'Bar Exam & Corporate Law Firm', my: 'ရှေ့နေလိုင်စင်နှင့် ကော်ပိုရိတ်ဥပဒေရုံး' },
      subtitle: {
        en: 'Bar license & commercial contracts (~16 Lakhs/mo, intense 62h/wk)',
        my: 'ရှေ့နေလိုင်စင်နှင့် ကုမ္ပဏီဥပဒေ (တစ်လ ၁၆ သိန်း၊ တစ်ပတ် ၆၂ နာရီ)',
      },
      roleTitle: { en: 'Corporate Associate Attorney', my: 'ကော်ပိုရိတ် ရှေ့နေ' },
      district: 'finance_law',
      outfit: 'exec_suit',
      field: 'law',
      accentColor: '#1d4ed8',
      upfrontCostMMK: 4_000_000,
      addedDebtMMK: 3_000_000,
      annualSalaryMMK: 19_200_000,
      annualExpensesMMK: 8_400_000,
      deltas: { skill: 19, passion: 6, balance: -14, stress: 19 },
      weeklyHours: 62,
      consequence: {
        pros: {
          en: [
            'Sharp analytical writing, high partner-track income, and transferable executive judgment.',
            'Strong pathway into in-house General Counsel or arbitration.',
          ],
          my: [
            'ဥပဒေရေးရာ သုံးသပ်နိုင်စွမ်း ထက်မြက်လာပြီး မိတ်ဖက်ရှေ့နေဖြစ်ပါက ဝင်ငွေအလွန်မြင့်မားသည်။',
            'ကုမ္ပဏီကြီးများ၏ ဥပဒေအကြံပေးချုပ် သို့မဟုတ် နိုင်ငံတကာခုံသမာဓိလမ်းကြောင်းသို့ ကူးပြောင်းနိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Billable-hour culture often demands late nights and weekend deal closings.',
            'High burnout attrition within the first 5 years of law firm life.',
          ],
          my: [
            'အလုပ်ချိန်နာရီပြည့်မီရေး ဖိအားကြောင့် ညဉ့်နက်နှင့် ပိတ်ရက်များပါ အလုပ်လုပ်ရတတ်သည်။',
            'ပထမ ၅ နှစ်အတွင်း စိတ်ပင်ပန်း၍ လုပ်ငန်းပြောင်းသူ အများအပြားရှိသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Tailored suits and rapid debt paydown, paid for with unpredictable evenings and relentless precision.',
          my: 'သပ်ရပ်သော ဝတ်စုံနှင့် ကြွေးမြီမြန်မြန်ဆပ်နိုင်သော လစာရသော်လည်း ညနေခင်းအားလပ်ချိန် နည်းပါးသည်။',
        },
        actionableTip: {
          en: 'Specialize early in cross-border commercial law, energy, or fintech regulation where regional demand outstrips supply.',
          my: 'နယ်စပ်ဖြတ်ကျော် ကုန်သွယ်ရေး၊ စွမ်းအင် သို့မဟုတ် Fintech ဥပဒေဘက်ကို စောစီးစွာ အထူးပြုလေ့လာပါ။',
        },
      },
    },
    {
      id: 'spec_cpa_finance',
      title: { en: 'CPA, Financial Modeling & Banking', my: 'CPA စာရင်းကိုင်နှင့် ဘဏ္ဍာရေးခွဲခြမ်းစိတ်ဖြာမှု' },
      subtitle: {
        en: 'ACCA/CFA exams (~60L fees) & corporate finance (~14 Lakhs/mo)',
        my: 'ACCA/CFA စာမေးပွဲ (သိန်း ၆၀ ခန့်) နှင့် ဘဏ္ဍာရေး (တစ်လ ၁၄ သိန်း)',
      },
      roleTitle: { en: 'Chartered Financial Analyst', my: 'လိုင်စင်ရ ဘဏ္ဍာရေးကျွမ်းကျင်ပညာရှင်' },
      district: 'finance_law',
      outfit: 'exec_suit',
      field: 'finance',
      accentColor: '#059669',
      upfrontCostMMK: 6_000_000,
      addedDebtMMK: 2_000_000,
      annualSalaryMMK: 16_800_000,
      annualExpensesMMK: 7_200_000,
      deltas: { skill: 18, passion: 7, balance: -8, stress: 13 },
      weeklyHours: 54,
      consequence: {
        pros: {
          en: [
            'Portable international credentials (ACCA/CFA) recognized across ASEAN, Middle East, and Europe.',
            'Deep personal finance mastery helps your own MMK net worth compound faster.',
          ],
          my: [
            'ACCA/CFA လက်မှတ်များသည် အာဆီယံ၊ အရှေ့အလယ်ပိုင်းနှင့် ဥရောပအထိ အသိအမှတ်ပြုခံရသည်။',
            'ငွေကြေးစီမံခန့်ခွဲမှု ကျွမ်းကျင်သဖြင့် ကိုယ်ပိုင်စုငွေကိုလည်း ပိုမိုတိုးပွားအောင် စီမံနိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Studying for professional exams after full workdays is grueling for 2-3 years.',
            'Quarter-end and audit seasons demand intense overtime.',
          ],
          my: [
            'နေ့ဘက်အလုပ်ဆင်းပြီး ညဘက် ACCA/CFA စာမေးပွဲဖြေရသည့် ၂-၃ နှစ်တာသည် အလွန်ပင်ပန်းသည်။',
            'စာရင်းပိတ်ရာသီများတွင် အချိန်ပိုအများအပြား ဆင်းရတတ်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Predictable upward career ladder and reliable bonuses, with seasonal crunch periods around fiscal closings.',
          my: 'ရာထူးတိုးလမ်းကြောင်း ရှင်းလင်းပြီး ဘောနပ်စ်ကောင်းသော်လည်း စာရင်းပိတ်ကာလများတွင် အလုပ်ပိတတ်သည်။',
        },
        actionableTip: {
          en: 'Combine accounting credentials with PowerBI/SQL automation—modern CFO teams prize analysts who automate reporting.',
          my: 'စာရင်းကိုင်လက်မှတ်နှင့်အတူ PowerBI/SQL ဒေတာကျွမ်းကျင်မှုကို တွဲဖက်ပါ—ခေတ်မီဘဏ္ဍာရေးအဖွဲ့များက အထူးလိုအပ်သည်။',
        },
      },
    },
    {
      id: 'spec_public_policy',
      title: { en: 'Public Policy, Civic Impact & NGO', my: 'ပြည်သူ့မူဝါဒနှင့် နိုင်ငံတကာဖွံ့ဖြိုးရေး NGO' },
      subtitle: {
        en: 'INGO / UN community programs (~13 Lakhs/mo, balanced 42h/wk)',
        my: 'INGO / UN ဖွံ့ဖြိုးရေးစီမံကိန်း (တစ်လ ၁၃ သိန်း၊ တစ်ပတ် ၄၂ နာရီ)',
      },
      roleTitle: { en: 'Policy & Program Specialist', my: 'မူဝါဒနှင့် စီမံကိန်းအထူးပြုပညာရှင်' },
      district: 'startup_civic',
      outfit: 'startup_founder',
      field: 'law',
      accentColor: '#d97706',
      upfrontCostMMK: 1_200_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 15_600_000,
      annualExpensesMMK: 6_600_000,
      deltas: { skill: 15, passion: 15, balance: 8, stress: 5 },
      weeklyHours: 42,
      consequence: {
        pros: {
          en: [
            'High sense of meaning and strong work-life balance with international NGO benefits.',
            'Builds cross-sector diplomacy and project management skills.',
          ],
          my: [
            'လူမှုအကျိုးပြု စိတ်ကျေနပ်မှုမြင့်မားပြီး နိုင်ငံတကာ NGO အကျိုးခံစားခွင့်နှင့် ဘဝဟန်ချက် ကောင်းမွန်သည်။',
            'ကဏ္ဍစုံညှိနှိုင်းရေးနှင့် စီမံကိန်းစီမံခန့်ခွဲမှု စွမ်းရည်များ တိုးတက်စေသည်။',
          ],
        },
        cons: {
          en: [
            'Project contracts depend on donor funding cycles, creating periodic renewal uncertainty.',
            'Lower long-term wealth accumulation compared to corporate finance or tech.',
          ],
          my: [
            'အလှူရှင်ရန်ပုံငွေ သက်တမ်းပေါ်မူတည်၍ စာချုပ်သက်တမ်းတိုးရန် မသေချာမှုများ ရှိတတ်သည်။',
            'ဘဏ္ဍာရေး သို့မဟုတ် နည်းပညာကဏ္ဍများထက် ရေရှည်ပိုင်ဆိုင်မှု စုဆောင်းနိုင်နှုန်း နည်းသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Meaningful fieldwork and respectful 42-hour weeks, balanced against slower salary compounding.',
          my: 'အဓိပ္ပာယ်ရှိသော ကွင်းဆင်းလုပ်ငန်းနှင့် တစ်ပတ် ၄၂ နာရီ သင့်တင့်သောအချိန်ရှိသော်လည်း လစာတိုးနှုန်း နှေးသည်။',
        },
        actionableTip: {
          en: 'Build quantitative Monitoring & Evaluation (M&E) data skills so you can transition cleanly between UN agencies, foundations, and private ESG roles.',
          my: 'စီမံကိန်းစောင့်ကြည့်အကဲဖြတ်ရေး (M&E) ဒေတာပညာကို ကျွမ်းကျင်အောင်လုပ်ပါ—UN၊ ဖောင်ဒေးရှင်းနှင့် ပုဂ္ဂလိက ESG ရာထူးများသို့ ကူးပြောင်းနိုင်သည်။',
        },
      },
    },
  ],
  creative_trades: [
    {
      id: 'spec_solar_electrical',
      title: { en: 'Licensed Solar & Electrical Master', my: 'လိုင်စင်ရ ဆိုလာနှင့် လျှပ်စစ်အင်ဂျင်နီယာ' },
      subtitle: {
        en: 'Booming Myanmar solar & inverter setups (~14 Lakhs/mo, 0 debt)',
        my: 'ဝယ်လိုအားမြင့် ဆိုလာနှင့် အင်ဗာတာလုပ်ငန်း (တစ်လ ၁၄ သိန်း၊ ကြွေးကင်း)',
      },
      roleTitle: { en: 'Licensed Solar & Electrical Tech', my: 'လိုင်စင်ရ ဆိုလာနှင့် လျှပ်စစ်ပညာရှင်' },
      district: 'trades_yard',
      outfit: 'hard_hat',
      field: 'trades',
      accentColor: '#ea580c',
      upfrontCostMMK: 2_500_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 16_800_000,
      annualExpensesMMK: 6_600_000,
      deltas: { skill: 19, passion: 10, balance: 4, stress: 8 },
      weeklyHours: 46,
      consequence: {
        pros: {
          en: [
            'AI-resilient physical trade in massive demand across Myanmar and ASEAN energy transition.',
            'Zero heavy university debt plus clear path to owning your own contracting crew.',
          ],
          my: [
            'AI အစားထိုးမရသော လက်တွေ့ပညာဖြစ်ပြီး မြန်မာနှင့် အာဆီယံ စွမ်းအင်အကူးအပြောင်းတွင် ဝယ်လိုအားအလွန်မြင့်သည်။',
            'တက္ကသိုလ်ကြွေးမြီမရှိဘဲ ကိုယ်ပိုင်ကန်ထရိုက်အဖွဲ့ တည်ထောင်နိုင်သည့် လမ်းကြောင်းရှင်းလင်းသည်။',
          ],
        },
        cons: {
          en: [
            'Outdoor heat, rooftop installations, and electrical safety risks demand strict discipline.',
            'Income slows if you rely purely on your own physical labor without hiring apprentices later.',
          ],
          my: [
            'နေပူထဲ ခေါင်မိုးပေါ်တပ်ဆင်ရခြင်းနှင့် လျှပ်စစ်အန္တရာယ်ကာကွယ်ရေး စည်းကမ်းတင်းကျပ်စွာ လိုက်နာရသည်။',
            'နောင်တွင် အဖွဲ့သားမငှားဘဲ ကိုယ်တိုင်ချည်းလုပ်ပါက ဝင်ငွေတိုးနှုန်း ကန့်သတ်ချက်ရှိနိုင်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Active, hands-on days seeing real solar arrays power homes and factories—strong MMK cash flow with tangible pride.',
          my: 'အိမ်များနှင့် စက်ရုံများသို့ ဆိုလာမီးပေးနိုင်သည့် လက်တွေ့အလုပ်ဖြင့် ဝင်ငွေကောင်းပြီး ဂုဏ်ယူစရာကောင်းသည်။',
        },
        actionableTip: {
          en: 'Master battery-inverter sizing and safety documentation; reliable warranty service wins lucrative commercial factory contracts.',
          my: 'ဘက်ထရီ-အင်ဗာတာ တွက်ချက်မှုနှင့် ဘေးကင်းရေးစံနှုန်းများကို ကျွမ်းကျင်ပါ—အာမခံဝန်ဆောင်မှုကောင်းပါက စက်ရုံစီမံကိန်းကြီးများ ရရှိမည်။',
        },
      },
    },
    {
      id: 'spec_pilot_culinary',
      title: { en: 'Commercial Pilot / Executive Culinary', my: 'လေယာဉ်မှူး သို့မဟုတ် အမှုဆောင်စားဖိုမှူး' },
      subtitle: {
        en: 'Flight/culinary academy (45M loan), high ~22 Lakhs/mo starting pay',
        my: 'လေကြောင်း/စားဖိုမှူးသင်တန်း (သိန်း ၄၅၀ ချေးငွေ) — တစ်လ ၂၂ သိန်းခန့်',
      },
      roleTitle: { en: 'First Officer / Sous Chef', my: 'တွဲဖက်လေယာဉ်မှူး / အကြီးတန်းစားဖိုမှူး' },
      district: 'trades_yard',
      outfit: 'chef_toque',
      field: 'trades',
      accentColor: '#e11d48',
      upfrontCostMMK: 25_000_000,
      addedDebtMMK: 45_000_000,
      annualSalaryMMK: 26_400_000,
      annualExpensesMMK: 10_800_000,
      deltas: { skill: 20, passion: 14, balance: -8, stress: 13 },
      weeklyHours: 54,
      consequence: {
        pros: {
          en: [
            'High-craft identity with strong international hospitality or aviation airline compensation.',
            'Every day feels kinetic and sensory—never trapped in a silent cubicle.',
          ],
          my: [
            'နိုင်ငံတကာ ဟိုတယ်ကြီးများ သို့မဟုတ် လေကြောင်းလိုင်းများတွင် လစာမြင့်မားသော အထူးကျွမ်းကျင်မှု ဖြစ်သည်။',
            'ရုံးခန်းထဲ ပိတ်မနေဘဲ တက်ကြွလှုပ်ရှားရသော နေ့ရက်များကို ပိုင်ဆိုင်ရသည်။',
          ],
        },
        cons: {
          en: [
            'Irregular holidays, weekends, and time-zone/kitchen heat stress strain social routines.',
            'Aviation training debt or restaurant startup margins can be steep.',
          ],
          my: [
            'ပိတ်ရက်နှင့် ပွဲတော်ရက်များတွင် အလုပ်ဆင်းရသဖြင့် မိသားစုအချိန် ညှိယူရခက်တတ်သည်။',
            'လေကြောင်းသင်တန်းကြေး သို့မဟုတ် စားသောက်ဆိုင်လုပ်ငန်း ရင်းနှီးမြှုပ်နှံမှု များပြားသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Thrilling mastery and global mobility, paired with intense peak-service adrenaline and missed holiday dinners.',
          my: 'စိတ်လှုပ်ရှားဖွယ် ကျွမ်းကျင်မှုနှင့် ကမ္ဘာအနှံ့သွားလာခွင့် ရသော်လည်း ပွဲတော်ရက်များတွင် အလုပ်ရှုပ်ရသည်။',
        },
        actionableTip: {
          en: 'Check medical fitness requirements (aviation) or work 6 months in a real commercial kitchen before borrowing for expensive academies.',
          my: 'သင်တန်းကြေးကြီးများ မချေးမီ လေကြောင်းကျန်းမာရေးစစ်ဆေးချက် သို့မဟုတ် စားသောက်ဆိုင်မီးဖိုချောင်တွင် ၆ လ လက်တွေ့ဝင်လုပ်ကြည့်ပါ။',
        },
      },
    },
    {
      id: 'spec_ux_arch_media',
      title: { en: 'UX Product Design, Architecture & Media', my: 'UX ဒီဇိုင်း၊ ဗိသုကာနှင့် ဖန်တီးမှုမီဒီယာ' },
      subtitle: {
        en: 'UX design, architecture or media studio (~12 Lakhs/mo + freelance)',
        my: 'UX ဒီဇိုင်း၊ ဗိသုကာ သို့မဟုတ် မီဒီယာ (တစ်လ ၁၂ သိန်းခန့်)',
      },
      roleTitle: { en: 'Product Designer & Studio Creative', my: 'UX ဒီဇိုင်နာနှင့် စတူဒီယိုဖန်တီးသူ' },
      district: 'creative_studios',
      outfit: 'studio_beret',
      field: 'creative',
      accentColor: '#9333ea',
      upfrontCostMMK: 2_500_000,
      addedDebtMMK: 0,
      annualSalaryMMK: 14_400_000,
      annualExpensesMMK: 6_600_000,
      deltas: { skill: 17, passion: 16, balance: 5, stress: 8 },
      weeklyHours: 45,
      consequence: {
        pros: {
          en: [
            'High creative satisfaction combining visual storytelling with commercial tech/real-estate budgets.',
            'Strong remote freelance upside for regional agencies and global startups.',
          ],
          my: [
            'အနုပညာဖန်တီးမှုကို နည်းပညာနှင့် စီးပွားရေးဘတ်ဂျက်များနှင့် ပေါင်းစပ်နိုင်၍ စိတ်ကျေနပ်မှုမြင့်မားသည်။',
            'ပြည်ပအေဂျင်စီများနှင့် Startup များအတွက် Remote Freelance ဝင်ငွေကောင်းမွန်သည်။',
          ],
        },
        cons: {
          en: [
            'Subjective client revisions and AI-generated design tools squeeze generic junior work.',
            'You must constantly market your taste, systems thinking, and user research.',
          ],
          my: [
            'ဖောက်သည်စိတ်ကြိုက် အကြိမ်ကြိမ်ပြင်ဆင်ရခြင်းနှင့် AI ဒီဇိုင်းကိရိယာများကြောင့် သာမန်အဆင့်အလုပ်များ ပြိုင်ဆိုင်မှုများသည်။',
            'ကိုယ်ပိုင်လက်ရာစတိုင်နှင့် အသုံးပြုသူသုတေသနစွမ်းရည်ကို အမြဲတိုးတက်အောင် ပြသနေရသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Vibrant studio culture and flexible hours, requiring resilience against creative criticism and feast-or-famine client cycles.',
          my: 'တက်ကြွသော စတူဒီယိုပတ်ဝန်းကျင်နှင့် လွတ်လပ်သောအချိန်ရှိသော်လည်း ဝေဖန်မှုခံနိုင်ရည်နှင့် ဖောက်သည်ရှာဖွေနိုင်စွမ်း လိုအပ်သည်။',
        },
        actionableTip: {
          en: 'Document measurable business outcomes in your case studies (e.g., "cut checkout drop-off by 22%")—strategy-led designers stay indispensable.',
          my: 'လက်ရာပြခန်းတွင် အလှအပသာမက စီးပွားရေးအကျိုးရလဒ် (ဥပမာ - အရောင်း ၂၂% တက်စေခဲ့သည်) ကို ထည့်သွင်းဖော်ပြပါ။',
        },
      },
    },
  ],
};

export function getGatesForStage(
  stageIndex: number,
  state: TimelineState,
  stage2TrackOverride?: 'stem_med' | 'biz_law' | 'creative_trades' | 'science_tech'
): ChoiceGate[] {
  if (stageIndex === 0) return STAGE_0_HIGH_SCHOOL_GATES;
  if (stageIndex === 1) return STAGE_1_POSTGRAD_GATES;

  if (stageIndex === 2) {
    if (stage2TrackOverride && STAGE_2_TRACKS[stage2TrackOverride]) {
      return STAGE_2_TRACKS[stage2TrackOverride];
    }
    if (state.currentField === 'medicine') return STAGE_2_TRACKS.stem_med;
    if (state.currentField === 'finance' || state.currentField === 'law') return STAGE_2_TRACKS.biz_law;
    if (state.currentField === 'creative' || state.currentField === 'trades') return STAGE_2_TRACKS.creative_trades;
    return STAGE_2_TRACKS.science_tech;
  }

  // Scale base salaries dynamically from realistic Myanmar monthly baselines (12 Lakhs/mo floor)
  const baseSalary = Math.max(14_400_000, state.annualSalaryMMK || 15_600_000);
  const skillBonus = 1 + Math.max(0, state.skill - 50) * 0.006;

  // Stage 3 (Age 27 -> 33): Early-Career Hub & Compensation Trade-Offs
  if (stageIndex === 3) {
    return [
      {
        id: 'early_metro_hub',
        title: { en: 'Major Metro Hub (High Pay & Cost)', my: 'မြို့ကြီးဗဟိုချက် (လစာမြင့်၊ စရိတ်မြင့်)' },
        subtitle: {
          en: 'Yangon CBD / Bangkok / Singapore: +70% pay, steep rent & 58h/wk',
          my: 'ရန်ကုန်ဗဟို / ဘန်ကောက် / စင်ကာပူ — လစာ ၇၀% တက်၊ အိမ်လခမြင့်',
        },
        roleTitle: { en: `Senior ${state.currentRoleEn}`, my: `အကြီးတန်း ${state.currentRoleMy}` },
        district: state.currentField === 'medicine' ? 'medical_plaza' : state.currentField === 'tech' ? 'tech_campus' : 'finance_law',
        outfit: state.currentOutfit === 'student' || state.currentOutfit === 'grad_cap' ? 'exec_suit' : state.currentOutfit,
        field: state.currentField,
        accentColor: '#2563eb',
        upfrontCostMMK: 6_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.7 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.96),
        deltas: { skill: 14, passion: 4, balance: -12, stress: 15 },
        weeklyHours: 58,
        consequence: {
          pros: {
            en: [
              'Fastest early-career promotion velocity, prestigious client exposure, and high gross MMK earnings.',
              'Dense professional network accelerates future leadership or consulting options.',
            ],
            my: [
              'ရာထူးတိုးနှုန်း အမြန်ဆုံးဖြစ်ပြီး ဖောက်သည်ကြီးများနှင့် အတွေ့အကြုံကောင်းများ ရရှိသည်။',
              'ပညာရှင်ကွန်ရက် ကျယ်ပြန့်လာပြီး အနာဂတ်ခေါင်းဆောင်မှုအတွက် အားသာချက်ဖြစ်စေသည်။',
            ],
          },
          cons: {
            en: [
              'High urban rent, commuting, and lifestyle inflation eat up more than half your paycheck.',
              '58-hour weeks erode sleep, fitness, and family connection.',
            ],
            my: [
              'မြို့ကြီးအိမ်လခ၊ သွားလာစရိတ်နှင့် နေထိုင်မှုစရိတ်များက လစာတစ်ဝက်ကျော်ကို စားသွားတတ်သည်။',
              'တစ်ပတ် ၅၈ နာရီ အလုပ်လုပ်ရသဖြင့် အိပ်ချိန်၊ ကျန်းမာရေးနှင့် မိသားစုအချိန် လျော့နည်းသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'Electric city ambition and rapid resume growth, traded for crowded commutes and high living overhead.',
            my: 'မြို့ကြီး၏ အခွင့်အလမ်းနှင့် ရာထူးတိုးမြန်ဆန်မှုအတွက် ယာဉ်ကြောပိတ်ဆို့မှုနှင့် ကုန်ကျစရိတ်မြင့်မားမှုကို ပေးဆပ်ရသည်။',
          },
          actionableTip: {
            en: 'Keep your apartment rent under 25% of net take-home pay so your metro raise actually converts into net worth instead of rent receipts.',
            my: 'အိမ်လခကို အသားတင်လစာ၏ ၂၅% အောက်တွင် ထိန်းထားပါ—သို့မှသာ လစာတိုးငွေသည် ပိုင်ဆိုင်မှုအဖြစ် တကယ်ကျန်ရှိမည်။',
          },
        },
      },
      {
        id: 'early_startup_equity',
        title: { en: 'High-Risk Startup + Equity Bet', my: 'စွန့်စားမှုမြင့် Startup + ရှယ်ယာအခွင့်အလမ်း' },
        subtitle: {
          en: 'Join or co-found a startup: lower cash pay, equity upside, 60h/wk',
          my: 'အခြေခံလစာလျှော့ယူပြီး ရှယ်ယာပိုင်ဆိုင်မှုဖြင့် Startup တည်ထောင်ခြင်း',
        },
        roleTitle: { en: 'Founding Lead / Venture Builder', my: 'Startup ဦးဆောင်တည်ထောင်သူ' },
        district: 'startup_civic',
        outfit: 'startup_founder',
        field: 'entrepreneurship',
        accentColor: '#d97706',
        upfrontCostMMK: 10_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.15 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.56),
        deltas: { skill: 18, passion: 14, balance: -10, stress: 16 },
        weeklyHours: 60,
        consequence: {
          pros: {
            en: [
              'Wear five hats at once—gaining 5 years of leadership, sales, and product grit in 2 years.',
              'If the venture scales, equity and revenue share can leapfrog traditional salary ladders.',
            ],
            my: [
              'တာဝန်မျိုးစုံကို တပြိုင်တည်းထမ်းဆောင်ရသဖြင့် ၂ နှစ်အတွင်း ၅ နှစ်စာ အတွေ့အကြုံ ရရှိသည်။',
              'လုပ်ငန်းအောင်မြင်ပါက ရှယ်ယာတန်ဖိုးသည် သာမန်လစာထက် အဆပေါင်းများစွာ ကျော်တက်နိုင်သည်။',
            ],
          },
          cons: {
            en: [
              'Over 70% of early startups stall or pivot—equity can end up worth zero MMK.',
              'Cash-flow stress and blurry work boundaries test personal resilience.',
            ],
            my: [
              'Startup ၇၀% ကျော်သည် ရပ်တန့် သို့မဟုတ် ပြောင်းလဲရတတ်ပြီး ရှယ်ယာတန်ဖိုး သုညဖြစ်နိုင်သည်။',
              'ငွေကြေးလည်ပတ်မှုဖိအားနှင့် အလုပ်ချိန်မမှန်မှုကြောင့် စိတ်ဖိစီးမှုများသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'High adrenaline, true ownership, and late-night whiteboard breakthroughs—without the cushion of a corporate safety net.',
            my: 'ကိုယ်ပိုင်ဖန်တီးခွင့်နှင့် စိတ်လှုပ်ရှားမှု မြင့်မားသော်လည်း ကုမ္ပဏီကြီးများကဲ့သို့ လုံခြုံမှုမရှိပါ။',
          },
          actionableTip: {
            en: 'Keep at least 6 months of emergency living expenses in liquid MMK savings before taking a below-market equity role.',
            my: 'လစာလျှော့ပြီး ရှယ်ယာယူမည့် Startup မဝင်မီ အနည်းဆုံး ၆ လစာ အရေးပေါ်သုံးငွေ ကျပ်ငွေစုဆောင်းထားပါ။',
          },
        },
      },
      {
        id: 'early_balanced_remote',
        title: { en: 'Balanced Local / Remote Career', my: 'ဟန်ချက်ညီ ပြည်တွင်း / Remote အလုပ်' },
        subtitle: {
          en: 'Steady pay, low Myanmar living cost, calm 40h/wk & fast savings',
          my: 'တည်ငြိမ်လစာ၊ ပြည်တွင်းနေထိုင်စရိတ်သက်သာပြီး တစ်ပတ် ၄၀ နာရီ',
        },
        roleTitle: { en: `Specialist · ${state.currentRoleEn}`, my: `အထူးပြု · ${state.currentRoleMy}` },
        district: state.currentDistrict === 'high_school_quad' ? 'university_campus' : state.currentDistrict,
        outfit: state.currentOutfit,
        field: state.currentField,
        accentColor: '#059669',
        upfrontCostMMK: 1_200_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.32 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.44),
        deltas: { skill: 10, passion: 6, balance: 12, stress: -8 },
        weeklyHours: 40,
        consequence: {
          pros: {
            en: [
              'High savings rate: lower local living costs often beat metro hubs in actual net MMK saved per year.',
              'Protects physical health, relationships, and time for side learning.',
            ],
            my: [
              'နေထိုင်စရိတ်သက်သာသဖြင့် တစ်နှစ်စုငွေပမာဏသည် မြို့ကြီးလစာမြင့်သူများထက်ပင် ပိုများနိုင်သည်။',
              'ကျန်းမာရေး၊ မိသားစုဆက်ဆံရေးနှင့် ကိုယ်ပိုင်လေ့လာချိန်များကို ကောင်းစွာထိန်းသိမ်းနိုင်သည်။',
            ],
          },
          cons: {
            en: [
              'Slower visibility for executive promotions unless you actively publish or network online.',
              'Remote isolation can dull mentorship if you do not seek peer communities.',
            ],
            my: [
              'အွန်လိုင်းကွန်ရက်နှင့် လက်ရာများ တက်ကြွစွာ မပြသပါက အကြီးတန်းရာထူးတိုးနှုန်း နှေးနိုင်သည်။',
              'အိမ်မှအလုပ်လုပ်ခြင်းကြောင့် လုပ်ဖော်ကိုင်ဖက် အထီးကျန်မှု ဖြစ်တတ်သည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'Calm, sustainable 40-hour rhythm with steady compounding wealth—trading corporate spotlight for daily peace.',
            my: 'တစ်ပတ် ၄၀ နာရီ အေးချမ်းတည်ငြိမ်စွာ ငွေစုနိုင်ပြီး နေ့စဉ်ဘဝငြိမ်းချမ်းမှုကို ရွေးချယ်ခြင်းဖြစ်သည်။',
          },
          actionableTip: {
            en: 'Automate investing 30% of each paycheck on payday—quiet consistency beats flashy high-expense salaries over 10 years.',
            my: 'လစာထုတ်တိုင်း ၃၀% ကို အလိုအလျောက်စုဆောင်းရင်းနှီးမြှုပ်နှံပါ—၁၀ နှစ်အတွင်း စရိတ်ကြီးလစာမြင့်သူများထက် ပိုကြွယ်ဝနိုင်သည်။',
          },
        },
      },
    ];
  }

  // Stage 4 (Age 33 -> 41): Mid-Career Realities (Exec Management vs. Principal Craft vs. 30s Career Pivot)
  if (stageIndex === 4) {
    return [
      {
        id: 'mid_exec_management',
        title: { en: 'Executive Management & P&L Lead', my: 'အမှုဆောင်စီမံခန့်ခွဲမှုနှင့် ဌာနမှူး' },
        subtitle: {
          en: 'Manage 40+ people, budgets, and board strategy—top MMK package with heavy political load',
          my: 'ဝန်ထမ်း ၄၀ ကျော်နှင့် ဘတ်ဂျက်ဦးဆောင်ခြင်း — အမြင့်ဆုံးလစာနှင့် စီမံခန့်ခွဲမှုဖိအား',
        },
        roleTitle: { en: 'Director / VP of Operations', my: 'ဒါရိုက်တာ / အမှုဆောင်အရာရှိ' },
        district: 'finance_law',
        outfit: 'exec_suit',
        field: state.currentField,
        accentColor: '#1d4ed8',
        upfrontCostMMK: 5_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.55 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.68),
        deltas: { skill: 11, passion: -2, balance: -12, stress: 16 },
        weeklyHours: 58,
        consequence: {
          pros: {
            en: [
              'Substantial MMK salary, executive bonuses, and organizational decision-making power.',
              'Develops people leadership and budget mastery transferable to any boardroom.',
            ],
            my: [
              'လစာ၊ အမှုဆောင်ဘောနပ်စ်နှင့် အဖွဲ့အစည်းဆိုင်ရာ ဆုံးဖြတ်ပိုင်ခွင့် ကြီးမားစွာရရှိသည်။',
              'လူ့စွမ်းအားစီမံခန့်ခွဲမှုနှင့် ဘတ်ဂျက်ပညာသည် လုပ်ငန်းတိုင်းတွင် အသုံးဝင်သည်။',
            ],
          },
          cons: {
            en: [
              'You spend 80% of your week in meetings, conflict resolution, and spreadsheets—far from hands-on craft.',
              'High responsibility for layoffs, targets, and stakeholder politics.',
            ],
            my: [
              'တစ်ပတ်၏ ၈၀% သည် အစည်းအဝေးများနှင့် ဝန်ထမ်းပြဿနာဖြေရှင်းရခြင်းဖြစ်ပြီး မူလလက်တွေ့ပညာနှင့် ဝေးကွာသွားသည်။',
              'ရောင်းအားပစ်မှတ်နှင့် အဖွဲ့အစည်းနိုင်ငံရေးဖိအား ကြီးမားသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'Your calendar belongs to your team and shareholders; financial comfort rises while creative solitude shrinks.',
            my: 'ငွေကြေးပြည့်စုံမှု တိုးတက်လာသော်လည်း သင့်အချိန်ဇယားသည် အဖွဲ့သားများနှင့် အစည်းအဝေးများအတွက်သာ ဖြစ်သွားသည်။',
          },
          actionableTip: {
            en: 'Take management only if you genuinely enjoy growing other people—never solely for the pay bump if you hate meetings.',
            my: 'လစာတိုးရုံသက်သက်ဖြင့် မန်နေဂျာမလုပ်ပါနှင့်—အခြားသူများကို ဦးဆောင်မြေတောင်မြှောက်ပေးရသည်ကို တကယ်နှစ်သက်မှ ရွေးချယ်ပါ။',
          },
        },
      },
      {
        id: 'mid_principal_specialist',
        title: { en: 'Principal Specialist & Master Craft', my: 'အကြီးတန်း အထူးကျွမ်းကျင်ပညာရှင်' },
        subtitle: {
          en: 'Stay hands-on as Senior Surgeon, Principal AI Architect, Master Electrician, or Creative Director',
          my: 'အထူးကုဆရာဝန်ကြီး၊ Principal AI ပညာရှင် သို့မဟုတ် ဝါရင့်လက်ရာရှင်အဖြစ် နက်နက်ရှိုင်းရှိုင်း ဆက်လုပ်ခြင်း',
        },
        roleTitle: { en: 'Principal Domain Specialist', my: 'အကြီးတန်း အထူးကျွမ်းကျင်ပညာရှင်' },
        district:
          state.currentField === 'medicine'
            ? 'medical_plaza'
            : state.currentField === 'tech'
              ? 'tech_campus'
              : state.currentField === 'science'
                ? 'science_observatory'
                : state.currentField === 'trades'
                  ? 'trades_yard'
                  : 'creative_studios',
        outfit:
          state.currentField === 'medicine'
            ? 'white_coat'
            : state.currentField === 'tech'
              ? 'tech_hoodie'
              : state.currentField === 'trades'
                ? 'hard_hat'
                : state.currentField === 'science'
                  ? 'lab_coat'
                  : state.currentOutfit,
        field: state.currentField,
        accentColor: '#0d9488',
        upfrontCostMMK: 4_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.4 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.56),
        deltas: { skill: 16, passion: 10, balance: 6, stress: -2 },
        weeklyHours: 46,
        consequence: {
          pros: {
            en: [
              'Deep mastery commands top consulting fees and peer respect without endless HR meetings.',
              'High autonomy and sustainable long-term career satisfaction.',
            ],
            my: [
              'HR အစည်းအဝေးများ မလုပ်ရဘဲ နက်နဲသောကျွမ်းကျင်မှုဖြင့် ဝင်ငွေကောင်းနှင့် လေးစားမှု ရရှိသည်။',
              'ကိုယ်ပိုင်လုပ်ပိုင်ခွင့်နှင့် ရေရှည်အလုပ်အကိုင် စိတ်ကျေနပ်မှု မြင့်မားသည်။',
            ],
          },
          cons: {
            en: [
              'Fewer org-chart slots at the Principal tier; you must remain visibly ahead of industry shifts.',
              'Requires defending your focus time against administrative creep.',
            ],
            my: [
              'Principal အဆင့် ရာထူးနေရာ နည်းပါးသဖြင့် ခေတ်ရေစီးကြောင်းထက် အမြဲရှေ့ရောက်နေရန် လိုသည်။',
              'စီမံခန့်ခွဲမှုအလုပ်များ မဝင်လာအောင် ကိုယ်ပိုင်အာရုံစူးစိုက်ချိန်ကို ကာကွယ်နေရသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'You solve the hardest, most interesting problems in your field while leaving office politics behind at 5:30 PM.',
            my: 'နယ်ပယ်ထဲမှ အခက်ခဲဆုံးနှင့် စိတ်ဝင်စားဖွယ်အကောင်းဆုံး ပြဿနာများကို ဖြေရှင်းရင်း ရုံးတွင်းနိုင်ငံရေးနှင့် ကင်းဝေးသည်။',
          },
          actionableTip: {
            en: 'Write internal playbooks, publish technical articles, or speak at industry forums—visible specialists set their own rates.',
            my: 'ပညာရပ်ဆိုင်ရာ ဆောင်းပါးများရေးသားခြင်း သို့မဟုတ် ဟောပြောပွဲများတွင် မျှဝေခြင်းဖြင့် သင့်ကျွမ်းကျင်မှုကို လူသိများအောင် တည်ဆောက်ပါ။',
          },
        },
      },
      {
        id: 'mid_30s_pivot',
        title: { en: '30s Career Pivot & Independent Practice', my: 'အသက် ၃၀ ကျော် အလုပ်ပြောင်း / ကိုယ်ပိုင်လုပ်ငန်း' },
        subtitle: {
          en: 'Reinvention in your 30s: open a clinic, studio, contracting firm, or pivot into a new field',
          my: 'ကိုယ်ပိုင်ဆေးခန်း၊ စတူဒီယို၊ ကန်ထရိုက်လုပ်ငန်း ဖွင့်လှစ်ခြင်း သို့မဟုတ် ဝါသနာပါရာနယ်ပယ်သို့ ပြောင်းလဲခြင်း',
        },
        roleTitle: { en: 'Independent Practice Founder', my: 'ကိုယ်ပိုင်လုပ်ငန်း / ပညာရှင်ရုံး တည်ထောင်သူ' },
        district: 'startup_civic',
        outfit: 'startup_founder',
        field: 'entrepreneurship',
        accentColor: '#ea580c',
        upfrontCostMMK: 25_000_000,
        addedDebtMMK: 10_000_000,
        annualSalaryMMK: Math.round(baseSalary * 1.32 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.52),
        deltas: { skill: 14, passion: 18, balance: 2, stress: 10 },
        weeklyHours: 50,
        consequence: {
          pros: {
            en: [
              'Proves you are never trapped by a decision made at age 19—reignites passion and autonomy.',
              'Owning your own practice or small business builds sellable equity and client loyalty.',
            ],
            my: [
              'အသက် ၁၉ နှစ်က ရွေးချယ်မှုထဲတွင် ပိတ်မိမနေဘဲ ဘဝကို ပြန်လည်တီထွင်နိုင်ကြောင်း သက်သေပြသည်။',
              'ကိုယ်ပိုင်လုပ်ငန်းပိုင်ဆိုင်မှုသည် ရေရှည်တန်ဖိုးနှင့် ဖောက်သည်ယုံကြည်မှုကို တည်ဆောက်ပေးသည်။',
            ],
          },
          cons: {
            en: [
              'Upfront setup capital (18M MMK) and an 18-month revenue dip test family finances.',
              'You handle marketing, taxes, and customer retention yourself.',
            ],
            my: [
              'ကနဦးရင်းနှီးငွေ (သိန်း ၁၈၀) နှင့် ပထမ ၁၈ လ ဝင်ငွေအတက်အကျကြောင့် မိသားစုငွေကြေး ချိန်ညှိရသည်။',
              'စျေးကွက်ရှာဖွေရေး၊ အခွန်နှင့် ဖောက်သည်ထိန်းသိမ်းရေးအားလုံးကို ကိုယ်တိုင်စီမံရသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'Scary first year followed by deep personal pride—you answer to clients you choose rather than a boss.',
            my: 'ပထမနှစ်တွင် စိုးရိမ်မှုများသော်လည်း နောက်ပိုင်းတွင် အထက်လူကြီးမရှိဘဲ ကိုယ်ရွေးချယ်သောဖောက်သည်များနှင့် လွတ်လပ်စွာ လုပ်ကိုင်ရသည်။',
          },
          actionableTip: {
            en: 'Validate your first 3 paying clients on weekends before resigning your day job—a bridge pivot cuts failure risk by 70%.',
            my: 'လက်ရှိအလုပ်မှ မထွက်မီ ပိတ်ရက်များတွင် ငွေပေးချေမည့် ပထမဆုံးဖောက်သည် ၃ ဦးကို အရင်ရှာဖွေစမ်းသပ်ပါ။',
          },
        },
      },
    ];
  }

  // Stage 5 (Age 41 -> 52): AI Era, Industry Shifts, Burnout vs. Sustainability
  if (stageIndex === 5) {
    return [
      {
        id: 'late_ai_transform',
        title: { en: 'Lead AI-Augmented Industry Shift', my: 'AI ခေတ် လုပ်ငန်းအသွင်ကူးပြောင်းမှု ဦးဆောင်ခြင်း' },
        subtitle: {
          en: 'Retrain aggressively to fuse AI workflows into your industry—high upside, intense pace',
          my: 'မိမိနယ်ပယ်တွင် AI နည်းပညာပေါင်းစပ်၍ ဦးဆောင်ခြင်း — ဝင်ငွေအမြင့်ဆုံးနှင့် ပြင်းထန်သောအရှိန်',
        },
        roleTitle: { en: 'AI Transformation Partner', my: 'AI အသွင်ကူးပြောင်းရေး ဦးဆောင်ပညာရှင်' },
        district: 'tech_campus',
        outfit: 'tech_hoodie',
        field: state.currentField,
        accentColor: '#0284c7',
        upfrontCostMMK: 7_500_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.48 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.58),
        deltas: { skill: 16, passion: 8, balance: -8, stress: 12 },
        weeklyHours: 54,
        consequence: {
          pros: {
            en: [
              'Insulates your career from automation disruption and puts you in the top decile of earners.',
              'Combines 20 years of domain wisdom with modern AI leverage.',
            ],
            my: [
              'AI အလိုအလျောက်စနစ်ကြောင့် အလုပ်ပြုတ်မည့်အန္တရာယ်မှ ကာကွယ်ပေးပြီး ထိပ်တန်းဝင်ငွေရှင် ဖြစ်စေသည်။',
              'နှစ် ၂၀ အတွေ့အကြုံနှင့် ခေတ်မီ AI စွမ်းအားကို ပေါင်းစပ်အသုံးချနိုင်သည်။',
            ],
          },
          cons: {
            en: [
              'Constant tool churn and executive change-management fatigue at age 45+.',
              'Risk of burnout if stress is already above 70.',
            ],
            my: [
              'အသက် ၄၅ ကျော်တွင် နည်းပညာအသစ်များနှင့် အဖွဲ့အစည်းပြောင်းလဲမှုကို အဆက်မပြတ် လိုက်မီအောင် လုပ်ရသဖြင့် ပင်ပန်းနိုင်သည်။',
              'စိတ်ဖိစီးမှု ၇၀ ကျော်နေပြီးဖြစ်ပါက Burnout ဖြစ်နိုင်ခြေ မြင့်မားသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'Peak earning years supercharged by modern tools, requiring deliberate health routines to prevent midlife exhaustion.',
            my: 'ဝင်ငွေအမြင့်ဆုံးနှစ်များကို ပိုင်ဆိုင်ရသော်လည်း အလယ်အလတ်အရွယ် ကျန်းမာရေးမထိခိုက်စေရန် အထူးဂရုစိုက်ရသည်။',
          },
          actionableTip: {
            en: 'Schedule non-negotiable exercise and annual health checkups—your physical stamina is your highest-yielding asset in your 40s.',
            my: 'လေ့ကျင့်ခန်းနှင့် နှစ်စဉ်ကျန်းမာရေးစစ်ဆေးမှုကို မပျက်မကွက်လုပ်ပါ—အသက် ၄၀ ကျော်တွင် ကျန်းမာရေးသည် တန်ဖိုးအရှိဆုံးရင်းနှီးမြှုပ်နှံမှုဖြစ်သည်။',
          },
        },
      },
      {
        id: 'late_sustainable_balance',
        title: { en: 'Sustainable Rhythm & Health First', my: 'ရေရှည်တည်တံ့သော ဟန်ချက်နှင့် ကျန်းမာရေး' },
        subtitle: {
          en: 'Beat burnout: hold a respected 38-hr role, focus on family, health, and steady compounding',
          my: 'စိတ်ပင်ပန်းမှုကို ရှောင်ရှားပြီး တစ်ပတ် ၃၈ နာရီဖြင့် မိသားစု၊ ကျန်းမာရေးနှင့် စုငွေကို ထိန်းသိမ်းခြင်း',
        },
        roleTitle: { en: 'Senior Advisor (Balanced Track)', my: 'ဝါရင့်အကြံပေး (ဟန်ချက်ညီလမ်းကြောင်း)' },
        district: 'science_observatory',
        outfit: state.currentOutfit,
        field: state.currentField,
        accentColor: '#059669',
        upfrontCostMMK: 2_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.12),
        annualExpensesMMK: Math.round(baseSalary * 0.45),
        deltas: { skill: 6, passion: 8, balance: 18, stress: -18 },
        weeklyHours: 38,
        consequence: {
          pros: {
            en: [
              'Dramatically lowers chronic stress while still letting existing savings compound quietly over 11 years.',
              'Preserves precious years with aging parents, children, and lifelong friendships.',
            ],
            my: [
              'နာတာရှည်စိတ်ဖိစီးမှုကို သိသိသာသာလျှော့ချပေးပြီး ရှိပြီးသားစုငွေများ ၁၁ နှစ်ကြာ ဆက်လက်တိုးပွားစေသည်။',
              'မိဘ၊ သားသမီးနှင့် မိတ်ဆွေများအတွက် တန်ဖိုးမဖြတ်နိုင်သော အချိန်များ ပြန်လည်ရရှိသည်။',
            ],
          },
          cons: {
            en: [
              'Steps off the highest C-suite executive compensation ladder.',
              'Requires resisting peer status comparison.',
            ],
            my: [
              'အမြင့်ဆုံး အမှုဆောင်အရာရှိချုပ် လစာလှေကားမှ ဖယ်ခွာလိုက်ရသည်။',
              'ပတ်ဝန်းကျင်၏ ဂုဏ်ပကာသန နှိုင်းယှဉ်မှုများကို ဂရုမစိုက်နိုင်ရန် စိတ်ခိုင်မာမှုလိုသည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'You trade chasing the next title for morning walks, full weekends, and watching compound interest do the heavy lifting.',
            my: 'နောက်ထပ်ရာထူးကြီးတစ်ခုနောက် လိုက်မည့်အစား မနက်ခင်းလမ်းလျှောက်ချိန်နှင့် အေးချမ်းသောပိတ်ရက်များကို ရွေးချယ်သည်။',
          },
          actionableTip: {
            en: 'Calculate your "enough" number in MMK—once annual passive returns + modest income cover expenses, buying back your time is priceless.',
            my: 'မိမိအတွက် "လုံလောက်သော" ကျပ်ငွေပမာဏကို တွက်ချက်ထားပါ—အခြေခံစရိတ်ဖူလုံပြီဆိုလျှင် အချိန်ပြန်ဝယ်နိုင်ခြင်းသည် အကြီးမားဆုံးချမ်းသာမှုဖြစ်သည်။',
          },
        },
      },
      {
        id: 'late_portfolio_consulting',
        title: { en: 'Fractional Consulting & Portfolio Life', my: 'အချိန်ပိုင်းအကြံပေးနှင့် ဝင်ငွေလမ်းကြောင်းစုံ' },
        subtitle: {
          en: 'Advise 3 clients part-time, teach workshops, and build diverse MMK/FX income streams',
          my: 'ကုမ္ပဏီ ၃ ခုအတွက် အကြံပေးလုပ်ခြင်း၊ သင်တန်းပို့ချခြင်းနှင့် ဝင်ငွေလမ်းကြောင်းစုံ တည်ဆောက်ခြင်း',
        },
        roleTitle: { en: 'Fractional Principal & Educator', my: 'အလွတ်တန်း အကြီးတန်းအကြံပေးနှင့် နည်းပြ' },
        district: 'creative_studios',
        outfit: 'startup_founder',
        field: 'entrepreneurship',
        accentColor: '#9333ea',
        upfrontCostMMK: 4_000_000,
        addedDebtMMK: 0,
        annualSalaryMMK: Math.round(baseSalary * 1.3 * skillBonus),
        annualExpensesMMK: Math.round(baseSalary * 0.48),
        deltas: { skill: 11, passion: 14, balance: 12, stress: -6 },
        weeklyHours: 36,
        consequence: {
          pros: {
            en: [
              'Multiple clients eliminate single-employer layoff risk while keeping weekly hours under 38.',
              'Deeply fulfilling blend of advisory impact, teaching, and personal freedom.',
            ],
            my: [
              'ဖောက်သည်အများအပြားရှိသဖြင့် အလုပ်ရှင်တစ်ဦးတည်းအပေါ် မှီခိုရသည့်အန္တရာယ် ကင်းဝေးသည်။',
              'အကြံပေးခြင်း၊ သင်ကြားပေးခြင်းနှင့် ကိုယ်ပိုင်လွတ်လပ်မှုတို့ကို မျှတစွာ ပေါင်းစပ်နိုင်သည်။',
            ],
          },
          cons: {
            en: [
              'Requires self-funded health insurance and consistent personal reputation management.',
              'Quarterly income fluctuates more than a fixed payroll.',
            ],
            my: [
              'ကျန်းမာရေးအာမခံကို ကိုယ်တိုင်စီမံရပြီး ကိုယ်ပိုင်နာမည်ဂုဏ်သတင်းကို အမြဲထိန်းသိမ်းရသည်။',
              'လစဉ်ပုံသေလစာကဲ့သို့မဟုတ်ဘဲ သုံးလပတ်ဝင်ငွေ အတက်အကျရှိတတ်သည်။',
            ],
          },
          lifestyleTradeoff: {
            en: 'You control your own calendar and geography, selling 25 years of distilled judgment rather than raw hours.',
            my: 'နာရီပေါင်းများစွာ ရောင်းချခြင်းအစား ၂၅ နှစ်စာ အတွေ့အကြုံဉာဏ်ပညာကိုသာ ရောင်းချပြီး အချိန်ကို ကိုယ်တိုင်ပိုင်ဆိုင်သည်။',
          },
          actionableTip: {
            en: 'Turn your recurring advice into a fixed-fee retainer or structured workshop so income stays predictable.',
            my: 'အကြံပေးဝန်ဆောင်မှုကို လစဉ်ပုံသေကြေး (Retainer) သို့မဟုတ် စနစ်တကျသင်တန်းပုံစံ ပြောင်းလဲထားပါက ဝင်ငွေပိုမိုတည်ငြိမ်သည်။',
          },
        },
      },
    ];
  }

  // Stage 6 (Age 52 -> 64): Legacy, Mentorship & Financial Independence
  return [
    {
      id: 'legacy_mentor_patron',
      title: { en: 'Board Mentor & Scholarship Patron', my: 'ဘုတ်အဖွဲ့အကြံပေးနှင့် ပညာသင်ဆုအလှူရှင်' },
      subtitle: {
        en: 'Chair industry boards, mentor young Myanmar graduates, and fund community scholarships',
        my: 'လူငယ်ဘွဲ့ရများကို လမ်းညွှန်ပေးပြီး ပညာသင်ဆုနှင့် လူမှုအကျိုးပြုလုပ်ငန်းများ ထောက်ပံ့ခြင်း',
      },
      roleTitle: { en: 'Board Advisor & Mentor', my: 'ဘုတ်အဖွဲ့အကြံပေးနှင့် လူငယ်လမ်းညွှန်' },
      district: 'university_campus',
      outfit: 'exec_suit',
      field: state.currentField,
      accentColor: '#059669',
      upfrontCostMMK: 12_000_000,
      addedDebtMMK: 0,
      annualSalaryMMK: Math.round(baseSalary * 0.85),
      annualExpensesMMK: Math.round(baseSalary * 0.42),
      deltas: { skill: 6, passion: 20, balance: 18, stress: -16 },
      weeklyHours: 28,
      consequence: {
        pros: {
          en: [
            'Multiplies your life impact through dozens of students and junior professionals you lift up.',
            'Graceful transition into active, respected retirement with high purpose.',
          ],
          my: [
            'သင်လမ်းညွှန်ထောက်ပံ့ပေးလိုက်သော လူငယ်များစွာမှတစ်ဆင့် သင့်ဘဝ၏ အကျိုးပြုမှု အဆပေါင်းများစွာ တိုးပွားသည်။',
            'လေးစားခံရပြီး အဓိပ္ပာယ်ပြည့်ဝသော အငြိမ်းစားဘဝသို့ ငြိမ်းချမ်းစွာ ကူးပြောင်းနိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Lower late-career cash accumulation than staying full-time in an executive peak role.',
          ],
          my: [
            'အချိန်ပြည့်အမှုဆောင်ရာထူး ဆက်လုပ်ခြင်းထက် နောက်ဆုံးနှစ်များတွင် ငွေစုနှုန်း လျော့နည်းသည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Rich intergenerational relationships and light 28-hour weeks—leaving behind people better off because you walked this road.',
          my: 'တစ်ပတ် ၂၈ နာရီသာ အလုပ်လုပ်ရပြီး မျိုးဆက်သစ်များအတွက် တန်ဖိုးရှိသော အမွေအနှစ် ထားရစ်နိုင်သည်။',
        },
        actionableTip: {
          en: 'Start mentoring one younger person in your 20s or 30s—legacy is built across decades, not just after age 55.',
          my: 'လူငယ်များကို လမ်းညွှန်ပေးခြင်းသည် အသက် ၅၅ ကျော်မှမဟုတ်ဘဲ အသက် ၂၀-၃၀ ကတည်းက စတင်တည်ဆောက်နိုင်သော အမွေအနှစ်ဖြစ်သည်။',
        },
      },
    },
    {
      id: 'legacy_senior_peak',
      title: { en: 'Senior Partner / Scale & Exit Peak', my: 'အကြီးတန်းမိတ်ဖက် / လုပ်ငန်းအမြင့်ဆုံးအဆင့်' },
      subtitle: {
        en: 'Stay at full throttle until 64 to maximize retirement MMK nest egg and family endowment',
        my: 'အသက် ၆၄ အထိ အမြင့်ဆုံးအရှိန်ဖြင့် ဆက်လက်ဦးဆောင်ပြီး မိသားစုပိုင်ဆိုင်မှု အများဆုံးစုဆောင်းခြင်း',
      },
      roleTitle: { en: 'Managing Partner / Chief Emeritus', my: 'အုပ်ချုပ်မှုမိတ်ဖက် / အကြီးတန်းခေါင်းဆောင်' },
      district: 'finance_law',
      outfit: 'exec_suit',
      field: state.currentField,
      accentColor: '#1d4ed8',
      upfrontCostMMK: 0,
      addedDebtMMK: 0,
      annualSalaryMMK: Math.round(baseSalary * 1.45),
      annualExpensesMMK: Math.round(baseSalary * 0.52),
      deltas: { skill: 8, passion: 4, balance: -12, stress: 12 },
      weeklyHours: 52,
      consequence: {
        pros: {
          en: [
            'Builds an extraordinary multi-generational financial cushion in MMK and global assets.',
            'Keeps you at the center of major industry decisions.',
          ],
          my: [
            'မျိုးဆက်ပေါင်းများစွာအတွက် ခိုင်မာသော မြန်မာကျပ်ငွေနှင့် ပိုင်ဆိုင်မှုအရန်အင်အား တည်ဆောက်ပေးနိုင်သည်။',
            'လုပ်ငန်းနယ်ပယ်၏ အရေးကြီးဆုံး ဆုံးဖြတ်ချက်များတွင် ဆက်လက်ပါဝင်နိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Health wear-and-tear accelerates if stress stays elevated through your late 50s.',
            'Harder to reconnect with neglected hobbies once you finally stop working.',
          ],
          my: [
            'အသက် ၅၀ ကျော်နှောင်းပိုင်းအထိ စိတ်ဖိစီးမှုများနေပါက ကျန်းမာရေးထိခိုက်မှု မြန်ဆန်နိုင်သည်။',
            'အလုပ်မှနားချိန်တွင် ဝါသနာဟောင်းများနှင့် ပြန်လည်ချိတ်ဆက်ရန် ခက်ခဲတတ်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Maximum financial security at age 64, traded against a decade of intense responsibility during your golden-health years.',
          my: 'အသက် ၆၄ နှစ်တွင် အမြင့်ဆုံးငွေကြေးလုံခြုံမှု ရရှိသော်လည်း ကျန်းမာသန်စွမ်းသည့် ၅၀ ကျော်နှစ်များကို အလုပ်တာဝန်များဖြင့် ကုန်ဆုံးစေသည်။',
        },
        actionableTip: {
          en: 'Build a succession team 5 years before retiring so your business or department thrives without consuming your health.',
          my: 'အငြိမ်းစားမယူမီ ၅ နှစ်အလိုကတည်းက ဆက်ခံမည့်အဖွဲ့ကို ပြုစုပျိုးထောင်ထားပါ။',
        },
      },
    },
    {
      id: 'legacy_coast_fire',
      title: { en: 'Financial Independence & Craft Teaching', my: 'ငွေကြေးလွတ်လပ်မှုနှင့် စိတ်အေးချမ်းသာသင်ကြားခြင်း' },
      subtitle: {
        en: 'Step down to 22 hrs/wk teaching, writing, or community craft backed by compounded savings',
        my: 'စုဆောင်းရင်းနှီးငွေများအပေါ် အခြေခံ၍ တစ်ပတ် ၂၂ နာရီသာ သင်ကြားရေးနှင့် ဝါသနာလုပ်ငန်း လုပ်ကိုင်ခြင်း',
      },
      roleTitle: { en: 'Financially Independent Educator', my: 'ငွေကြေးလွတ်လပ်သော ပညာမျှဝေသူ' },
      district: 'startup_civic',
      outfit: state.currentField === 'creative' ? 'studio_beret' : 'startup_founder',
      field: state.currentField,
      accentColor: '#d97706',
      upfrontCostMMK: 0,
      addedDebtMMK: 0,
      annualSalaryMMK: Math.round(baseSalary * 0.55),
      annualExpensesMMK: Math.round(baseSalary * 0.36),
      deltas: { skill: 5, passion: 18, balance: 24, stress: -22 },
      weeklyHours: 22,
      consequence: {
        pros: {
          en: [
            'Reaches genuine Financial Independence (Coast FIRE) with vibrant health and low daily stress.',
            'Freedom to travel, garden, write, or teach purely out of joy.',
          ],
          my: [
            'ကျန်းမာရေးကောင်းမွန်ပြီး စိတ်ဖိစီးမှုအနည်းဆုံးဖြင့် စစ်မှန်သော ငွေကြေးလွတ်လပ်မှု (Coast FIRE) ကို ရရှိသည်။',
            'ခရီးသွားခြင်း၊ စာရေးခြင်း သို့မဟုတ် ဝါသနာအရ သင်ကြားခြင်းများကို လွတ်လပ်စွာ လုပ်ဆောင်နိုင်သည်။',
          ],
        },
        cons: {
          en: [
            'Requires disciplined expense control and avoiding late-life debt so savings last through age 85+.',
          ],
          my: [
            'အသက် ၈၅ နှစ်ကျော်အထိ စုငွေလုံလောက်စေရန် အသုံးစရိတ်စည်းကမ်းနှင့် ကြွေးမြီကင်းရှင်းမှု ထိန်းသိမ်းရန် လိုအပ်သည်။',
          ],
        },
        lifestyleTradeoff: {
          en: 'Modest, debt-free living unlocks 12 serene years of health, curiosity, and unhurried mornings.',
          my: 'ကြွေးမြီကင်းသော ရိုးရှင်းသည့်နေထိုင်မှုက ၁၂ နှစ်ကြာ ကျန်းမာအေးချမ်းသော မနက်ခင်းများကို ပေးစွမ်းသည်။',
        },
        actionableTip: {
          en: 'Financial independence is driven more by your savings rate and low fixed expenses than by having the highest job title.',
          my: 'ငွေကြေးလွတ်လပ်မှုသည် အမြင့်ဆုံးရာထူးရှိခြင်းထက် စုဆောင်းနှုန်းနှင့် ပုံသေစရိတ်ထိန်းချုပ်နိုင်ခြင်းအပေါ် ပိုမိုမူတည်သည်။',
        },
      },
    },
  ];
}
