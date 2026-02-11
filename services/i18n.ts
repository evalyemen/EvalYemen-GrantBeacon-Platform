
import { Language, GrantCategory, Region } from '../types.ts';

export const translations = {
  en: {
    discovery: 'Discovery',
    pipeline: 'Pipeline',
    adminGateway: 'Admin Gateway',
    heroTitle: 'Power Your',
    heroTitleSpan: 'NGO Mission.',
    heroSub: 'Access real-time funding, technical assets, and capacity-building opportunities verified by EvalYemen.',
    searchPlaceholder: "e.g. 'Women's education grants in Global South'...",
    scan: 'SCAN',
    regionFocused: 'Region Focused:',
    supportType: 'Support Type:',
    aiSummary: 'AI Strategic Briefing',
    intelSources: 'Intelligence Sources:',
    generateReport: 'GENERATE REPORT',
    emptyPipeline: 'Your pipeline is currently empty',
    startDiscovery: 'Start Discovery Scan',
    estFunding: 'Est. Funding',
    deadlineLabel: 'Deadline',
    verifiedFunding: 'Verified Funding Source',
    summary: 'Strategic Overview',
    eligibility: 'Eligibility Framework',
    visitPortal: 'VISIT PORTAL',
    save: 'SAVE',
    saved: 'SAVED',
    donor: 'Donor',
    statusLabels: {
      Interested: 'Interested',
      Preparing: 'In Progress',
      Applied: 'Applied',
      Awarded: 'Awarded',
      Closed: 'Closed'
    },
    pipelineFilter: 'Filter Stage:',
    allStages: 'All Stages',
    pillars: {
      title: 'Platform Pillars',
      discoveryHub: {
        label: 'Discovery Hub',
        purpose: 'Centralized ecosystem to simplify complex global aid data into actionable intelligence.'
      },
      strategicSearch: {
        label: 'Strategic Search',
        purpose: 'AI-powered engine finding real-time, intent-based opportunities that static databases miss.'
      },
      grantPipeline: {
        label: 'Grant Pipeline',
        purpose: 'Internal workflow system to manage the application lifecycle and prevent opportunity leakage.'
      },
      verifiedDonors: {
        label: 'Verified Donors',
        purpose: 'Vetted, high-trust opportunities manually curated and pinned by EvalYemen experts.'
      }
    },
    legal: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      support: 'Contact Support',
      rights: 'All rights reserved.'
    },
    categories: {
      [GrantCategory.ALL]: 'All',
      [GrantCategory.FINANCIAL]: 'Financial',
      [GrantCategory.TECHNICAL]: 'Technical',
      [GrantCategory.ASSETS]: 'Assets',
      [GrantCategory.TRAINING]: 'Training',
      [GrantCategory.CAPACITY_BUILDING]: 'Capacity Building',
      [GrantCategory.DEVELOPMENT]: 'Development',
      [GrantCategory.HUMANITARIAN]: 'Humanitarian',
      [GrantCategory.PEACE]: 'Peace',
      [GrantCategory.YOUTH_EMPOWERMENT]: 'Youth Empowerment'
    },
    regions: {
      [Region.GLOBAL]: 'Global',
      [Region.YEMEN]: 'Yemen',
      [Region.MENA]: 'MENA',
      [Region.WEST_ASIA]: 'West Asia',
      [Region.AFRICA]: 'Africa',
      [Region.ASIA]: 'Asia',
      [Region.GLOBAL_SOUTH]: 'Global South',
      [Region.ODA]: 'ODA Recipients'
    }
  },
  ar: {
    discovery: 'استكشاف',
    pipeline: 'المسار الاستراتيجي',
    adminGateway: 'بوابة الإدارة',
    heroTitle: 'عزز رسالة',
    heroTitleSpan: 'منظمتك.',
    heroSub: 'احصل على فرص تمويل وأصول تقنية وبناء قدرات في الوقت الفعلي، موثقة من قبل إيفال اليمن.',
    searchPlaceholder: "مثلاً: 'منح تعليم الفتيات في اليمن'...",
    scan: 'فحص',
    regionFocused: 'المنطقة المستهدفة:',
    supportType: 'نوع الدعم:',
    aiSummary: 'الإيجاز الاستراتيجي للذكاء الاصطناعي',
    intelSources: 'مصادر المعلومات:',
    generateReport: 'إنشاء تقرير',
    emptyPipeline: 'مسار الفرص الخاص بك فارغ حالياً',
    startDiscovery: 'ابدأ فحص الاستكشاف',
    estFunding: 'التمويل المتوقع',
    deadlineLabel: 'الموعد النهائي',
    verifiedFunding: 'مصدر تمويل موثوق',
    summary: 'نظرة عامة استراتيجية',
    eligibility: 'إطار الأهلية',
    visitPortal: 'زيارة البوابة',
    save: 'حفظ',
    saved: 'تم الحفظ',
    donor: 'الجهة المانحة',
    statusLabels: {
      Interested: 'مهتم',
      Preparing: 'قيد التجهيز',
      Applied: 'تم التقديم',
      Awarded: 'تم الحصول عليها',
      Closed: 'مغلقة / مرفوضة'
    },
    pipelineFilter: 'مرحلة المسار:',
    allStages: 'جميع المراحل',
    pillars: {
      title: 'أركان المنصة',
      discoveryHub: {
        label: 'مركز الاستكشاف',
        purpose: 'منظومة مركزية لتبسيط بيانات المساعدات العالمية المعقدة وتحويلها إلى معلومات قابلة للتنفيذ.'
      },
      strategicSearch: {
        label: 'البحث الاستراتيجي',
        purpose: 'محرك ذكاء اصطناعي يكتشف الفرص في الوقت الفعلي بناءً على الاحتياج الاستراتيجي.'
      },
      grantPipeline: {
        label: 'مسار المنح',
        purpose: 'نظام سير عمل داخلي لإدارة دورة حياة الطلبات ومنع ضياع الفرص المتاحة.'
      },
      verifiedDonors: {
        label: 'المانحون الموثقون',
        purpose: 'فرص تمويل موثوقة تم فحصها وتدقيقها يدوياً من قبل خبراء إيفال اليمن.'
      }
    },
    legal: {
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      support: 'الدعم الفني',
      rights: 'جميع الحقوق محفوظة.'
    },
    categories: {
      [GrantCategory.ALL]: 'الكل',
      [GrantCategory.FINANCIAL]: 'تمويل مالي',
      [GrantCategory.TECHNICAL]: 'دعم تقني',
      [GrantCategory.ASSETS]: 'أصول ومعدات',
      [GrantCategory.TRAINING]: 'تدريب',
      [GrantCategory.CAPACITY_BUILDING]: 'بناء قدرات',
      [GrantCategory.DEVELOPMENT]: 'تنمية',
      [GrantCategory.HUMANITARIAN]: 'عمل إنساني',
      [GrantCategory.PEACE]: 'سلام',
      [GrantCategory.YOUTH_EMPOWERMENT]: 'تمكين الشباب'
    },
    regions: {
      [Region.GLOBAL]: 'عالمي',
      [Region.YEMEN]: 'اليمن',
      [Region.MENA]: 'الشرق الأوسط',
      [Region.WEST_ASIA]: 'غرب آسيا',
      [Region.AFRICA]: 'أفريقيا',
      [Region.ASIA]: 'آسيا',
      [Region.GLOBAL_SOUTH]: 'الجنوب العالمي',
      [Region.ODA]: 'متلقو المساعدات'
    }
  }
};
