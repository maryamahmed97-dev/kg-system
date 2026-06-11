'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import { AlertCircle, Lock, Clock } from 'lucide-react'

export default function CameraAccessPage() {
  const cameraStatus = {
    isActive: true,
    connectionTime: '2024-01-20 10:30 AM',
    lastAccess: '2024-01-20 10:15 AM',
    childName: 'أحمد محمد',
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-4">الكاميرا المباشرة</h1>
            <p className="text-muted-foreground">شاهد طفلك في الروضة بشكل آمن وسري</p>
          </motion.div>

          {/* Privacy Notice */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-8 glass-card p-6 border-l-4 border-primary flex gap-4">
            <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold mb-2">إشعار الخصوصية</h2>
              <p className="text-sm text-muted-foreground">
                الوصول إلى هذه الكاميرا محمي بالكامل وآمن. يتم تسجيل جميع الوصولات ولا يمكن مشاركة الرابط مع أي شخص آخر. انتهاك هذا يعرضك للمسؤولية
                القانونية.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Camera Feed */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
              <div className="glass-card overflow-hidden">
                {/* Video Placeholder */}
                <div className="bg-black aspect-video rounded-t-xl flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                  <div className="text-center z-10">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur">
                      <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm4 2v4h8V8H6z" />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">الكاميرا المباشرة - فصل دراسي أحمد محمد</p>
                    <p className="text-white/70 text-sm mt-2">الاتصال آمن ومشفر</p>
                  </div>
                </div>

                {/* Controls */}
                <div className="bg-card p-6 border-t border-border">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <button className="flex-1 btn-primary text-sm">بدء المشاهدة</button>
                    <button className="flex-1 btn-ghost text-sm">إيقاف</button>
                    <button className="flex-1 btn-ghost text-sm">التقط صورة</button>
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    ملاحظة: هذه المشاهدة مسجلة لأغراض الأمان والرقابة فقط
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
              {/* Status */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">حالة الاتصال</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الحالة</p>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="font-semibold text-green-600">متصل</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الطفل</p>
                    <p className="font-semibold text-sm">{cameraStatus.childName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">وقت الاتصال</p>
                    <p className="text-xs">{cameraStatus.connectionTime}</p>
                  </div>
                </div>
              </div>

              {/* Schedule */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  أوقات المشاهدة
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">يمكنك مشاهدة الكاميرا خلال:</p>
                  <ul className="space-y-1 text-xs">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      السبت - الأربعاء: 8:00 AM - 2:00 PM
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      الخميس: 8:00 AM - 12:00 PM
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                      الجمعة: مغلق
                    </li>
                  </ul>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">إجراءات سريعة</h3>
                <button className="w-full btn-secondary text-sm mb-2">تنزيل الفيديو</button>
                <button className="w-full btn-ghost text-sm">إبلاغ مشكلة</button>
              </div>

              {/* Tips */}
              <div className="glass-card p-6 bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-400">
                <h3 className="font-semibold mb-2 text-sm">نصائح مهمة</h3>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• لا تشارك كلمة مرورك مع أحد</li>
                  <li>• احفظ جميع الفيديوهات المهمة</li>
                  <li>• أخبرنا فوراً عن أي مشاكل</li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Features */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold mb-8 text-center">المميزات</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'مشاهدة مباشرة',
                  description: 'اتصال مباشر آمن وحقيقي مع طفلك في الروضة',
                  icon: '📹',
                },
                {
                  title: 'تسجيل آمن',
                  description: 'جميع الجلسات مسجلة ومحفوظة للأمان والرقابة',
                  icon: '🔐',
                },
                {
                  title: 'جودة عالية',
                  description: 'بث عالي الجودة وسلس بدون تقطع',
                  icon: '✨',
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 text-center"
                >
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Help Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-12 glass-card p-8">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-2">هل تواجه مشكلة؟</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  إذا واجهت أي مشكلة في الاتصال أو المشاهدة، يرجى التواصل معنا فوراً
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:+966501234567" className="btn-primary text-sm">
                    اتصل بنا: +966 50 123 4567
                  </a>
                  <a href="mailto:support@kindergarten.com" className="btn-secondary text-sm">
                    أرسل رسالة
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
