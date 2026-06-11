import * as z from 'zod'

export const loginSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صحيح'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
})

export const registerSchema = z.object({
  fullName: z.string().min(2, 'الاسم يجب أن يكون على الأقل حرفين'),
  email: z.string().email('بريد إلكتروني غير صحيح'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'كلمة المرور غير متطابقة',
  path: ['confirmPassword'],
})

export const admissionSchema = z.object({
  parentName: z.string().min(2, 'الاسم يجب أن يكون على الأقل حرفين'),
  parentEmail: z.string().email('بريد إلكتروني غير صحيح'),
  parentPhone: z.string().min(10, 'رقم الهاتف يجب أن يكون صحيح'),
  parentAddress: z.string().min(5, 'العنوان يجب أن يكون أطول'),
  childName: z.string().min(2, 'اسم الطفل يجب أن يكون على الأقل حرفين'),
  childBirthDate: z.string().min(1, 'تاريخ الميلاد مطلوب'),
  childGender: z.enum(['male', 'female'], { errorMap: () => ({ message: 'اختر نوع الطفل' }) }),
  medicalNotes: z.string().optional(),
})

export const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'الاسم يجب أن يكون على الأقل حرفين'),
  email: z.string().email('بريد إلكتروني غير صحيح'),
  phone: z.string().min(10, 'رقم الهاتف يجب أن يكون صحيح'),
  address: z.string().min(5, 'العنوان يجب أن يكون أطول'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type AdmissionInput = z.infer<typeof admissionSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
