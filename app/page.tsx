'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'motion/react'
import Link from 'next/link'
import { ArrowRight, Award, BookOpen, Heart, Music, Paintbrush, ShieldCheck, Sparkles, Star, Users } from 'lucide-react'

const kidImages = [
  {
    src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85',
    alt: 'أطفال يضحكون في نشاط تعليمي مبهج',
  },
  {
    src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=900&q=85',
    alt: 'طفلة ترسم بألوان مبهجة',
  },
  {
    src: 'https://images.unsplash.com/photo-1587402092301-725e37c70fd8?auto=format&fit=crop&w=900&q=85',
    alt: 'أطفال يلعبون ويتعلمون معا',
  },
]

export default function Home() {
  const activities = [
    {
      group: '3-4 سنوات',
      items: ['الألوان', 'الحروف', 'الرسم', 'الأغاني التعليمية', 'الأنشطة الحركية'],
      icon: Paintbrush,
    },
    {
      group: '4-5 سنوات',
      items: ['القراءة', 'الأرقام', 'الأشغال اليدوية', 'المهارات الاجتماعية'],
      icon: BookOpen,
    },
    {
      group: '5-6 سنوات',
      items: ['الكتابة', 'الرياضيات الأساسية', 'العلوم', 'الاستعداد للمدرسة'],
      icon: Award,
    },
  ]

  const testimonials = [
    {
      name: 'فاطمة أحمد',
      text: 'مكان دافئ ومبهج. ابني أصبح أكثر ثقة وحماسًا للتعلم كل يوم.',
      rating: 5,
    },
    {
      name: 'محمد علي',
      text: 'المعلمات محترفات والأنشطة متنوعة، والألوان الجديدة في المكان مفرحة جدًا للأطفال.',
      rating: 5,
    },
    {
      name: 'نور سارة',
      text: 'الاهتمام بالطفل واضح في كل تفصيلة. تجربة مطمئنة ومبهجة.',
      rating: 5,
    },
  ]

  const ageGroups = [
    { age: '3-4 سنوات', description: 'مرحلة الاكتشاف الأولى والتعرف على الحروف والأرقام باللعب' },
    { age: '4-5 سنوات', description: 'تنمية المهارات الأكاديمية والاجتماعية من خلال أنشطة عملية' },
    { age: '5-6 سنوات', description: 'الاستعداد للمدرسة والقراءة والكتابة بثقة وفضول' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-primary/10">
      <Header />

      <section className="relative overflow-hidden pt-12 pb-16 md:pt-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/30 px-4 py-2 text-sm font-bold text-secondary-foreground">
              <Sparkles className="h-4 w-4 text-secondary-foreground" />
              حضانة fresh children
            </span>
            <h1 className="section-title mb-6 text-primary">بداية مبهجة لطفلك مع fresh children</h1>
            <p className="section-subtitle mb-8">
              بيئة آمنة وحيوية تجمع بين اللعب والتعلم، بألوان صفراء وخضراء مبهجة وأنشطة تساعد الأطفال على النمو بثقة وفرح.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/admission" className="btn-primary inline-flex items-center justify-center gap-2">
                طلب التحاق <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#about" className="btn-ghost inline-flex items-center justify-center gap-2">
                اعرف المزيد <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hero-photo-wrap"
          >
            <img src={kidImages[0].src} alt={kidImages[0].alt} className="hero-photo" />
            <div className="hero-badge">
              <Users className="h-5 w-5 text-primary" />
              <span>مجتمع تعليمي ملون وآمن</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="page-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <h2 className="section-title mb-4 text-center">عن حضانتنا</h2>
            <p className="section-subtitle mx-auto mb-12 max-w-2xl text-center">
              نرعى فضول الأطفال ونبني يومهم حول اللعب، الفن، الحركة، والمهارات الأولى في القراءة والحساب.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                { icon: Heart, title: 'رعاية دافئة', description: 'فريق يهتم براحة الطفل وشعوره بالأمان.' },
                { icon: ShieldCheck, title: 'بيئة آمنة', description: 'مساحات منظمة تناسب حركة الأطفال واستكشافهم.' },
                { icon: Star, title: 'تعلم ممتع', description: 'أنشطة ملونة تجعل كل يوم فرصة جديدة للنمو.' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 text-center"
                >
                  <item.icon className="mx-auto mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-12 text-center">صور من عالم الأطفال</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {kidImages.map((image, i) => (
              <motion.figure
                key={image.src}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                viewport={{ once: true }}
                className="photo-card"
              >
                <img src={image.src} alt={image.alt} />
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-12 text-center">الفئات العمرية</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ageGroups.map((group, i) => (
              <motion.div
                key={group.age}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <span className="text-2xl font-bold text-secondary-foreground">{group.age.split('-')[0]}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{group.age}</h3>
                <p className="text-muted-foreground">{group.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-12 text-center">الأنشطة والبرامج</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card p-6"
              >
                <activity.icon className="mb-4 h-12 w-12 text-secondary-foreground" />
                <h3 className="mb-4 text-lg font-semibold">{activity.group}</h3>
                <ul className="space-y-2">
                  {activity.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-12 text-center">شروط الالتحاق</h2>
          <div className="glass-card mx-auto max-w-3xl p-8">
            <ul className="space-y-4">
              {[
                'أن يكون الطفل في السن المناسب من 3 إلى 6 سنوات.',
                'تقديم شهادة ميلاد الطفل.',
                'تقديم شهادة تطعيمات حديثة.',
                'استكمال استمارة طلب الالتحاق بالبيانات الصحيحة.',
                'موافقة ولي الأمر على الشروط والأحكام.',
              ].map((condition, i) => (
                <li key={condition} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm text-white">
                    {i + 1}
                  </span>
                  <span>{condition}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-12 text-center">آراء أولياء الأمور</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card p-6"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">{testimonial.text}</p>
                <p className="text-sm font-semibold">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="cta-panel p-10 text-center md:p-12">
            <Music className="mx-auto mb-4 h-10 w-10 text-secondary-foreground" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">جاهزون ليوم أول مليء بالفرح؟</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              قدّم طلب التحاق طفلك الآن وابدأ رحلة تعليمية مبهجة مع fresh children.
            </p>
            <Link href="/admission" className="btn-primary">
              طلب التحاق
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
