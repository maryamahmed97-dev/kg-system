"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "motion/react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { strapiService } from "@/services/strapiService";
import { useNotificationStore } from "@/stores/notificationStore";

const admissionSchema = z.object({
  parentName: z.string().min(2, "الاسم يجب أن يكون على الأقل حرفين"),
  parentEmail: z.string().email("بريد إلكتروني غير صحيح"),
  parentPhone: z.string().min(10, "رقم الهاتف يجب أن يكون صحيح"),
  parentAddress: z.string().min(5, "العنوان يجب أن يكون أطول"),
  childName: z.string().min(2, "اسم الطفل يجب أن يكون على الأقل حرفين"),
  childBirthDate: z.string().min(1, "تاريخ الميلاد مطلوب"),
  childGender: z.enum(["male", "female"], {
    errorMap: () => ({ message: "اختر نوع الطفل" }),
  }),
  medicalNotes: z.string().optional(),
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

export default function AdmissionPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { addNotification } = useNotificationStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  const onSubmit = async (data: AdmissionFormData) => {
    setIsSubmitting(true);
    try {
      // Create Parent
      const parentResponse = await strapiService.createParent({
        fullName: data.parentName,
        email: data.parentEmail,
        phone: data.parentPhone,
        address: data.parentAddress,
      });
      console.log("Parent:", parentResponse);

      const birthDate = new Date(data.childBirthDate);

      const age = new Date().getFullYear() - birthDate.getFullYear();
      const parentId = parentResponse.data.id;

      // Create Child
      const childResponse = await strapiService.createChild({
        childName: data.childName,
        birthDate: data.childBirthDate,
        age,
        gender: data.childGender,
        medicalNotes: data.medicalNotes || "",
        parent: {
          connect: [parentId],
        },
      });
      console.log("Parent Response:", parentResponse.data);
      console.log("Child:", childResponse);
      // Create Application
      await strapiService.createApplication({
        applicationNumber: `APP-${Date.now()}`,
        applicationStatus: "under_review", // عدليها إذا كانت القيمة مختلفة عندك
        parent: parentResponse.data.documentId,
        child: childResponse.data.documentId,
      });

      setSubmitted(true);
      reset();

      addNotification({
        type: "success",
        message: "تم استقبال طلب التسجيل بنجاح. سيتم التواصل معك قريباً.",
        duration: 5000,
      });

      setTimeout(() => setSubmitted(false), 3000);
    } catch (error: any) {
      console.error("Registration Error:", error);
      console.log(JSON.stringify(error?.response?.data, null, 2));

      addNotification({
        type: "error",
        message: "حدث خطأ أثناء التسجيل. حاول مرة أخرى.",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
        <Header />
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 text-center"
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">شكراً لتسجيلك</h1>
            <p className="text-muted-foreground mb-6">
              تم استقبال طلب التسجيل بنجاح. سيتم التواصل معك قريباً على رقم
              الهاتف المسجل.
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                يمكنك متابعة حالة الطلب من خلال صفحة تتبع الحالة
              </p>
              <a
                href="/application-status"
                className="btn-primary inline-block"
              >
                تتبع الطلب
              </a>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header />

      <section className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">استمارة التسجيل</h1>
            <p className="text-muted-foreground">
              يرجى ملء البيانات التالية لتسجيل طفلك في روضتنا
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 space-y-8"
          >
            {/* Parent Information */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-primary">
                معلومات ولي الأمر
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    {...register("parentName")}
                    className="input-field"
                    placeholder="أدخل الاسم الكامل"
                  />
                  {errors.parentName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.parentName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    {...register("parentEmail")}
                    className="input-field"
                    placeholder="example@email.com"
                  />
                  {errors.parentEmail && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.parentEmail.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    {...register("parentPhone")}
                    className="input-field"
                    placeholder="+966 50 123 4567"
                  />
                  {errors.parentPhone && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.parentPhone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    العنوان
                  </label>
                  <input
                    type="text"
                    {...register("parentAddress")}
                    className="input-field"
                    placeholder="أدخل العنوان"
                  />
                  {errors.parentAddress && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.parentAddress.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Child Information */}
            <div className="pt-8 border-t border-border">
              <h2 className="text-2xl font-bold mb-6 text-primary">
                معلومات الطفل
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    اسم الطفل
                  </label>
                  <input
                    type="text"
                    {...register("childName")}
                    className="input-field"
                    placeholder="أدخل اسم الطفل"
                  />
                  {errors.childName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.childName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    تاريخ الميلاد
                  </label>
                  <input
                    type="date"
                    {...register("childBirthDate")}
                    className="input-field"
                  />
                  {errors.childBirthDate && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.childBirthDate.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    النوع
                  </label>
                  <select {...register("childGender")} className="input-field">
                    <option value="">اختر النوع</option>
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                  {errors.childGender && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.childGender.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2">
                  ملاحظات طبية (اختيارية)
                </label>
                <textarea
                  {...register("medicalNotes")}
                  className="input-field min-h-24"
                  placeholder="أي ملاحظات طبية مهمة يجب أن نعرفها"
                />
              </div>
            </div>

            {/* Terms */}
            <div className="pt-8 border-t border-border">
              <div className="flex items-start gap-3">
                <input type="checkbox" id="terms" className="mt-1" required />
                <label
                  htmlFor="terms"
                  className="text-sm text-muted-foreground"
                >
                  أوافق على الشروط والأحكام وسياسة الخصوصية
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-8 border-t border-border flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
              </button>
              <button type="reset" className="btn-ghost flex-1">
                مسح البيانات
              </button>
            </div>
          </motion.form>

          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 glass-card p-4 border-l-4 border-primary flex gap-4"
          >
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-2">ملاحظة مهمة</p>
              <p className="text-sm text-muted-foreground">
                سيتم مراجعة الطلب من قبل فريق الروضة وسيتم التواصل معك خلال 48
                ساعة على الأقل.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
