'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import { Award, Target, Users, BookMarked } from 'lucide-react'

const programs = [
  {
    id: 1,
    title: 'برنامج التطور الأساسي',
    ageGroup: '3-4 سنوات',
    description: 'برنامج شامل يركز على الأساسيات وتطوير المهارات الأولية',
    objectives: ['التعريف بالحروف والأرقام', 'تطوير المهارات الحركية', 'الاستقلالية الأولية'],
    skills: ['الكلام والاستماع', 'الحركات الأساسية', 'الألوان والأشكال', 'السلوك الإيجابي'],
    icon: BookMarked,
  },
  {
    id: 2,
    title: 'برنامج التطور الاجتماعي',
    ageGroup: '3-4 سنوات',
    description: 'برنامج يركز على تطوير المهارات الاجتماعية والعاطفية',
    objectives: ['بناء الثقة بالنفس', 'تعلم التعاون', 'فهم المشاعر'],
    skills: ['التواصل الاجتماعي', 'الرحمة والود', 'حل المشاكل البسيطة', 'الاستقلالية'],
    icon: Users,
  },
  {
    id: 3,
    title: 'برنامج القراءة المبكرة',
    ageGroup: '4-5 سنوات',
    description: 'برنامج متقدم يهيئ الأطفال للقراءة والكتابة',
    objectives: ['تطوير مهارات القراءة', 'الكتابة الأساسية', 'فهم النصوص'],
    skills: ['الحروف المنفصلة والمتصلة', 'الكلمات البسيطة', 'القراءة السلسة', 'الإملاء'],
    icon: BookMarked,
  },
  {
    id: 4,
    title: 'برنامج الرياضيات والعلوم',
    ageGroup: '5-6 سنوات',
    description: 'برنامج تحضيري للمدرسة يركز على الرياضيات والعلوم',
    objectives: ['الجمع والطرح', 'الأشكال الهندسية', 'الملاحظة العلمية'],
    skills: ['العمليات الحسابية', 'القياس', 'الفرز والتصنيف', 'التجارب البسيطة'],
    icon: Target,
  },
  {
    id: 5,
    title: 'برنامج الإعداد للمدرسة',
    ageGroup: '5-6 سنوات',
    description: 'برنامج شامل للإعداد الكامل للمدرسة الابتدائية',
    objectives: ['تطوير جميع المهارات الأكاديمية', 'الاستقلالية', 'الانضباط والالتزام'],
    skills: ['القراءة والكتابة والحساب', 'الانتباه والتركيز', 'المسؤولية', 'مهارات الدراسة'],
    icon: Award,
  },
]

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-4">البرامج التعليمية</h1>
            <p className="text-muted-foreground max-w-2xl">
              نقدم برامج تعليمية متخصصة لكل فئة عمرية موضوعة بعناية لتطوير قدرات الطفل الشاملة
            </p>
          </motion.div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {programs.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 flex flex-col h-full"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                    <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">{program.ageGroup}</span>
                  </div>
                  <program.icon className="w-8 h-8 text-secondary flex-shrink-0" />
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 flex-grow">{program.description}</p>

                {/* Objectives */}
                <div className="mb-6">
                  <h4 className="font-semibold text-sm mb-3 text-primary">الأهداف:</h4>
                  <ul className="space-y-2">
                    {program.objectives.map((objective, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="font-semibold text-sm mb-3 text-secondary">المهارات المكتسبة:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.skills.map((skill, j) => (
                      <span key={j} className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* How It Works Section */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="pt-16 border-t border-border">
            <h2 className="text-3xl font-bold mb-12 text-center">كيفية عمل البرامج</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  title: 'التقييم الأولي',
                  description: 'نقيم مستوى الطفل في اليوم الأول لتحديد البرنامج المناسب',
                },
                {
                  step: '2',
                  title: 'التخطيط الفردي',
                  description: 'نضع خطة تعليمية خاصة لكل طفل حسب احتياجاته',
                },
                {
                  step: '3',
                  title: 'التعليم التفاعلي',
                  description: 'نستخدم طرق تفاعلية وممتعة لتعليم الأطفال',
                },
                {
                  step: '4',
                  title: 'المتابعة المستمرة',
                  description: 'نتابع التطور باستمرار ونعدل البرنامج حسب الحاجة',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 text-center"
                >
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 glass-card p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">هل تريد أن تسجل طفلك الآن؟</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">اختر البرنامج المناسب لطفلك واحصل على أفضل تجربة تعليمية</p>
            <a href="/admission" className="btn-primary">
              ابدأ التسجيل
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
