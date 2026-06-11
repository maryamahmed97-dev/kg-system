'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import { BookOpen, Music, Paintbrush, Dumbbell, Microscope, PenTool } from 'lucide-react'

const allActivities = [
  {
    id: 1,
    name: 'الألوان والرسم',
    ageGroup: '3-4',
    description: 'تعليم الأطفال التعرف على الألوان المختلفة والرسم الحر',
    icon: Paintbrush,
    details: ['تمييز الألوان', 'الرسم الحر', 'الرسم المنقط', 'أنشطة ملونة'],
  },
  {
    id: 2,
    name: 'الحروف والأرقام',
    ageGroup: '3-4',
    description: 'التعرف على الحروف الأساسية والأرقام',
    icon: BookOpen,
    details: ['تعليم الحروف', 'عد الأرقام', 'كتابة أولية', 'الكلمات الأساسية'],
  },
  {
    id: 3,
    name: 'الأغاني التعليمية',
    ageGroup: '3-4',
    description: 'تعليم الأطفال من خلال الأغاني والألحان',
    icon: Music,
    details: ['الأغاني التعليمية', 'الموسيقى', 'الرقص', 'تطور المهارات الحركية'],
  },
  {
    id: 4,
    name: 'الأنشطة الحركية',
    ageGroup: '3-4',
    description: 'تطوير المهارات الحركية والتوازن',
    icon: Dumbbell,
    details: ['القفز والركض', 'التوازن', 'تطوير العضلات', 'اللياقة البدنية'],
  },
  {
    id: 5,
    name: 'القراءة والقصص',
    ageGroup: '4-5',
    description: 'سرد القصص وتطوير مهارات الاستماع والقراءة',
    icon: BookOpen,
    details: ['سرد القصص', 'القراءة المبكرة', 'فهم المقروء', 'خيال الطفل'],
  },
  {
    id: 6,
    name: 'الأشغال اليدوية',
    ageGroup: '4-5',
    description: 'عمل حرفي يطور الإبداع والدقة',
    icon: PenTool,
    details: ['القص واللصق', 'الطي', 'الكولاج', 'التصميم الإبداعي'],
  },
  {
    id: 7,
    name: 'المهارات الاجتماعية',
    ageGroup: '4-5',
    description: 'تعليم التعاون واللعب الجماعي',
    icon: Music,
    details: ['لعب جماعي', 'التعاون', 'المشاركة', 'الود بين الأطفال'],
  },
  {
    id: 8,
    name: 'الكتابة الأساسية',
    ageGroup: '5-6',
    description: 'تعليم الكتابة والتعبير الكتابي',
    icon: PenTool,
    details: ['كتابة الحروف', 'كتابة الكلمات', 'كتابة الجمل البسيطة', 'الإملاء'],
  },
  {
    id: 9,
    name: 'الرياضيات الأساسية',
    ageGroup: '5-6',
    description: 'العمليات الحسابية البسيطة والأشكال الهندسية',
    icon: Microscope,
    details: ['الجمع والطرح', 'الأشكال الهندسية', 'القياس', 'حل المسائل'],
  },
  {
    id: 10,
    name: 'العلوم المرحة',
    ageGroup: '5-6',
    description: 'تجارب علمية بسيطة وآمنة',
    icon: Microscope,
    details: ['التجارب البسيطة', 'الطبيعة', 'الملاحظة', 'الاستكشاف'],
  },
]

export default function ActivitiesPage() {
  const [selectedAge, setSelectedAge] = useState<string | null>(null)

  const filteredActivities = selectedAge ? allActivities.filter((a) => a.ageGroup === selectedAge) : allActivities

  const ageGroups = [
    { value: '3-4', label: '3-4 سنوات' },
    { value: '4-5', label: '4-5 سنوات' },
    { value: '5-6', label: '5-6 سنوات' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-4">الأنشطة والبرامج</h1>
            <p className="text-muted-foreground max-w-2xl">
              استكشف أنشطتنا المتنوعة المصممة لتطوير مهارات الأطفال في جميع المجالات
            </p>
          </motion.div>

          {/* Filter Section */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-12">
            <h2 className="text-lg font-semibold mb-4">اختر الفئة العمرية</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedAge(null)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedAge === null ? 'btn-primary' : 'btn-ghost border border-primary'
                }`}
              >
                الكل
              </button>
              {ageGroups.map((group) => (
                <button
                  key={group.value}
                  onClick={() => setSelectedAge(group.value)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    selectedAge === group.value ? 'btn-primary' : 'btn-ghost border border-primary'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <activity.icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">{activity.ageGroup} سنوات</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{activity.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{activity.description}</p>

                {/* Activity Details */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-primary mb-2">تتضمن:</p>
                  {activity.details.map((detail, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      {detail}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mt-20 pt-12 border-t border-border">
            <h2 className="text-3xl font-bold mb-8 text-center">فوائد الأنشطة</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: 'التطور الأكاديمي', description: 'تطوير مهارات القراءة والكتابة والحساب' },
                { title: 'الإبداع', description: 'تطوير الخيال والتفكير الإبداعي' },
                { title: 'المهارات الاجتماعية', description: 'تعلم التعاون والمشاركة والود' },
                { title: 'التطور الحركي', description: 'تقوية العضلات والتوازن واللياقة' },
              ].map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 text-center"
                >
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
