'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

const dashboardStats = [
  {
    title: 'إجمالي الطلبات',
    value: '48',
    change: '+8%',
    icon: Users,
    color: 'text-primary',
  },
  {
    title: 'تسجيلات اليوم',
    value: '5',
    change: '+2',
    icon: TrendingUp,
    color: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'طلبات مقبولة',
    value: '35',
    change: '+12%',
    icon: CheckCircle,
    color: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'طلبات مرفوضة',
    value: '8',
    change: '-3%',
    icon: XCircle,
    color: 'text-rose-600 dark:text-rose-400',
  },
]

const dailyData = [
  { date: 'السبت', applications: 4, accepted: 3 },
  { date: 'الأحد', applications: 6, accepted: 5 },
  { date: 'الاثنين', applications: 5, accepted: 4 },
  { date: 'الثلاثاء', applications: 7, accepted: 6 },
  { date: 'الأربعاء', applications: 8, accepted: 7 },
  { date: 'الخميس', applications: 9, accepted: 8 },
  { date: 'الجمعة', applications: 3, accepted: 2 },
]

const ageDistribution = [
  { name: '3-4 سنوات', value: 18 },
  { name: '4-5 سنوات', value: 22 },
  { name: '5-6 سنوات', value: 8 },
]

const acceptanceData = [
  { status: 'مقبول', value: 35 },
  { status: 'مرفوض', value: 8 },
  { status: 'قيد المراجعة', value: 5 },
]

const COLORS = ['#0E8794', '#6366F1', '#F4A62A']

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-2">لوحة التحكم الإدارية</h1>
            <p className="text-muted-foreground">تابع إحصائيات وبيانات الروضة</p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {dashboardStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">{stat.change}</span>
                </div>
                <h3 className="text-muted-foreground text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Daily Registrations */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="lg:col-span-2 glass-card p-8">
              <h2 className="text-xl font-bold mb-6">التسجيلات اليومية</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                  <XAxis dataKey="date" stroke="currentColor" opacity={0.5} />
                  <YAxis stroke="currentColor" opacity={0.5} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(14, 135, 148, 0.1)',
                      border: '1px solid #0E8794',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="applications" fill="#0E8794" radius={[8, 8, 0, 0]} name="إجمالي الطلبات" />
                  <Bar dataKey="accepted" fill="#6366F1" radius={[8, 8, 0, 0]} name="المقبولة" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Age Distribution */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-8">
              <h2 className="text-xl font-bold mb-6">توزيع الفئات العمرية</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={ageDistribution} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {ageDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Acceptance Rate */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="glass-card p-8 mb-8">
            <h2 className="text-xl font-bold mb-6">حالة الطلبات</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={acceptanceData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={100} fill="#8884d8" dataKey="value">
                  {acceptanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Applications Table */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="glass-card overflow-hidden">
            <div className="p-8 border-b border-border">
              <h2 className="text-xl font-bold">آخر الطلبات</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-4 text-right text-sm font-semibold">اسم الطفل</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">اسم الولي</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">رقم الهاتف</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">العمر</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">الحالة</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      childName: 'أحمد محمد',
                      parentName: 'محمد علي',
                      phone: '+966 50 123 4567',
                      age: '4',
                      status: 'pending',
                    },
                    {
                      childName: 'فاطمة حسن',
                      parentName: 'حسن إبراهيم',
                      phone: '+966 50 987 6543',
                      age: '5',
                      status: 'accepted',
                    },
                    {
                      childName: 'علي محمود',
                      parentName: 'محمود سارة',
                      phone: '+966 50 555 1234',
                      age: '3',
                      status: 'pending',
                    },
                  ].map((app, i) => (
                    <tr key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-4 text-sm">{app.childName}</td>
                      <td className="px-6 py-4 text-sm">{app.parentName}</td>
                      <td className="px-6 py-4 text-sm">{app.phone}</td>
                      <td className="px-6 py-4 text-sm">{app.age} سنوات</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            app.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
                          }`}
                        >
                          {app.status === 'pending' ? 'قيد المراجعة' : 'مقبول'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-primary hover:underline">عرض</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Management Sections */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'إدارة الشروط',
                description: 'أضف أو عدّل شروط الالتحاق',
                action: 'إدارة',
              },
              {
                title: 'إدارة الأنشطة',
                description: 'أضف أو عدّل الأنشطة التعليمية',
                action: 'إدارة',
              },
              {
                title: 'إدارة البرامج',
                description: 'أضف أو عدّل البرامج التعليمية',
                action: 'إدارة',
              },
            ].map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6"
              >
                <h3 className="font-semibold mb-2">{section.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{section.description}</p>
                <button className="btn-secondary text-sm w-full">{section.action}</button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
