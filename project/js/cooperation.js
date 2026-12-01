// Cooperation agreements share the existing local storage and document preview.
const SX_COOPERATION_CONSENT = 'أقر بأنني الشريك أو ممثله المخوّل، وأن البيانات المدخلة صحيحة، وقد قرأت تفاصيل التعاون والبنود الموضحة أعلاه وأوافق عليها.';
const SX_COOPERATION_SECTIONS = [
  { id: 'agreement_info', title: '١. بيانات اتفاقية التعاون', icon: '🤝', fields: [
    { id: 'refNumber', label: 'رقم الاتفاقية', type: 'text', required: true },
    { id: 'executionDate', label: 'تاريخ الاتفاقية', type: 'date', required: true },
    { id: 'startDate', label: 'بداية التعاون', type: 'date', required: true },
    { id: 'endDate', label: 'نهاية التعاون (اختياري)', type: 'date' }
  ]},
  { id: 'partner', title: '٢. بيانات الطرف الثاني', icon: '🏢', fields: [
    { id: 'partnerType', label: 'التعاون مع', type: 'select', required: true, default: 'organization', options: [ { value: 'organization', ar: 'جهة' }, { value: 'person', ar: 'شخص' } ] },
    { id: 'employeeName', label: 'اسم الجهة', type: 'text', required: true },
    { id: 'registrationNumber', label: 'السجل التجاري (إن وجد)', type: 'text', dependsOn: { field: 'partnerType', value: 'organization' } },
    { id: 'representativeName', label: 'اسم ممثل الجهة', type: 'text', required: true, dependsOn: { field: 'partnerType', value: 'organization' } },
    { id: 'representativeTitle', label: 'صفة الممثل', type: 'text', required: true, dependsOn: { field: 'partnerType', value: 'organization' } },
    { id: 'email', label: 'البريد الإلكتروني', type: 'email', required: true },
    { id: 'mobile', label: 'رقم التواصل', type: 'tel', required: true },
    { id: 'partnerAddress', label: 'العنوان', type: 'text' }
  ]},
  { id: 'cooperation', title: '٣. تفاصيل التعاون والبنود', icon: '📋', fields: [
    { id: 'roleTitle', label: 'عنوان التعاون', type: 'text', required: true },
    { id: 'cooperationScope', label: 'هدف التعاون ونطاقه', type: 'textarea', required: true },
    { id: 'firstPartyObligations', label: 'التزامات سدير إكس', type: 'textarea', required: true },
    { id: 'secondPartyObligations', label: 'التزامات الشريك', type: 'textarea', required: true },
    { id: 'financialTerms', label: 'الترتيبات المالية', type: 'textarea', required: true, note: 'وضح المقابل ومواعيد الدفع، أو اكتب أن التعاون دون مقابل مالي إذا كان ذلك متفقًا عليه.' },
    { id: 'cooperationTerms', label: 'بنود اتفاقية التعاون', type: 'textarea', required: true, note: 'أدخل البنود المتفق عليها ليقرأها الشريك قبل الموافقة.' }
  ]},
  { id: 'consent', title: '٤. موافقة الشريك', icon: '✓', fields: [
    { id: 'consentName', label: 'اسم مقدم الموافقة', type: 'text', required: true },
    { id: 'partnerConsent', label: SX_COOPERATION_CONSENT, type: 'checkbox', required: true }
  ]}
];

function sxBuildCooperationHTML(data, company) {
  const esc = SXUtils.esc;
  const partnerType = data.partnerType === 'person' ? 'person' : 'organization';
  const sections = SX_COOPERATION_SECTIONS.map(section => {
    const fields = section.fields.filter(field => field.type !== 'checkbox' && (!field.dependsOn || field.dependsOn.value === partnerType)).map(field => {
      const value = field.id === 'partnerType' ? (partnerType === 'person' ? 'شخص' : 'جهة') : data[field.id];
      const label = field.id === 'employeeName' ? (partnerType === 'person' ? 'اسم الشخص' : 'اسم الجهة') : field.label;
      if (!value) return '';
      return `<div class="cooperation-detail"><strong>${esc(label)}</strong><div class="cooperation-text">${esc(value)}</div></div>`;
    }).join('');
    return `${section.id === 'consent' ? '<div class="acknowledgment-signatures">' : ''}<section class="doc-section"><h3 class="doc-section-title">${esc(section.title)}</h3>${fields}</section>`;
  }).join('');
  const consent = data.partnerConsent && data.consentAt
    ? `<p>${esc(data.consentText || SX_COOPERATION_CONSENT)}</p><p>تاريخ تسجيل الموافقة: <b>${esc(new Date(data.consentAt).toLocaleString('ar-SA', { dateStyle: 'medium', timeStyle: 'short' }))}</b></p>`
    : '<p>لم تُسجّل موافقة الشريك.</p>';
  return `<article class="contract-sheet cooperation-sheet" id="contractSheet" dir="rtl">
    <header class="doc-header"><div class="top-row"><div class="logo-block"><img src="${esc(company.logoPrimaryWhite)}" alt="Sudair X"></div><div class="ref-block">${esc(data.refNumber)}</div></div><div class="titles"><h1>اتفاقية تعاون</h1><h2>Cooperation Agreement</h2></div></header>
    <div class="doc-body"><section class="doc-section"><h3 class="doc-section-title">الطرف الأول</h3>${sxCompanyDetailsHTML(company)}</section>${sections}<section class="doc-section">${consent}<p class="field-note">سجل موافقة محفوظ في هذا المتصفح، ولا يتضمن تحققًا من هوية مقدم الموافقة.</p></section><section class="doc-signatures cooperation-signatures" aria-label="توقيع الطرفين">
  <div class="sig-box">
    <h4>الطرف الأول</h4>
    <div>${esc(company.nameAr)}</div>
    <div>الاسم: ${esc(company.representativeName)}</div>
    <div class="cooperation-signature-space">
      ${company.representativeSignature ? `<img class="sig-img-signature" src="${esc(company.representativeSignature)}" alt="توقيع الطرف الأول — ${esc(company.representativeName)}">` : ''}
      ${company.companyStamp ? `<img class="sig-img-stamp" src="${esc(company.companyStamp)}" alt="ختم الطرف الأول — ${esc(company.nameAr)}">` : ''}
    </div>
    <div class="sig-line">توقيع وختم الطرف الأول</div>
  </div>
  <div class="sig-box">
    <h4>الطرف الثاني</h4>
    <div>${esc(data.employeeName)}</div>
    <div>الاسم: ${esc(partnerType === 'person' ? data.employeeName : (data.representativeName || data.consentName || data.employeeName))}</div>
    <div class="cooperation-signature-space" aria-label="مساحة توقيع الطرف الثاني"></div>
    <div class="sig-line">توقيع الطرف الثاني: ........................</div>
  </div>
</section></div></div>
  </article>`;
}
