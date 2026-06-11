export const AGE_GROUPS = [
  { value: '3-4', label: '3-4 سنوات', minAge: 3, maxAge: 4 },
  { value: '4-5', label: '4-5 سنوات', minAge: 4, maxAge: 5 },
  { value: '5-6', label: '5-6 سنوات', minAge: 5, maxAge: 6 },
]

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
} as const

export const USER_ROLES = {
  PARENT: 'parent',
  ADMIN: 'admin',
} as const

export const STATUS_MESSAGES = {
  pending: 'طلبكم قيد المراجعة',
  accepted: 'تم قبول الطفل وسيتم التواصل معكم لإكمال الإجراءات',
  rejected: 'نأسف، لم يتم قبول طلبكم',
} as const

export const CONTACT_INFO = {
  phone: '+966 50 123 4567',
  email: 'info@kindergarten.com',
  address: 'المملكة العربية السعودية',
} as const

export const ACTIVITIES_BY_AGE = {
  '3-4': [
    'الألوان والرسم',
    'الحروف والأرقام',
    'الأغاني التعليمية',
    'الأنشطة الحركية',
  ],
  '4-5': [
    'القراءة والقصص',
    'الأشغال اليدوية',
    'المهارات الاجتماعية',
    'الموسيقى والحركة',
  ],
  '5-6': [
    'الكتابة الأساسية',
    'الرياضيات الأساسية',
    'العلوم المرحة',
    'الإعداد للمدرسة',
  ],
} as const

export const ADMISSION_CONDITIONS = [
  'الطفل يجب أن يكون في السن المناسب (3-6 سنوات)',
  'تقديم شهادة ميلاد الطفل',
  'تقديم شهادة تطعيمات حديثة',
  'استكمال استمارة التسجيل بالبيانات الصحيحة',
  'توقيع الوالدين على الشروط والأحكام',
] as const

export const CAMERA_ACCESS_HOURS = {
  saturday: { start: '08:00', end: '14:00' },
  sunday: { start: '08:00', end: '14:00' },
  monday: { start: '08:00', end: '14:00' },
  tuesday: { start: '08:00', end: '14:00' },
  wednesday: { start: '08:00', end: '14:00' },
  thursday: { start: '08:00', end: '12:00' },
  friday: { closed: true },
} as const
