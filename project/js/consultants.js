const SX_CONSULTANT_TITLE = 'اتفاقية انضمام المستشارين إلى منصة سدير إكس';
const SX_CONSULTANT_VERSION = 'consultants-review-2026-12-01';
// Clauses added in 2026-12-01 apply only to agreements saved with this template version or later.
const SX_CONSULTANT_CLAUSES_2026_12_01 = 'consultants-review-2026-12-01';
const SX_CONSULTANT_SECTIONS = [
  { id:'agreement', title:'١. بيانات الاتفاقية', icon:'📄', fields:[
    {id:'refNumber',label:'رقم الاتفاقية',type:'text',required:true},
    {id:'executionDate',label:'تاريخ الاتفاقية',type:'date',required:true},
    {id:'effectiveDate',label:'تاريخ السريان',type:'date',required:true,note:'يُعتمد عند قبول الاتفاقية؛ حفظ المسودة لا يعني قبولها.'},
    {id:'disputeCity',label:'مدينة تسوية النزاع',type:'text',required:true,default:'الرياض'},
    {id:'durationTerms',label:'مدة الاتفاقية',type:'text',required:true,default:'غير محددة'}
  ]},
  {id:'consultant',title:'٢. بيانات المستشار',icon:'👤',fields:[
    {id:'employeeName',label:'اسم المستشار الكامل',type:'text',required:true},
    {id:'idNumber',label:'رقم الهوية / الإقامة',type:'text',required:true},
    {id:'roleTitle',label:'التخصص الاستشاري',type:'text',required:true},
    {id:'qualifications',label:'المؤهلات والخبرات',type:'textarea',required:true},
    {id:'email',label:'البريد الإلكتروني',type:'email',required:true},
    {id:'mobile',label:'رقم التواصل',type:'tel',required:true},
    {id:'address',label:'العنوان',type:'text',required:true},
    {id:'licenseType',label:'نوع الوثيقة المهنية',type:'select',required:true,options:[{value:'وثيقة عمل حر',ar:'وثيقة عمل حر'},{value:'سجل تجاري',ar:'سجل تجاري'},{value:'ترخيص مهني',ar:'ترخيص مهني'}]},
    {id:'licenseNumber',label:'رقم الوثيقة',type:'text',required:true},
    {id:'licenseExpiry',label:'تاريخ انتهاء الوثيقة',type:'date',required:true}
  ]},
  {id:'finance',title:'٣. الملحق المالي',icon:'💰',fields:[
    {id:'feeType',label:'طريقة احتساب المقابل',type:'select',required:true,default:'percentage',options:[{value:'percentage',ar:'نسبة مئوية'},{value:'fixed',ar:'مبلغ ثابت لكل جلسة مكتملة'}]},
    {id:'consultantPercent',label:'نسبة المستشار (%)',type:'number',min:1,max:99,step:'0.01',default:60,dependsOn:{field:'feeType',value:'percentage'}},
    {id:'platformPercent',label:'نسبة سدير إكس (%)',type:'number',min:1,max:99,step:'0.01',default:40,dependsOn:{field:'feeType',value:'percentage'}},
    {id:'fixedFee',label:'المبلغ الثابت للمستشار لكل جلسة (ريال)',type:'number',min:0.01,step:'0.01',required:true,dependsOn:{field:'feeType',value:'fixed'}},
    {id:'fixedPlatformTerms',label:'مقابل المنصة وآلية الاسترداد الجزئي في وضع المبلغ الثابت',type:'textarea',required:true,dependsOn:{field:'feeType',value:'fixed'},note:'حدد مقابل المنصة وتسوية نصيب كل طرف عند الاسترداد الجزئي؛ لا تُطبق النسب المئوية مع المبلغ الثابت.'},
    {id:'vatStatus',label:'حالة خضوع المقابل لضريبة القيمة المضافة',type:'select',required:true,options:[{value:'خاضع للضريبة وفق المعالجة الضريبية المعتمدة',ar:'خاضع للضريبة'},{value:'معفى وفق المعالجة الضريبية المعتمدة',ar:'معفى'},{value:'غير خاضع وفق المعالجة الضريبية المعتمدة',ar:'غير خاضع'}]},
    {id:'taxRegistration',label:'حالة تسجيل المستشار في ضريبة القيمة المضافة',type:'select',required:true,options:[{value:'registered',ar:'مسجل'},{value:'unregistered',ar:'غير مسجل'}]},
    {id:'taxNumber',label:'الرقم الضريبي للمستشار',type:'text',required:true,dependsOn:{field:'taxRegistration',value:'registered'}},
    {id:'invoiceIssuer',label:'الطرف المسؤول عن إصدار الفاتورة',type:'select',required:true,options:[{value:'سدير إكس',ar:'سدير إكس'},{value:'المستشار',ar:'المستشار'},{value:'كل طرف عن المقابل المستحق له',ar:'كل طرف عن المقابل المستحق له'}]},
    {id:'invoiceRequirements',label:'متطلبات إصدار الفواتير والمعالجة الضريبية المعتمدة',type:'textarea',required:true,note:'تُحدد بعد المراجعة الضريبية بحسب حالة التسجيل والأنظمة المعمول بها.'},
    {id:'iban',label:'آيبان المستشار',type:'text',required:true},
    {id:'penaltyType',label:'نوع الشرط الجزائي',type:'select',required:true,default:'amount',options:[{value:'amount',ar:'مبلغ ثابت بالريال'},{value:'percentage',ar:'نسبة مئوية'}]},
    {id:'penaltyValue',label:'مبلغ / نسبة الشرط الجزائي',type:'number',min:0.01,step:'0.01',required:true},
    {id:'penaltyBasis',label:'أساس احتساب نسبة الشرط الجزائي',type:'text',required:true,dependsOn:{field:'penaltyType',value:'percentage'}},
    {id:'financialNotes',label:'شروط مالية إضافية (اختياري)',type:'textarea'}
  ]}
];

// Fixed clauses 1-13. Each agreement may store its own edited text (fields clause1..clause13);
// an empty field falls back to this default. Tokens in braces are filled from the agreement data.
// Items/paragraphs marked g:1 belong to the 2026-12-01 additions and appear only from that template version.
const SX_CONSULTANT_CLAUSES = [
  {n:"١",title:"موضوع الاتفاقية",blocks:[
    {p:"تنظم هذه الاتفاقية العلاقة بين المنصة والمستشار، وتحدد حقوق والتزامات الطرفين فيما يتعلق بتقديم الخدمات الاستشارية عبر منصة سدير إكس."},
    {p:"وتُعد العلاقة بين الطرفين علاقة تعاقدية مستقلة، ولا تنشئ بذاتها علاقة عمل أو توظيف أو وكالة، ما لم ينص اتفاق مستقل أو يقتضِ النظام خلاف ذلك."}
  ]},
  {n:"٢",title:"تسجيل المستشار واعتماد الحساب",blocks:[
    {p:"يلتزم المستشار بتقديم بيانات صحيحة ومحدثة، تشمل معلوماته الشخصية والمهنية وتخصصاته وخبراته ومؤهلاته. ويحق للمنصة مراجعة طلب الانضمام والتحقق من البيانات والمستندات المقدمة قبل اعتماد الحساب."},
    {p:"لا يحق للمستشار البدء بتقديم خدماته عبر المنصة إلا بعد اعتماد حسابه والموافقة على الاتفاقية والملحق المالي الخاص به."},
    {p:"يقر المستشار بأنه يمتلك وثيقة عمل حر أو سجلًا تجاريًا أو ترخيصًا مهنيًا ساري المفعول، بحسب ما يتطلبه نشاطه، وأنه لا توجد قيود من جهة عمله تمنعه من تقديم الخدمات الاستشارية، وأن جميع البيانات والمستندات المقدمة صحيحة ومحدثة."}
  ]},
  {n:"٣",title:"التزامات المستشار",blocks:[
    {l:[{s:"تقديم الخدمات الاستشارية بمهنية وجودة تتناسب مع تخصصه وخبراته."},{s:"الالتزام بالمواعيد المحددة للجلسات الاستشارية والحجوزات المؤكدة."},{s:"تقديم معلومات وتوصيات مهنية ضمن نطاق اختصاصه، دون تقديم ضمانات غير واقعية بشأن النتائج."},{s:"المحافظة على سرية معلومات العملاء والبيانات التي يطلع عليها أثناء تقديم الاستشارات."},{s:"عدم استخدام بيانات العملاء لأغراض شخصية أو تجارية خارج نطاق الخدمات المتفق عليها."},{s:"عدم توجيه أو تحويل العملاء الذين تم الوصول إليهم من خلال المنصة لإتمام الحجوزات أو المدفوعات خارجها بقصد تجاوز حقوق المنصة المالية. يستمر هذا الالتزام لمدة 12 شهرًا بعد انتهاء الاتفاقية. الشرط الجزائي المتفق عليه عند المخالفة هو {الشرط الجزائي}، وفق الضوابط النظامية. ويحق للمنصة إيقاف حساب المستشار عند ثبوت المخالفة وفق شروط الاتفاقية وإجراءات الإشعار والتصحيح الواردة في البند 10."},{s:"إبلاغ المنصة عند تعذر حضور أي جلسة أو الحاجة إلى إعادة جدولتها."},{s:"الالتزام بالأنظمة واللوائح المعمول بها في المملكة العربية السعودية، والحصول على التراخيص المهنية اللازمة متى تطلب النشاط ذلك."},{s:"عدم استخدام اسم المنصة أو هويتها في أي نشاط أو إعلان خارج نطاق التعاون دون موافقة مسبقة. ويرخص المستشار للمنصة باستخدام اسمه وصورته ونبذته التعريفية لأغراض عرض خدماته والتسويق لها. ينتهي هذا الترخيص بانتهاء الاتفاقية، مع مراعاة الحقوق والالتزامات النظامية."},{s:"يلتزم المستشار بتقديم جلسة استشارية مجانية واحدة شهريًا لأحد عملاء منصة سدير إكس، على أن تتولى المنصة تحديد العميل المستفيد والتنسيق مع المستشار بشأن موعد الجلسة.",g:1}]}
  ]},
  {n:"٤",title:"التزامات المنصة",blocks:[
    {l:[{s:"توفير البيئة الإلكترونية اللازمة لعرض الخدمات الاستشارية وتنظيم الحجوزات."},{s:"تمكين العملاء من الاطلاع على الخدمات المتاحة وحجز الجلسات وفق آلية المنصة."},{s:"إدارة عمليات الحجز والدفع والإشعارات المرتبطة بالجلسات."},{s:"احتساب المستحقات المالية للمستشار وفق الاتفاق المالي المعتمد بين الطرفين."},{s:"صرف مستحقات المستشار خلال 15 يومًا من تاريخ استلام المنصة للمبلغ من العميل، بشرط استحقاق المبلغ وفق الاتفاقية وتسوية أي استردادات قائمة."},{s:"المحافظة على سرية بيانات المستشار والعملاء وفق الأنظمة وسياسة الخصوصية المعتمدة."},{s:"إشعار المستشار بالتغييرات الجوهرية التي تؤثر في تقديم خدماته أو حقوقه المالية."}]},
    {p:"ولا تلتزم المنصة بضمان عدد معين من العملاء أو الحجوزات أو تحقيق دخل محدد للمستشار."}
  ]},
  {n:"٥",title:"المقابل المالي ونسب الاستحقاق",blocks:[
    {p:"يُحدد المقابل المالي لكل مستشار بشكل مستقل وفق الاتفاق بينه وبين منصة سدير إكس. وتقتصر طريقة الاحتساب على نسبة مئوية من قيمة الجلسات الاستشارية أو مبلغ ثابت عن كل جلسة استشارية مكتملة، بحسب الاختيار المثبت في الملحق المالي."},
    {p:"{المقابل المالي}"},
    {p:"تُوثق التفاصيل المالية في ملحق مستقل مرتبط بهذه الاتفاقية، يحدد المقابل المالي وآلية احتسابه ومواعيد صرفه. ولا يجوز تعديل المقابل المالي المتفق عليه إلا بموافقة الطرفين، ولا تسري التعديلات بأثر رجعي على الجلسات المنفذة قبل اعتمادها."},
    {p:"يتحمل كل طرف مسؤولية التزاماته الضريبية وفق الأنظمة المعمول بها. وتحدد متطلبات إصدار الفواتير بحسب حالة التسجيل الضريبي والمعالجة الضريبية المعتمدة في الملحق المالي."},
    {p:"حالة خضوع المقابل: {حالة الضريبة}. الطرف المسؤول عن إصدار الفاتورة: {مصدر الفاتورة}. متطلبات الفواتير: {متطلبات الفواتير}"},
    {p:"يتولى المستشار تحديد أسعار جلساته الاستشارية المقدمة عبر منصة سدير إكس، وتُحتسب المستحقات المالية للطرفين وفق النسب المتفق عليها في الملحق المالي الخاص بالمستشار.",g:1}
  ]},
  {n:"٦",title:"المستحقات المالية والصرف",blocks:[
    {p:"تُحتسب مستحقات المستشار بناءً على الجلسات الاستشارية المستحقة للدفع وفق الملحق المالي المعتمد، ويرتبط صرفها باستلام المنصة للمبالغ من العميل واستحقاقها، خلال 15 يومًا وفق شروط الاتفاقية، وبعد تسوية عمليات الإلغاء والاسترداد والخصومات المسموح بها نظامًا والمتفق عليها."},
    {p:"يلتزم المستشار بتقديم بيانات بنكية صحيحة لاستلام مستحقاته. وتتيح المنصة للمستشار الاطلاع على تفاصيل الجلسات والمبالغ المستحقة له من خلال لوحة حسابه أو كشف مالي دوري."},
    {p:"لا تفرض غرامات تأخير مالية لمجرد التأخر في سداد المبالغ. وتُعالج حالات التأخير بالإشعار أو تعليق الخدمات أو تسوية المبالغ المستحقة من الدفعات القادمة، وفق الضوابط النظامية وشروط الاتفاقية."}
  ]},
  {n:"٧",title:"إلغاء الجلسات وإعادة جدولتها",blocks:[
    {p:"تخضع عمليات إلغاء الجلسات أو إعادة جدولتها لسياسة الحجوزات والإلغاء المعتمدة في المنصة والمعلنة للمستشار والعميل. وفي حال تعذر حضور المستشار لجلسة مؤكدة، يلتزم بإشعار المنصة في أقرب وقت ممكن لاتخاذ الإجراء المناسب."},
    {p:"إذا أُلغيت الجلسة أو استُرد مبلغها، تتم معالجة مستحقات الطرفين وفق السياسة المعتمدة والملحق المالي، مع مراعاة حقوق العملاء والأنظمة ذات العلاقة. الجلسة المستردة بالكامل لا تحتسب عنها عمولة أو مستحقات لأي من الطرفين. وإذا سبق صرف مستحقات المستشار عن جلسة استُرد مبلغها، تتم تسوية المبلغ المستحق من دفعاته القادمة وفق الاتفاقية."},
    {p:"{الاسترداد الجزئي}"},
    {p:"عند تغيب المستشار عن جلسة مؤكدة دون عذر مقبول، يحق للمنصة اتخاذ الإجراء المناسب، بما في ذلك إعادة الجدولة أو إعادة المبلغ للعميل."}
  ]},
  {n:"٨",title:"السرية وحماية البيانات",blocks:[
    {p:"يلتزم الطرفان بالمحافظة على سرية جميع المعلومات والبيانات غير العامة التي يتم الاطلاع عليها بسبب هذه الاتفاقية. ويشمل ذلك بيانات العملاء، والمعلومات التجارية، والتفاصيل المالية، والمستندات، والمعلومات المتبادلة أثناء الجلسات الاستشارية."},
    {p:"لا يجوز الإفصاح عن هذه المعلومات أو استخدامها خارج نطاق تنفيذ الاتفاقية إلا بموافقة صاحب الصلاحية أو عند وجود مسوغ نظامي. ويلتزم الطرفان بأحكام نظام حماية البيانات الشخصية والأنظمة ذات العلاقة."},
    {p:"تكون سدير إكس جهة تحكم في بيانات العملاء التي تجمعها وتحدد أغراض معالجتها، ويكون المستشار جهة معالجة للبيانات التي يتعامل معها نيابة عن المنصة ووفق تعليماتها. وتراعى الحالات التي يحدد فيها المستشار أغراض المعالجة بصورة مستقلة، ويتحمل فيها التزاماته بحسب دوره الفعلي وفق الأنظمة."},
    {p:"يلتزم المستشار بعدم الاحتفاظ ببيانات العملاء بعد انتهاء الحاجة إليها، إلا عند وجود مسوغ نظامي، وبإبلاغ المنصة فور اكتشاف أي تسرب أو وصول غير مصرح به للبيانات."},
    {p:"ويستمر الالتزام بالسرية بعد انتهاء الاتفاقية، ما دامت المعلومات تتمتع بطبيعتها السرية أو بالحماية النظامية."}
  ]},
  {n:"٩",title:"المسؤولية المهنية",blocks:[
    {p:"يتحمل المستشار مسؤولية صحة المعلومات المهنية التي يقدمها ضمن نطاق اختصاصه، ومدى التزامه بالمعايير والأنظمة التي تحكم نشاطه، ويتحمل المسؤولية المهنية عن الآراء والتوصيات التي يقدمها."},
    {p:"وتتولى المنصة توفير الوسائل التقنية والتنظيمية لعرض الخدمات وإدارة الحجوزات، ولا تكون طرفًا في تقديم الرأي المهني نفسه، ولا يعني ذلك ضمان النتائج المترتبة على تطبيق توصيات المستشار."},
    {p:"ولا يعفي هذا البند أيًا من الطرفين من المسؤوليات التي تفرضها عليه الأنظمة المعمول بها."}
  ]},
  {n:"١٠",title:"مدة الاتفاقية وإنهاؤها",blocks:[
    {p:"تبدأ هذه الاتفاقية من تاريخ قبولها إلكترونيًا، ويثبت تاريخ السريان المعتمد في الملحق المالي. تاريخ السريان: {تاريخ السريان}. وتستمر لمدة {مدة الاتفاقية} وفق اتفاق الطرفين. ويجوز لأي طرف إنهاء الاتفاقية بإشعار الطرف الآخر قبل 30 يومًا."},
    {p:"يحق للمنصة تعليق حساب المستشار أو إيقاف تقديم خدماته أو إنهاء الاتفاقية عند وقوع مخالفة، بعد إشعاره بها ومنحه مهلة 7 أيام لتصحيحها. وتستثنى المخالفات الجسيمة، مثل الإخلال بالسرية أو إساءة استخدام بيانات العملاء أو تقديم بيانات مضللة أو مخالفة الأنظمة، من مهلة التصحيح متى استدعت طبيعتها اتخاذ إجراء فوري، مع مراعاة حقوق الطرفين."},
    {p:"عند انتهاء الاتفاقية، تتم تسوية المستحقات المالية القائمة، ويُنظم استكمال الجلسات المؤكدة قبل إنهاء العلاقة، ما لم توجد أسباب نظامية أو مهنية تمنع ذلك، وتُعالج الحجوزات بما يحفظ حقوق العملاء والطرفين."}
  ]},
  {n:"١١",title:"تعديل الاتفاقية",blocks:[
    {p:"يجوز للمنصة تحديث الشروط التنظيمية لهذه الاتفاقية، على أن يتم إشعار المستشار بالتعديلات الجوهرية قبل سريانها بمدة لا تقل عن 30 يومًا. ولا يجوز تعديل المقابل المالي الخاص بالمستشار إلا بموافقته الصريحة. ولا تطبق التعديلات المالية بأثر رجعي على الجلسات المنفذة قبل اعتمادها."},
    {p:"وفي حال عدم موافقة المستشار على التعديلات الجوهرية، يجوز له إنهاء الاتفاقية وفق أحكامها، دون الإخلال بحقوقه المالية السابقة."}
  ]},
  {n:"١٢",title:"الأنظمة وحل النزاعات",blocks:[
    {p:"تخضع هذه الاتفاقية للأنظمة المعمول بها في المملكة العربية السعودية. وفي حال نشوء أي خلاف يتعلق بتفسير الاتفاقية أو تنفيذها، يسعى الطرفان إلى تسويته وديًا خلال 30 يومًا من تاريخ الإشعار بالنزاع. وعند تعذر التسوية يُحال النزاع إلى المحكمة المختصة وفق الأنظمة السعودية. المدينة المحددة: {مدينة النزاع}، مع مراعاة قواعد الاختصاص القضائي."},
    {p:"لا يطبق التحكيم إلا إذا اتفق الطرفان عليه صراحةً باتفاق تحكيم مستوفٍ للمتطلبات النظامية."}
  ]},
  {n:"١٣",title:"الإقرار والموافقة الإلكترونية",blocks:[
    {p:"يقر المستشار بأنه اطلع على جميع بنود هذه الاتفاقية والملحق المالي المرتبط بها، وفهم محتواهما ووافق عليهما. ويُعد قبول المستشار إلكترونيًا موافقة تعاقدية موثقة، وفق متطلبات نظام التعاملات الإلكترونية والأنظمة ذات العلاقة."},
    {p:"وتحتفظ المنصة بسجل الموافقة الإلكترونية ونسخة الاتفاقية المعتمدة، وتُوثق الموافقة وفق الآلية المعتمدة في النظام."},
    {p:"أقر بأنني قرأت الاتفاقية والملحق المالي الخاص بي وأوافق على بنودهما."}
  ]}
];
const SX_CONSULTANT_CLAUSE_TOKENS = ['{الشرط الجزائي}','{المقابل المالي}','{الاسترداد الجزئي}','{حالة الضريبة}','{مصدر الفاتورة}','{متطلبات الفواتير}','{تاريخ السريان}','{مدة الاتفاقية}','{مدينة النزاع}'];
function sxConsultantClauseDefault(i, withNew) {
  return SX_CONSULTANT_CLAUSES[i].blocks.map(b => b.l
    ? b.l.filter(it => withNew || !it.g).map(it => '- ' + it.s).join('\n')
    : ((withNew || !b.g) ? b.p : '')).filter(Boolean).join('\n\n');
}
// Text format: blank line = new paragraph; lines starting with "-" = numbered list items.
function sxRenderClauseText(text, vars) {
  const e = SXUtils.esc;
  const fill = s => SX_CONSULTANT_CLAUSE_TOKENS.reduce((out, t) => out.split(t).join(e(vars[t] == null ? '' : vars[t])), e(s));
  let html = '', count = 0;
  String(text).replace(/\r/g, '').split(/\n[ \t]*\n/).forEach(block => {
    let items = [], para = [];
    // Numbering continues across the whole clause: a later list starts where the previous one stopped.
    const flushItems = () => { if (items.length) html += `<ol${count ? ` start="${count + 1}"` : ''}>${items.map(s => `<li>${fill(s)}</li>`).join('')}</ol>`; count += items.length; items = []; };
    const flushPara = () => { const s = para.join('\n').trim(); if (s) html += `<p>${fill(s)}</p>`; para = []; };
    block.split('\n').forEach(line => {
      // A list item starts with "-" or "•", with or without a following space ("- نص" or "-نص").
      const m = line.match(/^\s*[-•]\s*(\S.*)$/);
      if (m) { flushPara(); items.push(m[1].trim()); }
      else if (!line.trim()) return;
      // A line written directly under an item (no blank line) continues that same item.
      else if (items.length) items[items.length - 1] += '\n' + line.trim();
      else para.push(line.trim());
    });
    flushPara(); flushItems();
  });
  return html;
}
SX_CONSULTANT_SECTIONS.push({ id:'clauses', title:'٤. نصوص بنود الاتفاقية', icon:'📝', fields: SX_CONSULTANT_CLAUSES.map((c, i) => ({
  id:'clause' + (i + 1), label:`البند ${c.n} — ${c.title}`, type:'textarea', clause:true, default: sxConsultantClauseDefault(i, true),
  note: i === 0 ? 'يمكن تعديل نص أي بند لهذه الاتفاقية فقط. السطر الفارغ يبدأ فقرة جديدة، والسطر الذي يبدأ بـ «-» يصبح فقرة مرقمة. الكلمات بين الأقواس مثل {الشرط الجزائي} و{تاريخ السريان} تُستبدل تلقائيًا بالبيانات المدخلة. ترك الحقل فارغًا يعيد النص الأصلي.' : ''
})) });

function sxValidateConsultant(d) {
  for (const field of SX_CONSULTANT_SECTIONS.flatMap(s=>s.fields)) {
    if (field.dependsOn && d[field.dependsOn.field] !== field.dependsOn.value) continue;
    if (field.type === 'select' && String(d[field.id] || '').trim() && !field.options.some(o=>o.value===d[field.id])) return 'اختر قيمة صحيحة: ' + field.label;
  }
  if (String(d.penaltyValue || '').trim() && (!(Number(d.penaltyValue)>0) || !Number.isFinite(Number(d.penaltyValue)))) return 'أدخل قيمة صحيحة للشرط الجزائي.';
  if (d.penaltyType==='percentage' && String(d.penaltyValue || '').trim() && Number(d.penaltyValue)>100) return 'نسبة الشرط الجزائي يجب ألا تتجاوز 100%.';
  if (d.feeType!=='fixed') { const cp=sxConsultantPercents(d); if (!cp.ok) return cp.error; }
  if (d.feeType==='fixed' && String(d.fixedFee || '').trim() && (!(Number(d.fixedFee)>0) || !Number.isFinite(Number(d.fixedFee)))) return 'أدخل مبلغًا ثابتًا صحيحًا.';
  if (d.licenseExpiry && ((d.effectiveDate && d.licenseExpiry < d.effectiveDate) || (d.executionDate && d.licenseExpiry < d.executionDate))) return 'يجب أن تكون الوثيقة المهنية سارية عند إعداد الاتفاقية وتاريخ سريانها.';
  const iban=String(d.iban || '').replace(/\s/g,'').toUpperCase();
  if (!iban) return '';
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return 'تحقق من رقم الآيبان.';
  if (iban.startsWith('SA') && !/^SA\d{22}$/.test(iban)) return 'الآيبان السعودي يتكون من SA ثم 22 رقمًا.';
  let remainder=0;
  for(const char of iban.slice(4)+iban.slice(0,4)) for(const digit of (/\d/.test(char)?char:String(char.charCodeAt(0)-55))) remainder=(remainder*10+Number(digit))%97;
  if(remainder!==1) return 'رقم الآيبان غير صالح؛ تحقق من الأرقام.';
  return '';
}

// Percentage split chosen per consultant; defaults keep agreements saved before this option at 60/40.
function sxConsultantPercents(d) {
  const has=v=>String(v == null ? '' : v).trim()!=='';
  let c=has(d.consultantPercent)?Number(d.consultantPercent):NaN, p=has(d.platformPercent)?Number(d.platformPercent):NaN;
  if (Number.isNaN(c) && Number.isNaN(p)) { c=60; p=40; }
  else if (Number.isNaN(c)) c=Math.round((100-p)*100)/100;
  else if (Number.isNaN(p)) p=Math.round((100-c)*100)/100;
  if (!Number.isFinite(c) || !Number.isFinite(p) || c<=0 || p<=0) return {ok:false,error:'أدخل نسبًا مئوية صحيحة أكبر من صفر للمستشار وسدير إكس.',c:60,p:40};
  if (Math.abs(c+p-100)>0.001) return {ok:false,error:'مجموع نسبة المستشار ونسبة سدير إكس يجب أن يساوي 100%.',c,p};
  return {ok:true,c,p};
}

function sxBuildConsultantHTML(d, company) {
  d = Object.assign(Object.fromEntries(SX_CONSULTANT_SECTIONS.flatMap(s => s.fields).map(f => [f.id, ''])), d || {});
  const e=SXUtils.esc;
  const p=text=>`<p>${e(text)}</p>`;
  const list=items=>`<ol>${items.map(text=>`<li>${e(text)}</li>`).join('')}</ol>`;
  const section=(n,title,body)=>`<section class="consultant-section"><h3>${n}. ${e(title)}</h3>${body}</section>`;
  const row=(label,value)=>{ const clean=String(value == null ? '' : value).trim(); const blank=/^(—\s*)+صالحة حتى\s*$/.test(clean)?'':clean; return `<tr><th>${e(label)}</th><td>${e(blank)}</td></tr>`; };
  const penalty=d.penaltyType==='percentage' && d.penaltyValue?`${d.penaltyValue}% من ${d.penaltyBasis || ''}`:(d.penaltyValue?`${d.penaltyValue} ريال سعودي`:'');
  const fixed=d.feeType==='fixed';
  const pct=sxConsultantPercents(d), cp=pct.c, pp=pct.p;
  const clauses20261201=String(d.templateVersion || '') >= SX_CONSULTANT_CLAUSES_2026_12_01;
  const financial=fixed?`المقابل المتفق عليه مبلغ ثابت قدره ${d.fixedFee} ريال سعودي للمستشار عن كل جلسة استشارية مكتملة، قبل ضريبة القيمة المضافة. مقابل المنصة وآلية تسوية الاسترداد الجزئي: ${d.fixedPlatformTerms}. ولا تطبق نسب ${cp}% و${pp}% على هذا الاختيار.`:`المقابل المتفق عليه نسبة ${cp}% للمستشار و${pp}% لسدير إكس، وتحتسب النسب من قيمة الجلسة قبل ضريبة القيمة المضافة.`;
  const clauseVars={'{الشرط الجزائي}':penalty,'{المقابل المالي}':financial,'{الاسترداد الجزئي}':fixed?`في حالة الاسترداد الجزئي تُسوّى مستحقات الطرفين بحسب الآلية المتفق عليها في الملحق المالي: ${d.fixedPlatformTerms}`:`في حالة الاسترداد الجزئي يعاد احتساب مستحقات الطرفين بنسبة ${cp}% للمستشار و${pp}% للمنصة من قيمة الجلسة المتبقية بعد الاسترداد وقبل ضريبة القيمة المضافة، وتُسوّى المبالغ المصروفة بالزيادة من الدفعات القادمة.`,'{حالة الضريبة}':d.vatStatus,'{مصدر الفاتورة}':d.invoiceIssuer,'{متطلبات الفواتير}':d.invoiceRequirements,'{تاريخ السريان}':d.effectiveDate,'{مدة الاتفاقية}':d.durationTerms,'{مدينة النزاع}':d.disputeCity};
  const clauseHTML=i=>{ const own=String(d['clause'+(i+1)] || '').trim(); return sxRenderClauseText(own ? d['clause'+(i+1)] : sxConsultantClauseDefault(i, clauses20261201), clauseVars); };
  const clauseSection=i=>section(SX_CONSULTANT_CLAUSES[i].n,SX_CONSULTANT_CLAUSES[i].title,clauseHTML(i)+(i===12?'<p class="consultant-draft">هذه نسخة للمراجعة القانونية، ولم تُسجّل موافقة إلكترونية للمستشار. الحفظ داخل هذا النظام محلي ولا يشكل توثيق هوية أو توقيعًا إلكترونيًا.</p>':''));
  const body=SX_CONSULTANT_CLAUSES.slice(0,12).map((c,i)=>clauseSection(i)).join('');
  const acknowledgment=clauseSection(12);
  const signatures=`<div class="doc-signatures"><div class="sig-box"><h4>الطرف الأول — سدير إكس</h4><p>${e(company.representativeName)}</p><div class="consultant-sign-space fixed-company-signature">${company.representativeSignature ? `<img class="sig-img-signature" src="${e(company.representativeSignature)}" alt="توقيع ${e(company.representativeName)}">` : ''}${company.companyStamp ? `<img class="sig-img-stamp" src="${e(company.companyStamp)}" alt="ختم ${e(company.nameAr)}">` : ''}</div><div class="sig-line">التوقيع والختم</div></div><div class="sig-box"><h4>الطرف الثاني — المستشار</h4><p>${e(d.employeeName)}</p><div class="consultant-sign-space"></div><div class="sig-line">التوقيع: .................... التاريخ: ....................</div></div></div>`;
  const appendix=`<section class="consultant-appendix"><h2>الملحق المالي الخاص بالمستشار</h2>${p('يُعد هذا الملحق جزءًا مكملاً لاتفاقية انضمام المستشارين إلى منصة سدير إكس.') }<table class="consultant-table">${[
    ['اسم المستشار',d.employeeName],['التخصص الاستشاري',d.roleTitle],['نوع المقابل المالي',fixed?'مبلغ ثابت':'نسبة مئوية'],
    ['نسبة المستشار',fixed?`${cp}% — غير مطبقة لاختيار المبلغ الثابت`:`${cp}%`],['نسبة سدير إكس',fixed?`${pp}% — غير مطبقة لاختيار المبلغ الثابت`:`${pp}%`],
    ...(fixed?[['قيمة المقابل المالي للمستشار',`${d.fixedFee} ريال لكل جلسة مكتملة`],['مقابل المنصة والاسترداد الجزئي',d.fixedPlatformTerms]]:[]),
    ['أساس احتساب المقابل','قيمة الجلسة قبل ضريبة القيمة المضافة'],['حالة خضوع المقابل للضريبة',d.vatStatus],['تسجيل المستشار الضريبي',d.taxRegistration==='registered'?`مسجل — ${d.taxNumber}`:'غير مسجل'],
    ['الطرف المسؤول عن إصدار الفاتورة',d.invoiceIssuer],['متطلبات الفواتير',d.invoiceRequirements],['رقم الآيبان',d.iban],['مدة صرف المستحقات','15 يومًا من استلام المنصة للمبلغ وفق شروط الاتفاقية وتسوية الاستردادات'],['تاريخ سريان الاتفاقية والملحق',d.effectiveDate],['قيمة الشرط الجزائي المتفق عليها',penalty],['شروط مالية إضافية',d.financialNotes || 'لا توجد']
  ].map(([label,value])=>row(label,value)).join('')}</table>${p('يقر الطرفان بموافقتهما على التفاصيل المالية الواردة في هذا الملحق، ولا يجوز تعديلها إلا بموافقة موثقة من الطرفين.')}</section>`;
  return `<article id="contractSheet" class="contract-sheet consultant-sheet" dir="rtl"><header class="doc-header"><div class="top-row"><img src="${e(company.logoPrimaryWhite)}" alt="سدير إكس" height="36"><span>${e(d.refNumber)}</span></div><div class="titles"><h1>${SX_CONSULTANT_TITLE}</h1><p>مسودة للمراجعة القانونية — غير معتمدة للتوقيع</p></div></header><div class="doc-body"><p class="consultant-draft">تاريخ الاتفاقية: ${e(d.executionDate)} · تاريخ السريان: ${e(d.effectiveDate)}</p>${p('تنظم هذه الاتفاقية انضمام المستشار إلى المنصة وتقديم الخدمات الاستشارية من خلالها، ويُحدد المقابل المالي لكل مستشار في ملحق مستقل مرتبط بهذه الاتفاقية.')}<h2>التمهيد والأطراف</h2>${p('أُبرمت هذه الاتفاقية بين كل من:')}<h3>الطرف الأول — المنصة</h3>${sxCompanyDetailsHTML(company)}${!company.crNumber?'<p class="consultant-draft">رقم السجل التجاري للمنصة غير مدخل في إعدادات الشركة؛ يلزم استكماله قبل الاعتماد.</p>':''}${p('ويُشار إليها لاحقًا بـ«سدير إكس» أو «المنصة».')}<h3>الطرف الثاني — المستشار</h3>${p('الشخص المسجل في المنصة وفق البيانات والمعلومات المقدمة عند إنشاء حسابه، ويُشار إليه لاحقًا بـ«المستشار».')}<table class="consultant-table">${[['الاسم',d.employeeName],['الهوية / الإقامة',d.idNumber],['التخصص',d.roleTitle],['المؤهلات والخبرات',d.qualifications],['البريد الإلكتروني',d.email],['التواصل',d.mobile],['العنوان',d.address],['الوثيقة المهنية',`${d.licenseType} — ${d.licenseNumber} — صالحة حتى ${d.licenseExpiry}`]].map(([label,value])=>row(label,value)).join('')}</table>${p('وحيث إن الطرف الأول يدير منصة إلكترونية تهدف إلى تقديم وتنظيم الخدمات الاستشارية وربط المستشارين بالمستفيدين، وحيث يرغب الطرف الثاني في الانضمام إلى المنصة وتقديم خدماته الاستشارية من خلالها، فقد اتفق الطرفان على البنود التالية:')}${body}<div class="acknowledgment-signatures">${acknowledgment}${signatures}</div>${appendix}</div><footer class="doc-footer">مسودة للمراجعة القانونية · ${e(d.refNumber)} · ${clauses20261201 ? SX_CONSULTANT_VERSION : 'consultants-review-2026-11-13'}</footer></article>`;
}
