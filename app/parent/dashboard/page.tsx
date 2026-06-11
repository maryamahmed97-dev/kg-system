'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import Link from 'next/link'
import { CheckCircle, Clock, Eye, Bell, FileText, Settings } from 'lucide-react'

export default function ParentDashboard() {
  const child = {
    id: '1',
    name: 'أحمد محمد',
    age: 4,
    class: 'فئة 4-5 سنوات',
    status: 'accepted',
    image: '🧒',
  }

  const applicationStatus = {
    status: 'accepted',
    submittedAt: new Date('2024-01-15'),
    acceptedAt: new Date('2024-01-18'),
    notes: 'مرحباً بأحمد في روضتنا. يتمتع بسلوك إيجابي وتفاعل جيد مع الأنشطة التعليمية.',
  }

  const recentNotifications = [
    {
      id: 1,
      type: 'success',
      title: 'تم نشر صور جديدة',
      message: 'تم نشر صور من نشاطات اليوم',
      time: 'منذ ساعة',
      icon: '📸',
    },
    {
      id: 2,
      type: 'info',
      title: 'رسالة من المعلمة',
      message: 'أحمد تفاعل بشكل ممتاز في درس الرياضيات اليوم',
      time: 'منذ ساعتين',
      icon: '💬',
    },
    {
      id: 3,
      type: 'warning',
      title: 'تذكير',
      message: 'يرجى تحضير ملابس رياضية للغد',
      time: 'منذ 3 ساعات',
      icon: '📝',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
            <p className="text-muted-foreground">تابع تطور طفلك وكن على اتصال مستمر مع الروضة</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Child Profile Card */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1">
              <div className="glass-card p-8 text-center">
                <div className="text-6xl mb-4">{child.image}</div>
                <h2 className="text-2xl font-bold mb-2">{child.name}</h2>
                <p className="text-muted-foreground mb-4">{child.class}</p>
                <div className="space-y-2 mb-6">
                  <p className="text-sm">
                    <span className="font-semibold">العمر:</span> {child.age} سنوات
                  </p>
                  <p className="text-sm flex items-center justify-center gap-2">
                    <span className="font-semibold">الحالة:</span>
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      مقبول
                    </span>
                  </p>
                </div>
                <button className="btn-primary w-full text-sm">تحديث البيانات</button>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-8">
              {/* Application Status */}
              <div className="glass-card p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  حالة الطلب
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-muted-foreground">تاريخ التقديم</span>
                    <span className="font-semibold">{applicationStatus.submittedAt.toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-muted-foreground">تاريخ القبول</span>
                    <span className="font-semibold text-green-600">{applicationStatus.acceptedAt.toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <p className="font-semibold text-sm mb-2">ملاحظات الإدارة:</p>
                    <p className="text-sm text-muted-foreground">{applicationStatus.notes}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/parent/camera-access"
                  className="glass-card p-6 text-center hover:shadow-lg transition-shadow group"
                >
                  <Eye className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold mb-1">الكاميرا المباشرة</h3>
                  <p className="text-xs text-muted-foreground">مشاهدة طفلك في الروضة</p>
                </Link>
                <div className="glass-card p-6 text-center opacity-50 cursor-not-allowed">
                  <Bell className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">التنبيهات</h3>
                  <p className="text-xs text-muted-foreground">الرسائل والتحديثات</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Notifications Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-12">
            <h2 className="text-2xl font-bold mb-6">التنبيهات الأخيرة</h2>
            <div className="space-y-3">
              {recentNotifications.map((notification, i) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-4 flex items-start gap-4"
                >
                  <span className="text-2xl flex-shrink-0">{notification.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Settings Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-12 glass-card p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              الإعدادات
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div>
                  <p className="font-semibold text-sm">البريد الإلكتروني</p>
                  <p className="text-xs text-muted-foreground">father@email.com</p>
                </div>
                <button className="text-primary hover:underline text-sm">تحديث</button>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div>
                  <p className="font-semibold text-sm">رقم الهاتف</p>
                  <p className="text-xs text-muted-foreground">+966 50 123 4567</p>
                </div>
                <button className="text-primary hover:underline text-sm">تحديث</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">كلمة المرور</p>
                  <p className="text-xs text-muted-foreground">غير محدثة منذ 3 أشهر</p>
                </div>
                <button className="text-primary hover:underline text-sm">تغيير</button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
