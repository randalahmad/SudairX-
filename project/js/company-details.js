// Display the configured first party as text, never as editable form fields.
function sxCompanyDetailsHTML(company) {
  const fields = [
    ['اسم الشركة', company.nameAr],
    ['نوع المنشأة', company.establishmentTypeAr],
    ['السجل التجاري', company.crNumber],
    ['الرقم الوطني الموحد', company.unifiedNationalNumber],
    ['العنوان الوطني المختصر', company.nationalAddress],
    ['العنوان', company.addressAr],
    ['الهاتف', company.phone],
    ['الجوال', company.mobile],
    ['البريد الإلكتروني', company.email],
    ['ممثل الشركة', company.representativeName],
    ['صفة الممثل', company.representativeCapacityAr]
  ];
  return `<dl class="company-details">${fields.filter(([, value]) => value).map(([label, value]) =>
    `<div><dt>${SXUtils.esc(label)}</dt><dd><bdi>${SXUtils.esc(value)}</bdi></dd></div>`
  ).join('')}</dl>`;
}
