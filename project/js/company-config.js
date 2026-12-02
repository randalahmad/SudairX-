/**
 * =========================================================
 *  إعدادات شركة سدير إكس (الطرف الأول) - عدّل هنا فقط
 * =========================================================
 * هذا الملف هو المصدر الوحيد لبيانات الشركة الثابتة التي تظهر
 * تلقائيًا في كل عقد جديد دون الحاجة لإدخالها يدويًا في كل مرة.
 *
 * لتحديث أي بيانات (رقم السجل التجاري، العنوان، الممثل النظامي...)
 * عدّل القيم أدناه فقط، وسيتم تحديثها في كل العقود الجديدة تلقائيًا.
 *
 * ملاحظة: تعديل هذا الملف لا يغيّر العقود المُنشأة مسبقًا (فهي
 * محفوظة كنسخة بياناتها كاملة وقت الإنشاء) بل يؤثر على العقود
 * الجديدة فقط.
 * =========================================================
 */

const SX_COMPANY = {
  // الاسم الرسمي للمنشأة (يظهر في العقد كـ "الطرف الأول")
  nameAr: "شركة سودايراكس",
  nameEn: "Sudair X",

  // نوع المنشأة
  establishmentTypeAr: "شركة",
  establishmentTypeEn: "Company",

  // الأرقام والسجلات الرسمية
  crNumber: "",                 // السجل التجاري - أدخله هنا
  unifiedNationalNumber: "7052468639",   // الرقم الوطني الموحد
  nationalAddress: "RAYA3654",           // العنوان الوطني المختصر

  // العنوان التفصيلي (يظهر في ترويسة النظام وليس بالضرورة داخل نص العقد)
  addressAr: "الرياض، المملكة العربية السعودية",
  addressEn: "Riyadh, Kingdom of Saudi Arabia",

  // بيانات التواصل
  phone: "+966 10 345 67 89",
  mobile: "+966 54 288 11 33",
  email: "Sudairxs@gmail.com",

  // الممثل النظامي الذي يوقّع نيابة عن الشركة
  representativeName: "خالد القرني",
  representativeIdNumber: "1122746637",
  representativeCapacityAr: "الرئيس التنفيذي",
  representativeCapacityEn: "Chief Executive Officer",
  representativeCapacityDocumentAr: "التفويض لدى الجهة",
  representativeCapacityDocumentEn: "Power of Attorney with the Entity",

  // الشعار المستخدم في رأس المنصة والعقد
  // ملاحظة: تُستخدم نسخة base64 المضمّنة في js/assets-inline.js (وليس مسار
  // ملف خارجي)، لأن تصدير PDF يفشل أحيانًا عند فتح الملفات مباشرة بدون
  // سيرفر محلي (file://) إن اعتمد على تحميل صور خارجية أثناء الرسم على canvas.
  logoPrimary: SX_ASSETS.logoPrimary,
  logoIcon: SX_ASSETS.logoIcon,
  logoPrimaryWhite: SX_ASSETS.logoPrimaryWhite,
  logoIconWhite: SX_ASSETS.logoIconWhite,

  // ختم الشركة الرسمي وتوقيع الممثل النظامي (خالد القرني)
  // تُستخدم لتذييل خانة "الطرف الأول" تلقائيًا في كل عقد يصدر من
  // المنصة، فلا حاجة لتوقيع/ختم يدوي في كل مرة. لاستبدالهما مستقبلاً
  // (مثلاً عند تغيير الممثل النظامي)، استبدل قيمتي stampKhaled و
  // signatureKhaled في js/assets-inline.js بنفس الطريقة المتبعة مع
  // الشعارات، مع تحديث representativeName أعلاه إذا لزم.
  companyStamp: SX_ASSETS.stampKhaled,
  representativeSignature: SX_ASSETS.signatureKhaled,

  // إعدادات افتراضية للعقد (يمكن تعديلها من نموذج إنشاء العقد لكل عقد على حدة)
  defaults: {
    executionLocationAr: "الرياض",
    executionLocationEn: "Riyadh",
    workLocationAr: "الرياض",
    workLocationEn: "Riyadh",
    workDaysPerWeek: 5,
    workHoursPerDay: 8
  },

  // بادئة الرقم المرجعي الداخلي للاتفاقيات
  referencePrefix: "SX"
};
