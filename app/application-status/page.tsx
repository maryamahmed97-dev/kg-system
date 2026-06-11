'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import { CheckCircle, Clock, XCircle } from 'lucide-react'

const statusMessages = {
  pending: 'طلبكم قيد المراجعة',
  accepted: 'تم قبول الطفل وسيتم التواصل معكم لإكمال الإجراءات',
  rejected: 'نأسف، لم يتم قبول طلبكم',
}

const mockApplications = [
  {
    id: 'APP001',
    childName: 'أحمد محمد',
    status: 'pending' as const,
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    ageGroup: '4-5 سنوات',
  },
  {
    id: 'APP002',
    childName: 'فاطمة علي',
    status: 'accepted' as const,
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    ageGroup: '3-4 سنوات',
  },
  {
    id: 'APP003',
    childName: 'محمود سارة',
    status: 'rejected' as const,
    submittedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    ageGroup: '5-6 سنوات',
  },
]

export default function ApplicationStatusPage() {
  const [searchId, setSearchId] = useState('')
  const [selectedApplication, setSelectedApplication] = useState<(typeof mockApplications)[0] | null>(null)

  const filteredApplications = searchId
    ? mockApplications.filter((app) => app.id.toLowerCase().includes(searchId.toLowerCase()) || app.childName.includes(searchId))
    : mockApplications

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-yellow-500" />
      case 'accepted':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'rejected':
        return <XCircle className="w-6 h-6 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800'
      case 'accepted':
        return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
      case 'rejected':
        return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
      default:
        return ''
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'قيد المراجعة'
      case 'accepted':
        return 'مقبول'
      case 'rejected':
        return 'مرفوض'
      default:
        return ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-4">تتبع حالة الطلب</h1>
            <p className="text-muted-foreground">ادخل رقم الطلب أو اسم الطفل للتحقق من حالة التسجيل</p>
          </motion.div>

          {/* Search Section */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6 mb-12">
            <input
              type="text"
              value={searchId}
              onChange={(e) => {
                setSearchId(e.target.value)
                setSelectedApplication(null)
              }}
              placeholder="أدخل رقم الطلب أو اسم الطفل..."
              className="input-field"
            />
          </motion.div>

          {/* Applications List */}
          <div className="space-y-4">
            {filteredApplications.length > 0 ? (
              filteredApplications.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedApplication(app)}
                  className={`glass-card p-6 cursor-pointer hover:shadow-lg transition-all border-l-4 ${
                    app.status === 'pending'
                      ? 'border-l-yellow-500'
                      : app.status === 'accepted'
                        ? 'border-l-green-500'
                        : 'border-l-red-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">الطفل: {app.childName}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>الفئة: {app.ageGroup}</span>
                        <span>رقم الطلب: {app.id}</span>
                        <span>تاريخ التقديم: {app.submittedAt.toLocaleDateString('ar-SA')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusIcon(app.status)}
                      <span className="font-semibold">{getStatusText(app.status)}</span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-12 text-center">
                <p className="text-muted-foreground mb-4">لم يتم العثور على طلبات</p>
                <p className="text-sm">تأكد من كتابة رقم الطلب أو اسم الطفل بشكل صحيح</p>
              </motion.div>
            )}
          </div>

          {/* Selected Application Details */}
          {selectedApplication && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`mt-12 glass-card p-8 border-t-4 ${getStatusColor(selectedApplication.status)}`}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">تفاصيل الطلب</h2>
                  <p className="text-muted-foreground">رقم الطلب: {selectedApplication.id}</p>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusIcon(selectedApplication.status)}
                  <span className="text-lg font-semibold">{getStatusText(selectedApplication.status)}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">اسم الطفل</p>
                    <p className="font-semibold">{selectedApplication.childName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الفئة العمرية</p>
                    <p className="font-semibold">{selectedApplication.ageGroup}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">تاريخ التقديم</p>
                    <p className="font-semibold">{selectedApplication.submittedAt.toLocaleDateString('ar-SA')}</p>
                  </div>
                </div>
              </div>

              {/* Status Message */}
              <div className="p-4 bg-background/50 rounded-lg border border-border mb-8">
                <p className="font-semibold text-lg mb-2">حالة الطلب:</p>
                <p className="text-muted-foreground">{statusMessages[selectedApplication.status as keyof typeof statusMessages]}</p>
              </div>

              {/* Next Steps */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-semibold mb-4">الخطوات التالية:</h3>
                {selectedApplication.status === 'pending' && (
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      جاري مراجعة الطلب من قبل الفريق الإداري
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      سيتم التواصل معك خلال 48 ساعة على الهاتف المسجل
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      يرجى الاحتفاظ برقم الطلب للمراجعة المستقبلية
                    </li>
                  </ul>
                )}
                {selectedApplication.status === 'accepted' && (
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      تم قبول طفلك بنجاح
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      يرجى التواصل معنا لاستكمال الإجراءات الإدارية
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      تاريخ الاستقبال الأول سيتم إخبارك به قريباً
                    </li>
                  </ul>
                )}
                {selectedApplication.status === 'rejected' && (
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      للأسف لم يتمكن من قبول الطلب في الوقت الحالي
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      يمكنك إعادة التقديم في فترة قادمة
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      للاستفسار، يرجى التواصل معنا مباشرة
                    </li>
                  </ul>
                )}
              </div>
            </motion.div>
          )}

          {/* Contact Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-12 glass-card p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">هل لديك استفسار؟</h2>
            <p className="text-muted-foreground mb-6">لا تتردد في التواصل معنا للحصول على أي معلومات إضافية</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+966501234567" className="btn-primary">
                اتصل بنا: +966 50 123 4567
              </a>
              <a href="mailto:info@kindergarten.com" className="btn-secondary">
                البريد الإلكتروني: info@kindergarten.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
