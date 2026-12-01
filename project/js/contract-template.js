/**
 * =========================================================
 *  قالب توليد "الاتفاقية الداخلية" - سدير إكس
 * =========================================================
 * هذه المنصة مخصصة بالكامل لإنشاء نوع مستند واحد فقط: "اتفاقية
 * داخلية" (Internal Agreement) بين الطرف الأول (الشركة) والطرف
 * الثاني. لا يوجد في هذا الملف أي قالب لعقد عمل أو عقد تدريب
 * وتأهيل، ولا أي إشارة لمنصة "قوى" أو نظام العمل السعودي أو
 * التأمينات الاجتماعية.
 *
 * الدالة الوحيدة هنا sxBuildAgreementHTML(d, company) تبني نص
 * الاتفاقية الكامل من بيانات الطرف الثاني والاتفاقية (d) وبيانات
 * الشركة الثابتة (company، من js/company-config.js)، وفق ١٤ قسمًا
 * ثابتًا فقط (لا تُضاف أي أقسام أخرى تلقائيًا):
 *   ١. بيانات الاتفاقية          ٨. المقابل المالي
 *   ٢. بيانات الطرف الأول        ٩. المزايا الإضافية
 *   ٣. بيانات الطرف الثاني      ١٠. التزامات الطرفين
 *   ٤. الدور والمسمى            ١١. السرية
 *   ٥. المهام والمسؤوليات       ١٢. إنهاء الاتفاقية
 *   ٦. مدة الاتفاقية            ١٣. أحكام عامة
 *   ٧. ساعات وأيام العمل        ١٤. الإقرار والتوقيع
 *
 * ملاحظة تصميم: للحفاظ على شكل موحّد يطابق القائمة الثابتة أعلاه
 * في كل اتفاقية تُصدر من المنصة، تظهر كل الأقسام الأربعة عشر دائمًا
 * (كعناوين)، حتى لو كان أحد حقولها الاختيارية (كالمزايا الإضافية أو
 * الأحكام العامة) فارغًا — في هذه الحالة يظهر سطر بديل صريح
 * ("لا توجد مزايا إضافية متفق عليها." ونحوه) بدل حذف القسم بالكامل.
 * =========================================================
 */

function sxRow(labelAr, labelEn, valueAr, valueEn) {
  if (valueEn === undefined || valueEn === null || valueEn === "") valueEn = "";
  const vAr = SXUtils.esc(valueAr);
  const vEn = SXUtils.esc(valueEn);
  // ملاحظة: التسمية والقيمة داخل عنصرين منفصلين (span/b) وليس نصًا متصلًا،
  // حتى يمكن للـ CSS في وضع الجوال (شاشة ضيقة) دفع التسمية لليمين
  // والقيمة لليسار على طرفي السطر (بدل تكدسهما معًا في جهة واحدة).
  return `
    <tr>
      <td class="cell-en"><span class="row-label">${labelEn}:</span> <b class="row-value">${vEn}</b></td>
      <td class="cell-ar"><span class="row-label">${labelAr}:</span> <b class="row-value">${vAr}</b></td>
    </tr>`;
}

function sxSectionTitle(ar, en) {
  return `<div class="doc-section-title"><span class="en">${en}</span><span class="ar">${ar}</span></div>`;
}

function sxClause(numAr, ar, en) {
  return `
    <div class="doc-clause">
      <div class="en"><span class="num">${numAr}</span> ${en}</div>
      <div class="ar">${ar} <span class="num">${numAr}</span></div>
    </div>`;
}

/**
 * ملحوظة حرة (غير مرقّمة) تُستخدم لعرض نص مُدخَل يدويًا من الطرف الأول
 * دون أن تبدو كأنها بند قانوني رسمي مرقّم.
 */
function sxNoteBlock(labelAr, labelEn, ar, en) {
  return `
    <div class="doc-clause doc-note">
      <div class="en"><b>${labelEn}:</b> ${en}</div>
      <div class="ar"><b>${labelAr}:</b> ${ar}</div>
    </div>`;
}

/**
 * يقسّم نصًا حرًا (من textarea) إلى أسطر غير فارغة — يُستخدم لعرض
 * المهام والالتزامات كقائمة مرقّمة بدل فقرة واحدة متصلة.
 */
function sxLines(text) {
  if (!text) return [];
  return String(text).split("\n").map(s => s.trim()).filter(Boolean);
}

/**
 * يعرض نصًا حرًا متعدد الأسطر (مهام، التزامات...) كقائمة مرقّمة
 * وواضحة. إن كان النص فارغًا، يعرض سطرًا بديلًا صريحًا بدل حذف
 * القسم بالكامل (راجع ملاحظة التصميم أعلى الملف).
 */
function sxNumberedBlock(labelAr, labelEn, text, emptyAr, emptyEn) {
  const items = sxLines(text);
  const U = SXUtils;
  if (!items.length) {
    return `
    <div class="doc-clause doc-note">
      <div class="en"><b>${labelEn}:</b> ${U.esc(emptyEn)}</div>
      <div class="ar"><b>${labelAr}:</b> ${U.esc(emptyAr)}</div>
    </div>`;
  }
  const label = `
    <div class="doc-clause doc-note">
      <div class="en"><b>${labelEn}</b></div>
      <div class="ar"><b>${labelAr}</b></div>
    </div>`;
  const rows = items.map((line, i) => sxClause(String(i + 1), U.esc(line), "")).join("");
  return label + rows;
}

/**
 * الدالة الرئيسية والوحيدة في هذا الملف: تبني HTML كامل لورقة
 * "الاتفاقية الداخلية" من بيانات الشركة الثابتة (company) وبيانات
 * الاتفاقية المُدخلة (d).
 */
function sxBuildAgreementHTML(d, company) {
  const U = SXUtils;

  const idTypeAr = U.optionLabel("idType", d.idType, "ar");
  const idTypeEn = U.optionLabel("idType", d.idType, "en");
  const nationalityAr = d.nationality === "أخرى" && d.nationalityOther ? d.nationalityOther : U.optionLabel("nationality", d.nationality, "ar");
  const nationalityEn = d.nationality === "أخرى" && d.nationalityOther ? d.nationalityOther : U.optionLabel("nationality", d.nationality, "en");
  const eduAr = U.optionLabel("educationLevel", d.educationLevel, "ar");
  const eduEn = U.optionLabel("educationLevel", d.educationLevel, "en");
  const workNatureAr = U.optionLabel("workNature", d.workNature, "ar");
  const workNatureEn = U.optionLabel("workNature", d.workNature, "en");

  return `
  <div class="contract-sheet" id="contractSheet">
    <div class="doc-header">
      <div class="top-row">
        <div class="logo-block">
          <img src="${company.logoPrimaryWhite}" alt="Sudair X" />
        </div>
        <div class="ref-block">
          Ref No: <b>${U.esc(d.refNumber)}</b><br/>
          Category: اتفاقية داخلية
        </div>
      </div>
      <div class="titles">
        <h1>اتفاقية داخلية</h1>
        <h2>Internal Agreement</h2>
      </div>
    </div>

    <div class="doc-intro">
      حُرِّرت هذه الاتفاقية بين الطرفين الموضحة بياناتهما أدناه، وقد اتفق الطرفان على الالتزام
      بجميع البنود والشروط الواردة فيها.
      <br/>
      This Agreement is executed between the two parties whose details are specified below,
      and they have agreed to abide by all terms and conditions herein.
    </div>

    <div class="doc-body">

      <div class="doc-section">
        ${sxSectionTitle("١. بيانات الاتفاقية", "1. Agreement Information")}
        <table class="doc-table">
          ${sxRow("رقم الاتفاقية", "Agreement Number", d.refNumber)}
          ${sxRow("تاريخ الاتفاقية", "Agreement Date", U.formatDate(d.executionDate))}
          ${sxRow("تاريخ البداية", "Start Date", U.formatDate(d.startDate))}
          ${sxRow("تاريخ النهاية", "End Date", d.endDate ? U.formatDate(d.endDate) : "غير محددة", d.endDate ? U.formatDate(d.endDate) : "Not specified")}
          ${sxRow("مكان الاتفاقية", "Agreement Location", d.executionLocation)}
        </table>
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٢. بيانات الطرف الأول", "2. First Party's Information")}
        <table class="doc-table">
          ${sxRow("اسم المنشأة (الطرف الأول)", "Establishment Name (First Party)", company.nameAr, company.nameEn)}
          ${sxRow("نوع المنشأة", "Establishment type", company.establishmentTypeAr, company.establishmentTypeEn)}
          ${sxRow("الرقم الوطني الموحد", "Unified national no.", company.unifiedNationalNumber)}
          ${sxRow("العنوان الوطني المختصر", "National address", company.nationalAddress)}
          ${sxRow("رقم هاتف المنشأة", "Establishment phone number", company.phone)}
          ${sxRow("رقم الجوال", "Mobile number", company.mobile)}
          ${sxRow("البريد الإلكتروني الرسمي للمنشأة", "Official email of the establishment", company.email)}
          ${sxRow("يمثله في توقيع هذه الاتفاقية", "Signatory representative", company.representativeName)}
          ${sxRow("رقم الهوية للممثل", "ID no.", company.representativeIdNumber)}
          ${sxRow("صفته", "Capacity", company.representativeCapacityAr, company.representativeCapacityEn)}
        </table>
        <div class="doc-clause">
          <div class="ar">يشار إليه في هذه الاتفاقية بـ ("الطرف الأول").</div>
          <div class="en">Hereinafter referred to as the ("First Party").</div>
        </div>
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٣. بيانات الطرف الثاني", "3. Second Party's Information")}
        <table class="doc-table">
          ${sxRow("الاسم", "Name", d.employeeName)}
          ${sxRow("الجنسية", "Nationality", nationalityAr, nationalityEn)}
          ${sxRow("نوع الهوية", "ID type", idTypeAr, idTypeEn)}
          ${sxRow("رقم الهوية", "ID no.", d.idNumber)}
          ${sxRow("رقم الجوال", "Mobile number", d.mobile)}
          ${sxRow("البريد الإلكتروني", "E-mail", d.email)}
          ${d.educationLevel ? sxRow("المؤهل", "Qualification", eduAr, eduEn) : ""}
          ${d.speciality ? sxRow("التخصص", "Speciality", d.speciality) : ""}
        </table>
        <div class="doc-clause">
          <div class="ar">يشار إليه في هذه الاتفاقية بـ ("الطرف الثاني").</div>
          <div class="en">Hereinafter referred to as the ("Second Party").</div>
        </div>
      </div>

      <div class="doc-clause">
        <div class="ar">ويشار لهما معًا بـ ("الأطراف" أو "الطرفان") أو ("طرف" أو "الطرف") حسب السياق.</div>
        <div class="en">Both Parties are, collectively, referred to as the "Parties" and, separately, as the "Party" as per the context.</div>
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٤. الدور والمسمى", "4. Role & Title")}
        <table class="doc-table">
          ${sxRow("المسمى", "Title", d.roleTitle)}
          ${d.department ? sxRow("القسم", "Department", d.department) : ""}
          ${d.workField ? sxRow("المجال", "Field", d.workField) : ""}
          ${sxRow("مكان أداء المهام", "Place of Performance", d.workLocation)}
          ${sxRow("طبيعة العمل", "Work Nature", workNatureAr, workNatureEn)}
        </table>
        ${d.roleDescription ? sxNoteBlock("الدور", "Role", U.esc(d.roleDescription), "") : ""}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٥. المهام والمسؤوليات", "5. Tasks & Responsibilities")}
        ${sxNumberedBlock("المهام الأساسية", "Core Tasks", d.coreDuties, "لا توجد مهام أساسية مُدخلة.", "No core tasks entered.")}
        ${d.additionalDuties ? sxNumberedBlock("المهام الإضافية", "Additional Tasks", d.additionalDuties) : ""}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٦. مدة الاتفاقية", "6. Duration of the Agreement")}
        <table class="doc-table">
          ${sxRow("تاريخ البداية", "Start Date", U.formatDate(d.startDate))}
          ${sxRow("تاريخ النهاية", "End Date", d.endDate ? U.formatDate(d.endDate) : "غير محددة", d.endDate ? U.formatDate(d.endDate) : "Not specified")}
        </table>
        ${d.durationNote ? sxNoteBlock("ملاحظات", "Notes", U.esc(d.durationNote), "") : ""}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٧. ساعات وأيام العمل", "7. Work Days & Hours")}
        <table class="doc-table">
          ${sxRow("أيام العمل (في الأسبوع)", "Work days (per week)", String(U.val(d.workDaysPerWeek, "—")))}
          ${sxRow("ساعات العمل (يوميًا)", "Work hours (per day)", String(U.val(d.workHoursPerDay, "—")))}
        </table>
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٨. المقابل المالي", "8. Financial Consideration")}
        <table class="doc-table">
          ${sxRow("المقابل المالي المتفق عليه", "Agreed Financial Consideration", d.considerationAmount)}
          ${sxRow("دورية الدفع", "Payment Frequency", d.considerationFrequency)}
          ${d.considerationDueDate ? sxRow("تاريخ الاستحقاق", "Due Date", d.considerationDueDate) : ""}
        </table>
        ${d.considerationNote ? sxNoteBlock("ملاحظات", "Notes", U.esc(d.considerationNote), "") : ""}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("٩. المزايا الإضافية", "9. Additional Benefits")}
        ${d.additionalBenefits
          ? sxNoteBlock("المزايا الإضافية", "Additional Benefits", U.esc(d.additionalBenefits), "")
          : sxNoteBlock("المزايا الإضافية", "Additional Benefits", "لا توجد مزايا إضافية متفق عليها.", "No additional benefits agreed.")}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("١٠. التزامات الطرفين", "10. Obligations of the Parties")}
        ${sxNumberedBlock("التزامات الطرف الأول", "First Party's Obligations", d.firstPartyObligations, "لا توجد التزامات إضافية للطرف الأول.", "No additional obligations for the First Party.")}
        ${sxNumberedBlock("التزامات الطرف الثاني", "Second Party's Obligations", d.secondPartyObligations, "لا توجد التزامات إضافية للطرف الثاني.", "No additional obligations for the Second Party.")}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("١١. السرية", "11. Confidentiality")}
        ${sxNoteBlock("شروط السرية", "Confidentiality Terms", U.esc(d.confidentialityTerms), "")}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("١٢. إنهاء الاتفاقية", "12. Termination of the Agreement")}
        ${sxNoteBlock("آلية الإنهاء", "Termination Mechanism", U.esc(d.terminationMechanism), "")}
      </div>

      <div class="doc-section">
        ${sxSectionTitle("١٣. أحكام عامة", "13. General Provisions")}
        ${d.generalProvisionsNote
          ? sxNoteBlock("ملاحظات", "Notes", U.esc(d.generalProvisionsNote), "")
          : sxNoteBlock("ملاحظات", "Notes", "لا توجد أحكام إضافية.", "No additional provisions.")}
      </div>

      <div class="acknowledgment-signatures">
      <div class="doc-section">
        ${sxSectionTitle("١٤. الإقرار", "Acknowledgment")}
        <div class="doc-clause">
          <div class="ar">يقر الطرفان بأنهما اطلعا على جميع بنود هذه الاتفاقية وفهما مضمونها ووافقا على ما ورد فيها، وأن هذه الاتفاقية أُعدت لتوثيق وتنظيم التفاهمات بين الطرفين بشأن الدور والمسمى والمهام والمسؤوليات والمزايا وآلية العمل.</div>
          <div class="en">The Parties acknowledge that they have reviewed all the terms of this Agreement, understood its contents, and agreed to what is stated herein, and that this Agreement was prepared to document and organize the understandings between the Parties regarding the role, title, tasks, responsibilities, benefits, and work mechanism.</div>
        </div>
      </div>

      <div class="doc-signatures no-break">
        <div class="sig-box">
          <h4>الطرف الأول<br/><span class="sig-en">First Party</span></h4>
          <div>${U.esc(company.nameAr)} — ${U.esc(company.representativeName)}</div>
          ${company.representativeSignature || company.companyStamp ? `
          <div class="sig-affix">
            ${company.representativeSignature ? `<img class="sig-img-signature" src="${company.representativeSignature}" alt="توقيع ${U.esc(company.representativeName)}" />` : ""}
            ${company.companyStamp ? `<img class="sig-img-stamp" src="${company.companyStamp}" alt="ختم ${U.esc(company.nameAr)}" />` : ""}
          </div>` : ""}
          <div class="sig-line">التوقيع / Signature &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; التاريخ / Date</div>
        </div>
        <div class="sig-box">
          <h4>الطرف الثاني<br/><span class="sig-en">Second Party</span></h4>
          <div>${U.esc(d.employeeName)}</div>
          <div class="sig-line">التوقيع / Signature &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; التاريخ / Date</div>
        </div>
      </div>

    </div>

    </div>
    <div class="doc-footer">
      <span>اتفاقية رقم ${U.esc(d.refNumber)} — تم إنشاؤها عبر منصة الاتفاقيات الداخلية سدير إكس بتاريخ ${U.formatDate(U.todayISO())}</span>
      <span>Sudair X Internal Agreements Platform</span>
    </div>
  </div>
  `;
}
