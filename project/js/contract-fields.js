/**
 * =========================================================
 *  مخطط حقول الاتفاقية الداخلية (Schema)
 * =========================================================
 * هذه المنصة مخصصة لغرض واحد فقط: إنشاء "اتفاقية داخلية"
 * (Internal Agreement) بين الطرف الأول (الشركة) والطرف الثاني.
 * لا يوجد أي نوع مستند آخر (لا عقد عمل ولا عقد تدريب وتأهيل)، ولا
 * يُعرض على المستخدم أي خيار لاختيار نوع المستند — القسم الوارد
 * أدناه (SX_AGREEMENT_SECTIONS) هو المخطط الوحيد في المنصة بالكامل.
 *
 * بيانات الطرف الأول (الشركة) لا تُدخل هنا؛ هي ثابتة من
 * js/company-config.js وتظهر تلقائيًا في كل اتفاقية دون أي حقل
 * إدخال خاص بها.
 *
 * أنواع الحقول المدعومة: text, textarea, number, date, select, email, tel, checkbox
 * =========================================================
 */

const SX_OPTIONS = {
  workNature: [
    { value: "onsite", ar: "حضوري", en: "On-site" },
    { value: "remote", ar: "عن بُعد", en: "Remote" },
    { value: "hybrid", ar: "هجين", en: "Hybrid" }
  ],
  idType: [
    { value: "national_id", ar: "رقم الهوية الوطنية", en: "National ID" },
    { value: "iqama", ar: "رقم الإقامة", en: "Iqama ID" },
    { value: "border_number", ar: "رقم الحدود", en: "Border Number" }
  ],
  nationality: [
    { value: "سعودي", ar: "سعودي", en: "Saudi" },
    { value: "مصري", ar: "مصري", en: "Egyptian" },
    { value: "يمني", ar: "يمني", en: "Yemeni" },
    { value: "أردني", ar: "أردني", en: "Jordanian" },
    { value: "سوري", ar: "سوري", en: "Syrian" },
    { value: "لبناني", ar: "لبناني", en: "Lebanese" },
    { value: "سوداني", ar: "سوداني", en: "Sudanese" },
    { value: "هندي", ar: "هندي", en: "Indian" },
    { value: "باكستاني", ar: "باكستاني", en: "Pakistani" },
    { value: "بنغلاديشي", ar: "بنغلاديشي", en: "Bangladeshi" },
    { value: "فلبيني", ar: "فلبيني", en: "Filipino" },
    { value: "أخرى", ar: "أخرى (حدد يدويًا)", en: "Other" }
  ],
  educationLevel: [
    { value: "ابتدائي", ar: "ابتدائي", en: "Elementary education" },
    { value: "متوسط", ar: "متوسط", en: "Intermediate education" },
    { value: "ثانوي", ar: "ثانوي", en: "High school education" },
    { value: "دبلوم", ar: "دبلوم", en: "Diploma" },
    { value: "بكالوريوس", ar: "بكالوريوس", en: "Bachelor's degree" },
    { value: "ماجستير", ar: "ماجستير", en: "Master's degree" },
    { value: "دكتوراه", ar: "دكتوراه", en: "Doctorate degree" },
    { value: "أخرى", ar: "أخرى", en: "Other" }
  ]
};

/**
 * المخطط الوحيد في المنصة بالكامل. مقسّم إلى أقسام إدخال (بعضها
 * يُجمَّع في قسم واحد داخل النموذج لتسهيل التعبئة، ثم يُعاد توزيعه
 * على أقسام العرض الرسمية الأربعة عشر داخل نص الاتفاقية نفسها —
 * راجع js/contract-template.js / sxBuildAgreementHTML لمعرفة كيف
 * يُستخدم كل حقل بالضبط).
 *
 * ممنوع أن يحتوي هذا المخطط على أي حقل خاص بعقد عمل: لا فترة تجربة،
 * لا أجر أساسي/إجمالي/صافي، لا ساعات عمل إضافية نظامية أو نسبة
 * تعويضها، لا إجازة سنوية كحق نظامي، لا مكافأة نهاية خدمة، لا
 * اشتراكات تأمينية، ولا أي إشارة لمنصة "قوى" أو نظام العمل السعودي.
 * المقابل المالي هنا "مقابل متفق عليه" حر الصياغة فقط.
 */
const SX_AGREEMENT_SECTIONS = [
  {
    id: "agreement_info",
    title: "١. بيانات الاتفاقية",
    icon: "🗓️",
    fields: [
      { id: "refNumber", label: "رقم الاتفاقية", type: "text", required: true, note: "رقم داخلي يُولَّد تلقائيًا، يمكنك تعديله" },
      { id: "executionDate", label: "تاريخ الاتفاقية", type: "date", required: true },
      { id: "startDate", label: "تاريخ البداية", type: "date", required: true },
      { id: "endDate", label: "تاريخ النهاية (اختياري)", type: "date", note: "اتركه فارغًا إن كانت الاتفاقية دون تاريخ نهاية محدد سلفًا." },
      { id: "executionLocation", label: "مكان الاتفاقية", type: "text", required: true }
    ]
  },
  {
    id: "party2",
    title: "٢. بيانات الطرف الثاني",
    icon: "🧑‍💼",
    fields: [
      { id: "employeeName", label: "الاسم", type: "text", required: true },
      { id: "nationality", label: "الجنسية", type: "select", options: "nationality", required: true, allowOther: true },
      { id: "idType", label: "نوع الهوية", type: "select", options: "idType", required: true, default: "national_id" },
      { id: "idNumber", label: "رقم الهوية", type: "text", required: true },
      { id: "mobile", label: "رقم الجوال", type: "tel", required: true },
      { id: "email", label: "البريد الإلكتروني", type: "email", required: true },
      { id: "educationLevel", label: "المؤهل", type: "select", options: "educationLevel" },
      { id: "speciality", label: "التخصص", type: "text" }
    ]
  },
  {
    id: "role",
    title: "٣. الدور والمسمى",
    icon: "🧩",
    fields: [
      { id: "roleTitle", label: "المسمى", type: "text", required: true, note: "الاسم المختصر لدور الطرف الثاني (مثال: منسّق تسويق، مساعد إداري...)." },
      { id: "roleDescription", label: "الدور", type: "textarea", note: "وصف موجز لطبيعة الدور، إن أردت توضيحه بأكثر من المسمى وحده." },
      { id: "department", label: "القسم (اختياري)", type: "text" },
      { id: "workField", label: "المجال (اختياري)", type: "text", note: "مثال: تسويق، تقنية معلومات، خدمة عملاء..." },
      { id: "workLocation", label: "مكان أداء المهام", type: "text", required: true },
      { id: "workNature", label: "طبيعة العمل", type: "select", options: "workNature", required: true, default: "onsite" },
      { id: "workDaysPerWeek", label: "أيام العمل (في الأسبوع)", type: "number", required: true, default: 5 },
      { id: "workHoursPerDay", label: "ساعات العمل (يوميًا)", type: "number", required: true, default: 8 }
    ]
  },
  {
    id: "tasks",
    title: "٤. المهام والمسؤوليات",
    icon: "📋",
    fields: [
      { id: "coreDuties", label: "المهام الأساسية", type: "textarea", required: true,
        note: "أدخل كل مهمة في سطر منفصل — يمكنك إضافة أي عدد من المهام، وستظهر مرقمة وواضحة داخل الاتفاقية كما كتبتها بالضبط." },
      { id: "additionalDuties", label: "المهام الإضافية (اختياري)", type: "textarea",
        note: "أي مهام أخرى يتم الاتفاق عليها، كل مهمة في سطر منفصل." }
    ]
  },
  {
    id: "duration",
    title: "٥. مدة الاتفاقية",
    icon: "⏳",
    fields: [
      { id: "durationNote", label: "ملاحظات متعلقة بالمدة (اختياري)", type: "textarea",
        note: "أي تفاصيل إضافية عن مدة الاتفاقية أو شروط تجديدها، إن وجدت. تاريخا البداية والنهاية يُؤخذان من القسم الأول." }
    ]
  },
  {
    id: "consideration",
    title: "٦. المقابل المالي",
    icon: "💰",
    fields: [
      { id: "considerationAmount", label: "المبلغ", type: "text", required: true, note: "اكتب المبلغ المتفق عليه بأسلوبك الحر (مثال: 5000 ريال). يظهر في الاتفاقية كـ\"المقابل المالي المتفق عليه\" فقط." },
      { id: "considerationFrequency", label: "دورية الدفع", type: "text", required: true, note: "مثال: شهريًا، عند إنجاز كل مهمة، دفعة واحدة..." },
      { id: "considerationDueDate", label: "تاريخ الاستحقاق", type: "text", note: "مثال: نهاية كل شهر ميلادي، خلال 5 أيام من تسليم العمل..." },
      { id: "considerationNote", label: "ملاحظات (اختياري)", type: "textarea" }
    ]
  },
  {
    id: "benefits",
    title: "٧. المزايا الإضافية (اختياري)",
    icon: "🎁",
    fields: [
      { id: "additionalBenefits", label: "تفاصيل المزايا الإضافية", type: "textarea",
        note: "اكتب أي مزايا أو مكافآت أو زيادات متفق عليها بأسلوبك الحر، دون نسب أو مبالغ افتراضية. مثال: \"في حال زيادة نطاق المهام أو المسؤوليات، يمكن الاتفاق على مكافأة أو زيادة إضافية بما يتناسب مع المهام والمسؤوليات الموكلة.\"" }
    ]
  },
  {
    id: "obligations",
    title: "٨. التزامات الطرفين",
    icon: "🤝",
    fields: [
      { id: "firstPartyObligations", label: "التزامات الطرف الأول", type: "textarea", note: "كل التزام في سطر منفصل." },
      { id: "secondPartyObligations", label: "التزامات الطرف الثاني", type: "textarea", required: true, note: "كل التزام في سطر منفصل." }
    ]
  },
  {
    id: "confidentiality",
    title: "٩. السرية",
    icon: "🔒",
    fields: [
      { id: "confidentialityTerms", label: "شروط السرية", type: "textarea", required: true,
        default: "يلتزم الطرف الثاني بالمحافظة على سرية جميع المعلومات والبيانات والمستندات والمشاريع التي يطّلع عليها بسبب هذه الاتفاقية، وعدم إفشائها لأي طرف ثالث دون موافقة كتابية من الطرف الأول.",
        note: "نص افتراضي قابل للتعديل بالكامل." }
    ]
  },
  {
    id: "termination",
    title: "١٠. إنهاء الاتفاقية",
    icon: "🔚",
    fields: [
      { id: "terminationMechanism", label: "آلية الإنهاء", type: "textarea", required: true, note: "كيف يمكن لأي من الطرفين إنهاء هذه الاتفاقية، وأي شروط متفق عليها لذلك." }
    ]
  },
  {
    id: "general",
    title: "١١. أحكام عامة (اختياري)",
    icon: "📎",
    fields: [
      { id: "generalProvisionsNote", label: "شروط أو ملاحظات إضافية", type: "textarea" }
    ]
  }
];
