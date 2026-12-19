import{s as c,D as on}from"./config-BLumorAS.js";function f(n){return n?String(n).replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e]||e):""}function I(n){if(!n)return"";if(typeof window<"u"&&window.DOMPurify){const e=String(n).trim(),t=["data-action","data-args","data-bs-toggle","data-bs-target","target","download"];if(/^<tr[\s>]/i.test(e)){const s=window.DOMPurify.sanitize(`<table><tbody>${e}</tbody></table>`,{ADD_ATTR:t}),o=document.createElement("div");o.innerHTML=s;const a=o.querySelector("tbody");return a?a.innerHTML:s}if(/^<(td|th)[\s>]/i.test(e)){const s=window.DOMPurify.sanitize(`<table><tbody><tr>${e}</tr></tbody></table>`,{ADD_ATTR:t}),o=document.createElement("div");o.innerHTML=s;const a=o.querySelector("tr");return a?a.innerHTML:s}if(/^<option[\s>]/i.test(e)){const s=window.DOMPurify.sanitize(`<select>${e}</select>`),o=document.createElement("div");o.innerHTML=s;const a=o.querySelector("select");return a?a.innerHTML:s}return window.DOMPurify.sanitize(n,{ADD_ATTR:t})}return n}function m(n,e="info"){const t=document.getElementById("toast-container");if(!t)return;const s=document.createElement("div");s.className=`toast align-items-center text-white bg-${e} border-0 show mb-2`,s.role="alert",s.innerHTML=`
    <div class="d-flex">
      <div class="toast-body font-arabic">${f(n)}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,t.appendChild(s),setTimeout(()=>s.remove(),4e3)}function rn(){const n=document.getElementById("modal-config");n&&window.bootstrap&&new window.bootstrap.Modal(n).show()}function j(n,e,t){const s=d=>d.map(l=>{let p=l==null?"":String(l);return/^[=+\-@\t\r]/.test(p)&&(p=`'${p}`),p=p.replace(/"/g,'""'),`"${p}"`}).join(","),o="\uFEFF"+[e.join(","),...t.map(s)].join(`\r
`),a=new Blob([o],{type:"text/csv;charset=utf-8;"}),i=URL.createObjectURL(a),r=document.createElement("a");r.setAttribute("href",i),r.setAttribute("download",n),document.body.appendChild(r),r.click(),document.body.removeChild(r),m(`تم تصدير ملف ${n} بنجاح ✅`,"success")}async function ze(){const n=document.getElementById("permissions-matrix-container");if(!n)return;const[e,t]=await Promise.all([c.from("permissions").select("*").order("module"),c.from("roles").select("id, name, code, is_system_role").is("store_id",null)]);if(e.error||t.error){n.innerHTML=I('<div class="alert alert-danger">فشل تحميل كتالوج الصلاحيات</div>');return}const s=e.data||[],o={};s.forEach(a=>{o[a.module]||(o[a.module]=[]),o[a.module].push(a)}),n.innerHTML=I(Object.entries(o).map(([a,i])=>`
    <div class="card card-outline card-primary mb-3">
      <div class="card-header">
        <h5 class="card-title text-capitalize"><i class="fas fa-layer-group me-2"></i>موديول: ${a}</h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-striped table-sm mb-0">
          <thead>
            <tr>
              <th style="width: 30%;">رمز الصلاحية (Code)</th>
              <th style="width: 45%;">الوصف</th>
              <th style="width: 25%;">الأدوار الافتراضية</th>
            </tr>
          </thead>
          <tbody>
            ${i.map(r=>`
              <tr>
                <td><code>${r.code}</code></td>
                <td>${f(r.description)}</td>
                <td><span class="badge bg-secondary">System Role Template</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `).join(""))}let Y=[];async function de(){const n=document.getElementById("tickets-table-body");if(n)try{const{data:e,error:t}=await c.from("support_tickets").select("*, stores(name, phone), profiles(full_name, phone)").order("created_at",{ascending:!1});if(t){console.warn("Support tickets table not ready:",t),n.innerHTML=I('<tr><td colspan="7" class="text-center text-muted py-3">يرجى تشغيل سكريبت الـ SQL لتفعيل جدول التذاكر</td></tr>');return}Y=e||[];const s=Y.filter(a=>a.status==="open"||a.status==="in_progress").length,o=document.getElementById("badge-open-tickets");o&&(o.textContent=s,o.style.display=s>0?"inline-block":"none"),ve(Y)}catch(e){console.error("Error loading tickets:",e),n.innerHTML=I(`<tr><td colspan="7" class="text-center text-danger py-3">${e.message}</td></tr>`)}}function ve(n){const e=document.getElementById("tickets-table-body");if(e){if(n.length===0){e.innerHTML=I('<tr><td colspan="7" class="text-center py-4 text-secondary">لا توجد تذاكر دعم فني واردة</td></tr>');return}e.innerHTML=I(n.map(t=>{var p,g,_,u,E;let s="bg-secondary",o="عادية";switch(t.priority){case"urgent":s="bg-danger",o="حرجة / عاجلة";break;case"high":s="bg-warning text-dark",o="مرتفعة";break;case"medium":s="bg-info",o="متوسطة";break}let a="bg-warning text-dark",i="قيد المراجعة";switch(t.status){case"in_progress":a="bg-info",i="جاري العمل";break;case"resolved":a="bg-success",i="تم الحل";break;case"closed":a="bg-secondary",i="مغلقة";break}const r=((p=t.profiles)==null?void 0:p.phone)||((g=t.stores)==null?void 0:g.phone);let d=r?r.replace(/[^0-9]/g,""):"";d.startsWith("0")&&(d="970"+d.slice(1));const l=d?`https://wa.me/${d}?text=${encodeURIComponent(`مرحباً ${((_=t.profiles)==null?void 0:_.full_name)||""}، بخصوص تذكرة الدعم الفني (#${t.ticket_number||t.id.slice(0,8)}): ${t.subject}`)}`:"";return`
      <tr>
        <td class="fw-bold"><code>${f(t.ticket_number||t.id.slice(0,8))}</code></td>
        <td>
          <div class="fw-bold">${f(((u=t.stores)==null?void 0:u.name)||"محل")}</div>
          <small class="text-secondary">${f(((E=t.profiles)==null?void 0:E.full_name)||"")}</small>
        </td>
        <td>
          <div class="fw-bold text-dark">${f(t.subject)}</div>
          <small class="text-muted text-truncate d-inline-block" style="max-width: 250px;">${f(t.message)}</small>
        </td>
        <td><span class="badge ${s}">${o}</span></td>
        <td><span class="badge ${a}">${i}</span></td>
        <td><small>${new Date(t.created_at).toLocaleDateString("ar-EG")}</small></td>
        <td>
          <div class="d-flex gap-1 justify-content-center">
            ${d?`<a href="${l}" target="_blank" class="btn btn-sm btn-outline-success" title="محادثة واتساب">
                    <i class="fab fa-whatsapp"></i>
                  </a>`:""}
            <button class="btn btn-sm btn-outline-primary" data-action='openReplyTicketModal' data-args='${f(JSON.stringify([t.id]))}' title="معالجة التذكرة">
              <i class="fas fa-reply"></i>
            </button>
          </div>
        </td>
      </tr>
     `}).join(""))}}function dn(){const n=document.getElementById("ticket-filter-status").value;ve(n?Y.filter(e=>e.status===n):Y)}function cn(n){var a,i,r,d;const e=Y.find(l=>l.id===n);if(!e)return;document.getElementById("ticket-id").value=e.id,document.getElementById("ticket-modal-number").textContent=e.ticket_number||e.id.slice(0,8),document.getElementById("ticket-modal-subject").textContent=e.subject,document.getElementById("ticket-modal-message").textContent=e.message,document.getElementById("ticket-modal-store").textContent=((a=e.stores)==null?void 0:a.name)||"المحل",document.getElementById("ticket-modal-status").value=e.status,document.getElementById("ticket-modal-notes").value=e.admin_notes||"";const t=((i=e.profiles)==null?void 0:i.phone)||((r=e.stores)==null?void 0:r.phone);let s=t?t.replace(/[^0-9]/g,""):"";s.startsWith("0")&&(s="970"+s.slice(1));const o=document.getElementById("ticket-modal-btn-whatsapp");o&&(s?(o.classList.remove("d-none"),o.href=`https://wa.me/${s}?text=${encodeURIComponent(`مرحباً ${((d=e.profiles)==null?void 0:d.full_name)||""}، بخصوص تذكرة الدعم الفني (#${e.ticket_number||e.id.slice(0,8)}): ${e.subject}`)}`):o.classList.add("d-none")),new bootstrap.Modal(document.getElementById("modal-reply-ticket")).show()}async function Et(n){n.preventDefault();const e=document.getElementById("ticket-id").value,t=document.getElementById("ticket-modal-status").value,s=document.getElementById("ticket-modal-notes").value.trim();try{const{error:o}=await c.from("support_tickets").update({status:t,admin_notes:s,updated_at:new Date().toISOString()}).eq("id",e);if(o)throw o;m("تم تحديث حالة التذكرة وحفظ الرد بنجاح","success"),bootstrap.Modal.getInstance(document.getElementById("modal-reply-ticket")).hide(),await de()}catch(o){m("فشل تحديث التذكرة: "+o.message,"danger")}}let F=[];async function ce(){await vt()}async function vt(){const n=document.getElementById("invoices-table-body"),e=document.getElementById("expiring-soon-alert-container");if(n)try{const[t,s,o]=await Promise.all([c.from("subscription_invoices").select("*, stores(id, name, owner_id, profiles!stores_owner_id_fkey(full_name))").order("created_at",{ascending:!1}),c.from("stores").select("id, name, owner_id, profiles!stores_owner_id_fkey(full_name)").is("deleted_at",null),c.from("store_subscriptions").select("*, stores(id, name), subscription_plans(name)")]);F=t.data||[];const a=s.data||[],i=o.data||[],r=document.getElementById("invoice-store-id");r&&(r.innerHTML=I(a.map(_=>{var u;return`
        <option value="${_.id}">${f(_.name)} (${f(((u=_.profiles)==null?void 0:u.full_name)||"مالك")})</option>
      `}).join("")));let d=0;F.forEach(_=>{_.status==="paid"&&(d+=Number(_.amount||0))});const l=new Date,p=new Date(Date.now()+7*864e5),g=i.filter(_=>{if(!_.expires_at)return!1;const u=new Date(_.expires_at);return u>=l&&u<=p});document.getElementById("billing-kpi-collected").textContent=`₪${d.toFixed(2)}`,document.getElementById("billing-kpi-expiring-soon").textContent=g.length,document.getElementById("billing-kpi-total-invoices").textContent=F.length,e&&(g.length>0?e.innerHTML=`
          <div class="alert alert-warning border-warning d-flex align-items-center justify-content-between p-3 rounded shadow-sm">
            <div>
              <i class="fas fa-exclamation-circle fs-4 me-2 text-warning"></i>
              <strong>تنبيه تجديد الاشتراكات:</strong> يوجد <strong>${g.length}</strong> متجر ستنتهي باقتهم خلال الأيام الـ 7 القادمة (${g.map(_=>{var u;return(u=_.stores)==null?void 0:u.name}).join("، ")}).
            </div>
            <a href="#subtab-store-subscriptions" class="btn btn-sm btn-dark" data-bs-toggle="tab">
              متابعة وتجديد الاشتراكات
            </a>
          </div>
        `:e.innerHTML=""),Ye(F)}catch(t){console.error("Error loading invoices:",t),n.innerHTML=`<tr><td colspan="8" class="text-center text-danger py-4">فشل تحميل الفواتير: ${t.message}</td></tr>`}}function Ye(n){const e=document.getElementById("invoices-table-body");if(e){if(n.length===0){e.innerHTML=I('<tr><td colspan="8" class="text-center py-4 text-secondary">لا توجد فواتير صادرة حتى الآن</td></tr>');return}e.innerHTML=I(n.map(t=>{var d;const s=((d=t.stores)==null?void 0:d.name)||"غير معروف",o=t.status==="paid"?"bg-success":t.status==="pending"?"bg-warning text-dark":"bg-danger",a=t.status==="paid"?"مدفوعة":t.status==="pending"?"معلقة":"فاشلة",i=t.billing_cycle==="yearly"?"سنوي":t.billing_cycle==="lifetime"?"مدى الحياة":"شهري",r=t.paid_at?new Date(t.paid_at).toLocaleDateString("ar-EG"):new Date(t.created_at).toLocaleDateString("ar-EG");return`
      <tr>
        <td class="fw-bold text-primary"><code>${f(t.invoice_number)}</code></td>
        <td class="fw-bold">${f(s)}</td>
        <td class="fw-bold text-success">₪${Number(t.amount).toFixed(2)}</td>
        <td>${i}</td>
        <td><span class="badge bg-light text-dark border">${f(t.payment_method||"manual")}</span></td>
        <td><small>${r}</small></td>
        <td><span class="badge ${o}">${a}</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary" data-action='previewInvoiceReceipt' data-args='${f(JSON.stringify([t.id]))}' title="معاينة وطباعة الإيصال">
            <i class="fas fa-print"></i> إيصال
          </button>
        </td>
      </tr>
    `}).join(""))}}function ln(){var s,o;const n=(((s=document.getElementById("search-invoices"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("invoice-filter-status"))==null?void 0:o.value)||"",t=F.filter(a=>{var d;const i=!n||a.invoice_number&&a.invoice_number.toLowerCase().includes(n)||a.payment_method&&a.payment_method.toLowerCase().includes(n)||((d=a.stores)==null?void 0:d.name)&&a.stores.name.toLowerCase().includes(n)||a.notes&&a.notes.toLowerCase().includes(n),r=!e||a.status===e;return i&&r});Ye(t)}function mn(){if(F.length===0){m("لا توجد فواتير لتصديرها","warning");return}const n=["رقم الفاتورة","المحل","المبلغ (₪)","دورة الدفع","طريقة الدفع","الحالة","تاريخ التحصيل","الملاحظات"],e=F.map(t=>{var s;return[t.invoice_number,((s=t.stores)==null?void 0:s.name)||"غير معروف",t.amount,t.billing_cycle,t.payment_method||"manual",t.status,t.paid_at?new Date(t.paid_at).toLocaleDateString("ar-EG"):new Date(t.created_at).toLocaleDateString("ar-EG"),t.notes||""]});j("invoices_report.csv",n,e)}function un(){document.getElementById("create-invoice-form").reset(),document.getElementById("invoice-paid-at").value=new Date().toISOString().split("T")[0]}async function ht(n){n.preventDefault();const e=document.getElementById("invoice-store-id").value,t=parseFloat(document.getElementById("invoice-amount").value)||0,s=document.getElementById("invoice-cycle").value,o=document.getElementById("invoice-payment-method").value,a=document.getElementById("invoice-status").value,i=document.getElementById("invoice-paid-at").value,r=document.getElementById("invoice-notes").value.trim(),d="INV-"+Date.now().toString().slice(-6);try{const{error:l}=await c.from("subscription_invoices").insert({store_id:e,invoice_number:d,amount:t,currency:"ILS",billing_cycle:s,payment_method:o,status:a,notes:r,paid_at:i?new Date(i).toISOString():new Date().toISOString()});if(l)throw l;m("تم إصدار الفاتورة وسند القبض بنجاح","success"),bootstrap.Modal.getInstance(document.getElementById("modal-create-invoice")).hide(),await ce()}catch(l){m("فشل إصدار الفاتورة: "+l.message,"danger")}}function pn(n){var t,s,o;const e=F.find(a=>a.id===n);e&&(document.getElementById("receipt-num").textContent=e.invoice_number,document.getElementById("receipt-date").textContent=new Date(e.paid_at||e.created_at).toLocaleDateString("ar-EG"),document.getElementById("receipt-store").textContent=((t=e.stores)==null?void 0:t.name)||"المحل",document.getElementById("receipt-owner").textContent=((o=(s=e.stores)==null?void 0:s.profiles)==null?void 0:o.full_name)||"المالك",document.getElementById("receipt-desc").textContent=`تجديد اشتراك منصة POS (${e.notes||"دفعة رسمية"})`,document.getElementById("receipt-cycle").textContent=e.billing_cycle==="yearly"?"سنوي":"شهري",document.getElementById("receipt-amount").textContent=`₪${Number(e.amount).toFixed(2)}`,document.getElementById("receipt-method").textContent=e.payment_method||"تحويل بنكي / نقدي",new bootstrap.Modal(document.getElementById("modal-invoice-receipt")).show())}function fn(){const n=document.getElementById("printable-receipt-content").innerHTML,e=window.open("","","width=700,height=600");e.document.write(`
    <html dir="rtl" lang="ar">
      <head>
        <title>طباعة سند القبض</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css">
        <style>body { font-family: Cairo, sans-serif; padding: 24px; }</style>
      </head>
      <body onload="window.print(); window.close();">
        ${n}
      </body>
    </html>
  `),e.document.close()}let ae=[];async function oe(n=null){const e=document.getElementById("audit-table-body");if(!e)return;let t=c.from("audit_logs").select(`
      id, action, entity_type, entity_id, old_values, new_values, created_at,
      profiles(full_name), stores(name)
    `).order("created_at",{ascending:!1}).limit(100);n&&(t=t.eq("action",n));const{data:s,error:o}=await t;if(o){e.innerHTML=I(`<tr><td colspan="6" class="text-danger text-center">خطأ: ${o.message}</td></tr>`);return}ae=s||[],Qe(ae)}function Qe(n){const e=document.getElementById("audit-table-body");if(e){if(!n||n.length===0){e.innerHTML=I('<tr><td colspan="6" class="text-muted text-center py-4">لا توجد سجلات تدقيق تطابق البحث</td></tr>');return}e.innerHTML=I(n.map(t=>{var s,o;return`
    <tr>
      <td><code>${new Date(t.created_at).toLocaleString("ar-EG")}</code></td>
      <td><span class="badge bg-${It(t.action)}">${Xe(t.action)}</span></td>
      <td>${xt(f(t.entity_type))} <span class="text-muted small ms-1" title="${f(t.entity_id||"")}">#${f(t.entity_id?String(t.entity_id).substring(0,8)+"...":"-")}</span></td>
      <td>${f(((s=t.profiles)==null?void 0:s.full_name)||"System / RPC")}</td>
      <td>${f(((o=t.stores)==null?void 0:o.name)||"النظام العام")}</td>
      <td>
        <button class="btn btn-xs btn-outline-info" data-action='showAuditDetails' data-args='${f(JSON.stringify([t]))}'>
          <i class="fas fa-eye"></i> التفاصيل
        </button>
      </td>
    </tr>
  `}).join(""))}}function gn(){var s,o;const n=(((s=document.getElementById("search-audit-logs"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("audit-filter-action"))==null?void 0:o.value)||"",t=ae.filter(a=>{var d,l;const i=!n||a.entity_type&&a.entity_type.toLowerCase().includes(n)||a.entity_id&&String(a.entity_id).toLowerCase().includes(n)||((d=a.profiles)==null?void 0:d.full_name)&&a.profiles.full_name.toLowerCase().includes(n)||((l=a.stores)==null?void 0:l.name)&&a.stores.name.toLowerCase().includes(n),r=!e||a.action===e;return i&&r});Qe(t)}function yn(){if(ae.length===0){m("لا توجد سجلات تدقيق للتصدير","warning");return}const n=["الوقت","نوع الحركة","الكيان","رقم الكيان","المستخدم","المتجر"],e=ae.map(t=>{var s,o;return[new Date(t.created_at).toLocaleString("ar-EG"),t.action,t.entity_type,t.entity_id||"-",((s=t.profiles)==null?void 0:s.full_name)||"System / RPC",((o=t.stores)==null?void 0:o.name)||"النظام العام"]});j("audit_logs.csv",n,e)}function It(n){switch(n){case"CREATE":return"success";case"UPDATE":return"warning";case"DELETE":return"danger";case"OVERRIDE_PERMISSION":return"primary";case"APPROVE_SUBSCRIPTION_REQUEST":return"success";case"APPROVE_SUBSCRIPTION":return"success";case"MERCHANT_SUBSCRIBE_PLAN":return"info";case"UPDATE_SUBSCRIPTION":return"warning";case"CREATE_EMPLOYEE":return"success";case"REMOVE_EMPLOYEE":return"danger";case"UPDATE_EMPLOYEE_PERMISSIONS":return"primary";default:return"secondary"}}function Xe(n){return{CREATE:"إنشاء",UPDATE:"تحديث",DELETE:"حذف",OVERRIDE_PERMISSION:"تجاوز الصلاحيات",APPROVE_SUBSCRIPTION_REQUEST:"قبول طلب اشتراك",APPROVE_SUBSCRIPTION:"تفعيل اشتراك",REJECT_SUBSCRIPTION:"رفض طلب اشتراك",MERCHANT_SUBSCRIBE_PLAN:"طلب باقة جديدة",UPDATE_SUBSCRIPTION:"تحديث الاشتراك",CREATE_EMPLOYEE:"إضافة موظف",UPDATE_EMPLOYEE_PERMISSIONS:"تعديل صلاحيات الموظف",REMOVE_EMPLOYEE:"إزالة موظف"}[n]||n}function xt(n){return{subscription_requests:"طلب اشتراك",store_subscription:"اشتراك متجر",subscription:"اشتراك",store_employees:"موظف المتجر",stores:"المتجر",profiles:"المستخدم",system_settings:"إعدادات النظام",permissions:"صلاحية",roles:"دور تنظيمي",subscription_plans:"باقة اشتراك"}[n]||n}function _n(n){document.getElementById("modal-audit-action").textContent=Xe(n.action),document.getElementById("modal-audit-old").textContent=JSON.stringify(n.old_values,null,2)||"لا توجد بيانات سابقة",document.getElementById("modal-audit-new").textContent=JSON.stringify(n.new_values,null,2)||"لا توجد بيانات جديدة",new bootstrap.Modal(document.getElementById("modal-audit-details")).show()}async function Ze(){try{const{data:n,error:e}=await c.from("system_settings").select("*");if(e||!n)return;n.forEach(t=>{if(t.key==="platform_info"&&t.value)t.value.platform_name&&(document.getElementById("setting-platform-name").value=t.value.platform_name),t.value.support_email&&(document.getElementById("setting-support-email").value=t.value.support_email),t.value.support_phone&&(document.getElementById("setting-support-phone").value=t.value.support_phone),t.value.currency&&(document.getElementById("setting-default-currency").value=t.value.currency),t.value.default_trial_days&&(document.getElementById("setting-trial-days").value=t.value.default_trial_days);else if(t.key==="payment_gateways"&&t.value)document.getElementById("setting-bank-name").value=t.value.bank_name||"",document.getElementById("setting-account-name").value=t.value.account_name||"",document.getElementById("setting-account-number").value=t.value.account_number||"",document.getElementById("setting-currency").value=t.value.currency||"";else if(t.key==="app_controls"&&t.value)document.getElementById("setting-app-maintenance").checked=!!t.value.maintenance_mode,document.getElementById("setting-app-maintenance-msg").value=t.value.maintenance_message||"",document.getElementById("setting-app-force-update").checked=!!t.value.force_update,document.getElementById("setting-app-min-version").value=t.value.min_supported_version||"1.0.0",document.getElementById("setting-app-latest-version").value=t.value.latest_version||"1.2.0",document.getElementById("setting-app-play-url").value=t.value.android_store_url||"",document.getElementById("setting-app-ios-url").value=t.value.ios_store_url||"";else if(t.key==="exchange_rates"&&t.value){const s=document.getElementById("setting-rate-usd"),o=document.getElementById("setting-rate-jod");s&&(s.value=t.value.usd_to_ils||3.75),o&&(o.value=t.value.jod_to_ils||5.25)}}),await Bt()}catch(n){console.error("Error loading settings:",n)}}async function Bt(){const n=document.getElementById("system-health-latency"),e=document.getElementById("system-health-db-status");if(!n)return;const t=typeof window<"u"&&window.performance?window.performance.now():Date.now();try{await c.from("profiles").select("id",{count:"exact",head:!0});const s=typeof window<"u"&&window.performance?window.performance.now():Date.now(),o=Math.max(1,Math.round(s-t));n.innerHTML=`<i class="fas fa-tachometer-alt me-1"></i> ${o} ms (${o<100?"ممتاز":"جيد"})`,e&&(e.className="badge bg-success",e.textContent="متصل وسليم 100%")}catch(s){console.error("Health check failed:",s),n.textContent="فشل الاتصال",e&&(e.className="badge bg-danger",e.textContent="غير متصل")}}async function St(n){n.preventDefault();const e=document.getElementById("setting-platform-name").value.trim(),t=document.getElementById("setting-support-email").value.trim(),s=document.getElementById("setting-support-phone").value.trim(),o=document.getElementById("setting-default-currency").value,a=parseInt(document.getElementById("setting-trial-days").value)||14;try{const{error:i}=await c.from("system_settings").upsert({key:"platform_info",value:{platform_name:e,support_email:t,support_phone:s,currency:o,default_trial_days:a},updated_at:new Date().toISOString()});if(i)throw i;m("تم حفظ إعدادات المنصة بنجاح","success")}catch(i){m("فشل حفظ الإعدادات: "+i.message,"danger")}}async function Tt(n){n.preventDefault();const e=parseFloat(document.getElementById("setting-rate-usd").value)||3.75,t=parseFloat(document.getElementById("setting-rate-jod").value)||5.25;try{const{error:s}=await c.from("system_settings").upsert({key:"exchange_rates",value:{usd_to_ils:e,jod_to_ils:t,base_currency:"ILS"},updated_at:new Date().toISOString()});if(s)throw s;m("تم حفظ أسعار الصرف بنجاح 💱","success")}catch(s){m("فشل حفظ أسعار الصرف: "+s.message,"danger")}}async function Lt(n){n.preventDefault();try{const{error:e}=await c.from("system_settings").upsert({key:"payment_gateways",value:{bank_transfer_enabled:!0,bank_name:document.getElementById("setting-bank-name").value.trim(),account_name:document.getElementById("setting-account-name").value.trim(),account_number:document.getElementById("setting-account-number").value.trim(),currency:document.getElementById("setting-currency").value.trim()},updated_at:new Date().toISOString()});if(e)throw e;m("تم حفظ إعدادات بوابات الدفع بنجاح","success")}catch(e){m("فشل حفظ البوابات: "+e.message,"danger")}}async function $t(n){n.preventDefault();const e=document.getElementById("setting-app-maintenance").checked,t=document.getElementById("setting-app-maintenance-msg").value.trim(),s=document.getElementById("setting-app-force-update").checked,o=document.getElementById("setting-app-min-version").value.trim(),a=document.getElementById("setting-app-latest-version").value.trim(),i=document.getElementById("setting-app-play-url").value.trim(),r=document.getElementById("setting-app-ios-url").value.trim();try{const{error:d}=await c.from("system_settings").upsert({key:"app_controls",value:{maintenance_mode:e,maintenance_message:t,force_update:s,min_supported_version:o,latest_version:a,android_store_url:i,ios_store_url:r},updated_at:new Date().toISOString()});if(d)throw d;await c.from("audit_logs").insert({action:"UPDATE",entity_type:"app_controls",new_values:{maintenance_mode:e,force_update:s,latest_version:a}}),m("تم حفظ إعدادات تطبيق الجوال والصيانة بنجاح 🎉","success")}catch(d){m("فشل حفظ إعدادات التطبيق: "+d.message,"danger")}}async function Ct(){const n=document.getElementById("db-inspector-container");if(!n)return;n.innerHTML=`
    <div class="text-center p-3">
      <div class="spinner-border spinner-border-sm text-primary me-2"></div>
      <span>جاري فحص جداول قاعدة البيانات والترحيلات...</span>
    </div>
  `;const e=[{name:"stores",label:"المتاجر والمستأجرين (Stores)"},{name:"profiles",label:"حسابات المستخدمين (Profiles)"},{name:"subscription_plans",label:"باقات الاشتراكات (Plans)"},{name:"store_subscriptions",label:"اشتراكات المتاجر (Store Subscriptions)"},{name:"subscription_invoices",label:"سجل الفواتير وسندات القبض (Billing Invoices)"},{name:"subscription_requests",label:"طلبات ترقية وتجديد الاشتراكات (Subscription Requests)"},{name:"products",label:"منتجات المتاجر (Store Products)"},{name:"master_products",label:"كتالوج الباركود العام (Master Products)"},{name:"invoices",label:"فواتير المبيعات ونقاط البيع (POS Invoices)"},{name:"shifts",label:"شفتات وجلسات الكاشير (POS Shifts)"},{name:"promo_codes",label:"كوبونات الخصم (Promo Codes)"},{name:"system_broadcasts",label:"الإشعارات الموجهة (Broadcasts)"},{name:"support_tickets",label:"تذاكر الدعم الفني (Support Tickets)"},{name:"admin_employees",label:"فريق عمل لوحة الإدارة والمساعدين (Admin Staff)"},{name:"audit_logs",label:"سجلات التدقيق (Audit Logs)"},{name:"system_settings",label:"إعدادات المنصة (System Settings)"},{name:"store_referrals",label:"إحالات المتاجر والجوائز (Store Referrals)"},{name:"store_active_devices",label:"الأجهزة النشطة والجوالات (Active Devices)"}],t=await Promise.all(e.map(async s=>{try{const{count:o,error:a}=await c.from(s.name).select("*",{count:"exact",head:!0});if(a)throw a;return{...s,status:"ok",count:o??0}}catch(o){return{...s,status:"error",error:o.message}}}));n.innerHTML=`
    <div class="table-responsive">
      <table class="table table-sm table-hover align-middle mb-0 text-center">
        <thead class="table-light">
          <tr>
            <th>اسم الجدول في Supabase</th>
            <th>الوصف / الاستخدام</th>
            <th>الحالة</th>
            <th>عدد السجلات</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(s=>`
            <tr>
              <td><code class="fw-bold">${s.name}</code></td>
              <td class="text-start">${s.label}</td>
              <td>
                ${s.status==="ok"?'<span class="badge bg-success"><i class="fas fa-check-circle me-1"></i> متصل وسليم</span>':'<span class="badge bg-danger"><i class="fas fa-exclamation-triangle me-1"></i> غير متوفر (يحتاج ترحيل)</span>'}
              </td>
              <td class="fw-bold">${s.status==="ok"?s.count.toLocaleString("ar-EG"):"-"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `}function bn(){navigator.clipboard.writeText(`-- ============================================================================
-- Super Admin Enterprise Features Suite:
-- 1. Global Master Products / Barcodes Catalog
-- 2. Promo & Discount Codes for Subscriptions
-- 3. Targeted Broadcasts Enhancements
-- 4. Super Admin User Password Reset RPC
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.master_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    barcode VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    brand VARCHAR(100),
    unit VARCHAR(50) DEFAULT 'قطعة',
    suggested_price NUMERIC(12, 2) DEFAULT 0.00,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_master_products_barcode ON public.master_products(barcode);

CREATE TABLE IF NOT EXISTS public.promo_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_percent NUMERIC(5, 2),
    discount_amount NUMERIC(12, 2),
    max_uses INT,
    used_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_promo_codes_code ON public.promo_codes(code);

ALTER TABLE public.master_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin manage master products" ON public.master_products
    FOR ALL TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND profiles.is_system_admin = true
        )
    );

CREATE POLICY "Authenticated read master products" ON public.master_products
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Super admin manage promo codes" ON public.promo_codes
    FOR ALL TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND profiles.is_system_admin = true
        )
    );

CREATE OR REPLACE FUNCTION public.admin_reset_user_password(
    p_user_id UUID,
    p_new_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
DECLARE
    v_is_admin BOOLEAN;
    v_target_email TEXT;
BEGIN
    SELECT is_system_admin INTO v_is_admin
    FROM public.profiles
    WHERE id = auth.uid();

    IF v_is_admin IS NOT TRUE THEN
        RETURN jsonb_build_object('success', false, 'error', 'غير مصرح لك بإجراء هذه العملية');
    END IF;

    UPDATE auth.users
    SET 
        encrypted_password = extensions.crypt(p_new_password, extensions.gen_salt('bf')),
        updated_at = NOW()
    WHERE id = p_user_id
    RETURNING email INTO v_target_email;

    IF v_target_email IS NULL THEN
        RETURN jsonb_build_object('success', false, 'error', 'المستخدم غير موجود في النظام');
    END IF;

    INSERT INTO public.audit_logs (
        action,
        entity_type,
        entity_id,
        new_values
    ) VALUES (
        'RESET_USER_PASSWORD',
        'auth_user',
        p_user_id::text,
        jsonb_build_object('email', v_target_email, 'reset_by', auth.uid())
    );

    RETURN jsonb_build_object('success', true, 'message', 'تم تحديث كلمة المرور بنجاح', 'email', v_target_email);
END;
$$;

-- 5. Fix Branch Subscriptions & Product Limits for Multi-Branch Tenancy
CREATE OR REPLACE FUNCTION public.check_store_product_limit()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_max_products INT; v_current_count INT; v_owner_id UUID;
BEGIN
    IF public.is_system_admin(auth.uid()) THEN RETURN NEW; END IF;
    SELECT owner_id INTO v_owner_id FROM public.stores WHERE id = NEW.store_id;
    SELECT sp.max_products INTO v_max_products
    FROM public.store_subscriptions ss
    JOIN public.subscription_plans sp ON sp.id = ss.plan_id
    JOIN public.stores s ON s.id = ss.store_id
    WHERE (ss.store_id = NEW.store_id OR (v_owner_id IS NOT NULL AND s.owner_id = v_owner_id))
      AND (ss.status = 'active' OR ss.status = 'trialing')
      AND (ss.expires_at IS NULL OR ss.expires_at > NOW())
    ORDER BY ss.created_at DESC LIMIT 1;
    IF v_max_products IS NULL THEN
        SELECT sp.max_products INTO v_max_products
        FROM public.subscription_requests sr
        JOIN public.subscription_plans sp ON sp.id = sr.plan_id
        JOIN public.stores s ON s.id = sr.store_id
        WHERE (sr.store_id = NEW.store_id OR (v_owner_id IS NOT NULL AND s.owner_id = v_owner_id))
          AND sr.status = 'approved'
        ORDER BY sr.updated_at DESC LIMIT 1;
    END IF;
    IF v_max_products IS NULL THEN v_max_products := 1000; END IF;
    SELECT COUNT(*) INTO v_current_count FROM public.products WHERE store_id = NEW.store_id AND deleted_at IS NULL;
    IF v_current_count >= v_max_products THEN
        RAISE EXCEPTION 'subscription_limit_exceeded: product limit (%) reached.', v_max_products;
    END IF;
    RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS enforce_product_limit ON public.products;
CREATE TRIGGER enforce_product_limit BEFORE INSERT ON public.products
FOR EACH ROW EXECUTE FUNCTION public.check_store_product_limit();

-- Backfill active subscriptions to all existing branches
INSERT INTO public.store_subscriptions (
    store_id, plan_id, status, starts_at, expires_at, billing_cycle,
    amount_paid, currency, payment_method, updated_at
)
SELECT DISTINCT ON (b.id)
    b.id, ss.plan_id, ss.status, ss.starts_at, ss.expires_at, ss.billing_cycle,
    0, ss.currency, ss.payment_method, NOW()
FROM public.stores b
JOIN public.stores p ON p.owner_id = b.owner_id AND p.id != b.id
JOIN public.store_subscriptions ss ON ss.store_id = p.id
WHERE ss.status = 'active'
  AND (ss.expires_at IS NULL OR ss.expires_at > NOW())
ORDER BY b.id, ss.created_at DESC
ON CONFLICT (store_id) DO UPDATE
SET plan_id = EXCLUDED.plan_id, status = 'active', expires_at = EXCLUDED.expires_at, updated_at = NOW();
`).then(()=>{m("تم نسخ سكريبت الترحيل الكامل إلى الحافظة! 📋 يمكنك تشغيله في Supabase SQL Editor.","success")})}let Fe=[];async function ee(){const n=document.getElementById("broadcasts-table-body");if(n)try{const{data:e,error:t}=await c.from("system_broadcasts").select("*").order("created_at",{ascending:!1});if(t){console.warn("Broadcasts table not ready:",t),n.innerHTML=I('<tr><td colspan="7" class="text-center text-muted py-3">يرجى تشغيل سكريبت الـ SQL لتفعيل جدول الإشعارات</td></tr>');return}if(Fe=e||[],Fe.length===0){n.innerHTML=I('<tr><td colspan="7" class="text-center py-4 text-secondary">لا توجد إشعارات عامة مرسلة</td></tr>');return}n.innerHTML=I(Fe.map(s=>{let o="bg-info";switch(s.type){case"success":o="bg-success";break;case"warning":o="bg-warning text-dark";break;case"danger":o="bg-danger";break;case"update":o="bg-primary";break}let a;switch(s.target_audience){case"grocery":a="سوبرماركت وبقالة";break;case"pharmacy":a="صيدليات";break;case"restaurant":a="مطاعم وكافيهات";break;case"retail":a="تجزئة وملابس";break;case"pro_plan":a="مشتركي Pro";break;case"basic_plan":a="مشتركي Basic";break;default:a=s.target_audience||"كافة المتاجر"}return`
        <tr>
          <td><span class="badge ${o}">${s.type.toUpperCase()}</span></td>
          <td class="fw-bold">${f(s.title)}</td>
          <td><small class="text-secondary">${f(s.message)}</small></td>
          <td><span class="badge bg-light text-dark border"><i class="fas fa-bullseye me-1 text-primary"></i>${f(a)}</span></td>
          <td><small>${new Date(s.created_at).toLocaleDateString("ar-EG")}</small></td>
          <td>
            <span class="badge ${s.is_active?"bg-success":"bg-secondary"}">${s.is_active?"مفعل":"معطل"}</span>
          </td>
          <td>
            <button class="btn btn-sm ${s.is_active?"btn-outline-warning":"btn-outline-success"}" data-action='toggleBroadcastStatus' data-args='${f(JSON.stringify([s.id,!s.is_active]))}'>
              <i class="fas ${s.is_active?"fa-pause":"fa-play"}"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger" data-action='deleteBroadcast' data-args='${f(JSON.stringify([s.id]))}'>
              <i class="fas fa-trash"></i>
            </button>
          </td>
        </tr>
      `}).join(""))}catch(e){console.error("Error loading broadcasts:",e),n.innerHTML=`<tr><td colspan="7" class="text-center text-danger py-3">${e.message}</td></tr>`}}function wn(){document.getElementById("create-broadcast-form").reset()}async function Mt(n){n.preventDefault();const e=document.getElementById("broadcast-title").value.trim(),t=document.getElementById("broadcast-message").value.trim(),s=document.getElementById("broadcast-type").value,o=document.getElementById("broadcast-audience").value,a=document.getElementById("broadcast-action-url").value.trim();try{const{error:i}=await c.from("system_broadcasts").insert({title:e,message:t,type:s,target_audience:o,action_url:a||null,is_active:!0});if(i)throw i;m("تم إرسال وبث الإشعار للمتاجر المستهدفة بنجاح 🎉","success"),bootstrap.Modal.getInstance(document.getElementById("modal-create-broadcast")).hide(),await ee()}catch(i){m("فشل إرسال البث: "+i.message,"danger")}}async function En(n,e){try{const{error:t}=await c.from("system_broadcasts").update({is_active:e}).eq("id",n);if(t)throw t;m("تم تحديث حالة البث بنجاح","success"),await ee()}catch(t){m("فشل التعديل: "+t.message,"danger")}}async function vn(n){if(confirm("هل أنت متأكد من حذف هذا الإشعار؟"))try{const{error:e}=await c.from("system_broadcasts").delete().eq("id",n);if(e)throw e;m("تم حذف الإشعار بنجاح","success"),await ee()}catch(e){m("فشل حذف الإشعار: "+e.message,"danger")}}async function hn(){const{data:{user:n},error:e}=await c.auth.getUser();if(e||!n)return null;const{data:t}=await c.from("profiles").select("id, full_name, phone, is_system_admin, avatar_url").eq("id",n.id).single();let s=null;if(t&&!t.is_system_admin){const{data:o}=await c.from("admin_employees").select("*").eq("user_id",n.id).eq("is_active",!0).maybeSingle();o&&(s=o)}return{...n,profile:t||{full_name:n.email,is_system_admin:!1},adminEmployee:s}}async function Dt(){await c.auth.signOut(),window.location.href="login.html"}async function In(){var e;const n=await hn();return!n||!((e=n.profile)!=null&&e.is_system_admin)&&!n.adminEmployee?(window.location.href="login.html",null):(window.hasAdminPermission=function(t){var s;return(s=n.profile)!=null&&s.is_system_admin?!0:!n.adminEmployee||!n.adminEmployee.permissions?!1:n.adminEmployee.permissions.includes(t)},n)}async function xn(){try{const{data:{user:n}}=await c.auth.getUser();if(!n)return;const{data:e}=await c.from("profiles").select("full_name").eq("id",n.id).single();document.getElementById("admin-setting-name").value=(e==null?void 0:e.full_name)||"",document.getElementById("admin-setting-password").value="",new bootstrap.Modal(document.getElementById("modal-admin-settings")).show()}catch(n){console.error("Error fetching admin settings:",n),m("خطأ في جلب بيانات الحساب","danger")}}async function Bn(){var s;const n=document.getElementById("admin-setting-name").value.trim(),e=document.getElementById("admin-setting-password").value.trim(),t=document.getElementById("admin-setting-save-btn");if(!n)return m("الرجاء إدخال الاسم الكامل","warning");if(e&&e.length<6)return m("كلمة المرور يجب ألا تقل عن 6 أحرف","warning");try{t.disabled=!0,t.innerHTML=I('<i class="fas fa-spinner fa-spin me-1"></i> جاري الحفظ...');const{data:{user:o}}=await c.auth.getUser();if(!o)throw new Error("غير مسجل الدخول");const{error:a}=await c.from("profiles").update({full_name:n}).eq("id",o.id);if(a)throw a;if(e){const{error:r}=await c.auth.updateUser({password:e});if(r)throw r}const i=document.getElementById("admin-user-name");i&&(i.textContent=n),m("تم حفظ التعديلات بنجاح","success"),(s=bootstrap.Modal.getInstance(document.getElementById("modal-admin-settings")))==null||s.hide()}catch(o){m("فشل حفظ التعديلات: "+o.message,"danger")}finally{t.disabled=!1,t.innerHTML=I('<i class="fas fa-save me-1"></i> حفظ التعديلات')}}let je=null,Ge=null,Ve=null;async function O(){try{const[n,e,t,s,o,a,i,r]=await Promise.all([c.from("stores").select("id, name, business_type, is_active, deleted_at",{count:"exact"}),c.from("profiles").select("id, is_system_admin",{count:"exact"}),c.from("audit_logs").select("id",{count:"exact"}),c.from("store_subscriptions").select("*, subscription_plans(id, name, code, price, duration_days)"),c.from("subscription_plans").select("*").is("deleted_at",null),c.from("invoices").select("total, payment_status, store_id, created_at").is("deleted_at",null),c.from("shifts").select("id, store_id, status, opened_at").eq("status","open"),c.from("products").select("id",{count:"exact",head:!0}).is("deleted_at",null)]),d=n.data||[],l=d.filter(D=>!D.deleted_at).length,p=d.filter(D=>D.is_active&&!D.deleted_at).length,g=e.count||0,_=t.count||0,u=r.count||0,E=a.data||[];let x=0;E.forEach(D=>{const A=(D.payment_status||"").toLowerCase();A!=="cancelled"&&A!=="void"&&(x+=Number(D.total||0))});const v=i.data||[],B=new Set(v.map(D=>D.store_id)),T=document.getElementById("stat-total-stores");T&&(T.textContent=l);const M=document.getElementById("stat-active-stores");M&&(M.textContent=p);const h=document.getElementById("stat-total-users");h&&(h.textContent=g);const S=document.getElementById("stat-total-audits");S&&(S.textContent=_);const w=document.getElementById("stat-platform-gmv");w&&(w.textContent=`₪${x.toLocaleString("ar-EG",{minimumFractionDigits:2,maximumFractionDigits:2})}`);const C=document.getElementById("stat-platform-sales-count");C&&(C.textContent=E.length.toLocaleString("ar-EG"));const $=document.getElementById("stat-active-shifts-today");$&&($.textContent=`${B.size} متجر متصل`);const y=document.getElementById("stat-total-products");y&&(y.textContent=u.toLocaleString("ar-EG")),Sn(d,s.data||[],o.data||[],E)}catch(n){console.error("Error loading stats:",n)}}function Sn(n,e,t,s){if(typeof Chart>"u")return;const o=document.getElementById("chart-plan-distribution");if(o){const r={};t.forEach(p=>{r[p.name]=0}),r["تجريبي / بدون باقة"]=0,e.forEach(p=>{var _;const g=((_=p.subscription_plans)==null?void 0:_.name)||"تجريبي / بدون باقة";r[g]=(r[g]||0)+1});const d=Object.keys(r),l=Object.values(r);je&&je.destroy(),je=new Chart(o,{type:"doughnut",data:{labels:d,datasets:[{data:l.length>0&&l.some(p=>p>0)?l:[1],backgroundColor:["#3b82f6","#10b981","#f59e0b","#8b5cf6","#64748b"],borderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{font:{family:"Cairo"}}}}}})}const a=document.getElementById("chart-revenue-trends");if(a){const r=t.map(l=>l.name),d=t.map(l=>e.filter(g=>g.plan_id===l.id&&g.status==="active").length*Number(l.price||0));Ge&&Ge.destroy(),Ge=new Chart(a,{type:"bar",data:{labels:r.length>0?r:["Basic","Pro","Enterprise"],datasets:[{label:"الإيراد الشهري المقدر (₪ MRR)",data:d.length>0?d:[0,0,0],backgroundColor:"rgba(16, 185, 129, 0.85)",borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,ticks:{callback:l=>"₪"+l}}},plugins:{legend:{display:!1}}}})}const i=document.getElementById("chart-top-stores");if(i){const r={};n.forEach(g=>{r[g.id]={name:g.name,gmv:0}}),s.forEach(g=>{if(g.store_id&&r[g.store_id]){const _=(g.payment_status||"").toLowerCase();_!=="cancelled"&&_!=="void"&&(r[g.store_id].gmv+=Number(g.total||0))}});const d=Object.values(r).sort((g,_)=>_.gmv-g.gmv).slice(0,5),l=d.map(g=>g.name),p=d.map(g=>g.gmv);Ve&&Ve.destroy(),Ve=new Chart(i,{type:"bar",data:{labels:l.length>0?l:["لا توجد مبيعات مسجلة"],datasets:[{label:"إجمالي مبيعات المتجر (₪)",data:p.length>0?p:[0],backgroundColor:"#3b82f6",borderRadius:6}]},options:{indexAxis:"y",responsive:!0,maintainAspectRatio:!1,scales:{x:{beginAtZero:!0,ticks:{callback:g=>"₪"+g}}},plugins:{legend:{display:!1}}}})}}let q=[],Ee=null;async function J(){const n=document.getElementById("stores-table-body");if(!n)return;n.innerHTML=I('<tr><td colspan="7" class="text-center py-3"><i class="fas fa-spinner fa-spin"></i> جاري تحميل المتاجر...</td></tr>');const{data:e,error:t}=await c.from("stores").select(`
      id, owner_id, name, business_type, phone, currency, is_active, created_at, deleted_at,
      profiles!stores_owner_id_fkey(id, full_name, phone)
    `).order("created_at",{ascending:!1});if(t){n.innerHTML=I(`<tr><td colspan="7" class="text-danger text-center">خطأ: ${t.message}</td></tr>`);return}q=e||[],kt(q)}function kt(n){const e=document.getElementById("stores-table-body"),t=document.getElementById("stores-count-badge");if(e){if(t&&(t.textContent=`المتاجر: ${n.length}`),!n||n.length===0){e.innerHTML=I('<tr><td colspan="7" class="text-muted text-center py-4">لا توجد متاجر تطابق معايير البحث</td></tr>');return}e.innerHTML=I(n.map((s,o)=>{var a;return`
    <tr class="${s.deleted_at?"table-secondary text-muted":""}">
      <td>${o+1}</td>
      <td><strong>${f(s.name)}</strong></td>
      <td><span class="badge bg-info">${f(s.business_type||"عام")}</span></td>
      <td>${f(((a=s.profiles)==null?void 0:a.full_name)||"غير معروف")}</td>
      <td><code>${s.currency}</code></td>
      <td>
        <span class="badge ${s.is_active&&!s.deleted_at?"bg-success":"bg-danger"}">
          ${s.deleted_at?"محذوف (Soft Delete)":s.is_active?"نشط":"معطل"}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline-info me-1" data-action='openStoreDetails' data-args='${f(JSON.stringify([s.id]))}' title="عرض التفاصيل الشاملة">
          <i class="fas fa-eye"></i> تفاصيل
        </button>
        <button class="btn btn-sm btn-outline-warning me-1" data-action='openEditStoreModal' data-args='${f(JSON.stringify([s.id]))}' title="تعديل بيانات المتجر">
          <i class="fas fa-edit"></i> تعديل
        </button>
        <button class="btn btn-sm btn-outline-primary me-1" data-action='toggleStoreStatus' data-args='${f(JSON.stringify([s.id,!s.is_active]))}'>
          <i class="fas ${s.is_active?"fa-ban":"fa-check"}"></i> ${s.is_active?"تعطيل":"تفعيل"}
        </button>
      </td>
    </tr>
  `}).join(""))}}function Tn(){var s,o;const n=(((s=document.getElementById("search-stores"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("filter-stores-status"))==null?void 0:o.value)||"",t=q.filter(a=>{var d;const i=!n||a.name&&a.name.toLowerCase().includes(n)||a.business_type&&a.business_type.toLowerCase().includes(n)||a.phone&&a.phone.toLowerCase().includes(n)||((d=a.profiles)==null?void 0:d.full_name)&&a.profiles.full_name.toLowerCase().includes(n);let r=!0;return e==="active"?r=a.is_active&&!a.deleted_at:e==="inactive"&&(r=!a.is_active||!!a.deleted_at),i&&r});kt(t)}function Ln(){if(q.length===0){m("لا توجد بيانات متاجر للتصدير","warning");return}const n=["رقم","اسم المحل","نوع النشاط","المالك","الهاتف","العملة","الحالة","تاريخ الإنشاء"],e=q.map((t,s)=>{var o,a;return[s+1,t.name,t.business_type||"عام",((o=t.profiles)==null?void 0:o.full_name)||"غير معروف",((a=t.profiles)==null?void 0:a.phone)||"-",t.currency,t.is_active?"نشط":"معطل",new Date(t.created_at).toLocaleDateString("ar-EG")]});j("stores_list.csv",n,e)}async function re(n){var a,i,r,d,l,p,g,_,u,E,x;const e=q.find(v=>v.id===n);if(!e)return;if(Ee=n,!e.owner_id&&!((a=e.profiles)!=null&&a.id))try{const{data:v}=await c.from("stores").select("owner_id, profiles!stores_owner_id_fkey(id, full_name, phone)").eq("id",n).maybeSingle();v&&(e.owner_id=v.owner_id,v.profiles&&(e.profiles=v.profiles))}catch(v){console.warn("Could not fetch store owner info fallback:",v)}document.getElementById("store-det-name").textContent=e.name;const t=document.getElementById("store-det-phone");t&&(t.textContent=e.phone||((i=e.profiles)==null?void 0:i.phone)||"غير مسجل"),document.getElementById("store-det-type").textContent=e.business_type||"عام",document.getElementById("store-det-owner").textContent=((r=e.profiles)==null?void 0:r.full_name)||"غير معروف",document.getElementById("store-det-currency").textContent=e.currency||"ILS",document.getElementById("store-det-created").textContent=new Date(e.created_at).toLocaleDateString("ar-EG");const s=document.getElementById("store-det-status-badge");s&&(s.className=`badge ${e.is_active&&!e.deleted_at?"bg-success":"bg-danger"} fs-6 mt-1`,s.textContent=e.deleted_at?"محذوف":e.is_active?"نشط":"معطل");try{const[v,B,T,M,h,S,w,C,$]=await Promise.all([c.from("store_subscriptions").select("*, subscription_plans(id, name, code, max_devices, max_products, max_customers, max_suppliers, max_invoices)").eq("store_id",n).maybeSingle(),c.from("subscription_invoices").select("*").eq("store_id",n).order("created_at",{ascending:!1}),c.from("products").select("id",{count:"exact",head:!0}).eq("store_id",n).is("deleted_at",null),c.from("store_employees").select("id",{count:"exact",head:!0}).eq("store_id",n).is("deleted_at",null),c.from("invoices").select("id, invoice_number, total, subtotal, payment_status, payment_method, created_at").eq("store_id",n).is("deleted_at",null).order("created_at",{ascending:!1}),c.from("shifts").select("id, status, opened_at, starting_cash, profiles!shifts_opened_by_fkey(full_name)").eq("store_id",n).order("opened_at",{ascending:!1}),c.from("store_active_devices").select("*").eq("store_id",n).eq("is_active",!0).order("last_active_at",{ascending:!1}),c.from("customers").select("id",{count:"exact",head:!0}).eq("store_id",n).is("deleted_at",null),c.from("suppliers").select("id",{count:"exact",head:!0}).eq("store_id",n).is("deleted_at",null)]),y=v.data,D=document.getElementById("store-det-plan-badge"),A=document.getElementById("store-det-expires");y&&y.subscription_plans?(D.textContent=y.subscription_plans.name,A.textContent=y.expires_at?new Date(y.expires_at).toLocaleDateString("ar-EG"):"غير محدد"):(D.textContent="تجريبي / بدون باقة",A.textContent="غير محدد");const P=T.count??0,ge=M.count??0;document.getElementById("store-det-products-count").textContent=`${P}`,document.getElementById("store-det-employees-count").textContent=`${ge}`;const H=h.data||[];let ye=0;H.forEach(b=>{const L=(b.payment_status||b.status||"").toLowerCase();L!=="cancelled"&&L!=="void"&&(ye+=Number(b.total||b.total_amount||0))});const st=document.getElementById("store-det-sales-count");st&&(st.textContent=`${H.length} فاتورة مبيعات`);const at=document.getElementById("store-det-sales-gmv");at&&(at.textContent=`₪${ye.toLocaleString("ar-EG",{minimumFractionDigits:2,maximumFractionDigits:2})}`);const Be=(y==null?void 0:y.custom_max_products)??((d=y==null?void 0:y.subscription_plans)==null?void 0:d.max_products)??500,Se=(y==null?void 0:y.custom_max_invoices)??((l=y==null?void 0:y.subscription_plans)==null?void 0:l.max_invoices)??1e3,Te=(y==null?void 0:y.custom_max_customers)??((p=y==null?void 0:y.subscription_plans)==null?void 0:p.max_customers)??500,Le=(y==null?void 0:y.custom_max_suppliers)??((g=y==null?void 0:y.subscription_plans)==null?void 0:g.max_suppliers)??100,ot=(C==null?void 0:C.count)??0,rt=($==null?void 0:$.count)??0,it=H.length,_e=b=>b>=99999?"غير محدود":Number(b).toLocaleString("ar-EG"),$e=document.getElementById("store-det-usage-products");$e&&($e.textContent=`${P} / ${_e(Be)}`,$e.className=`fw-bold fs-6 ${P>=Be&&Be<99999?"text-danger":"text-dark"}`);const Ce=document.getElementById("store-det-usage-invoices");Ce&&(Ce.textContent=`${it} / ${_e(Se)}`,Ce.className=`fw-bold fs-6 ${it>=Se&&Se<99999?"text-danger":"text-dark"}`);const Me=document.getElementById("store-det-usage-customers");Me&&(Me.textContent=`${ot} / ${_e(Te)}`,Me.className=`fw-bold fs-6 ${ot>=Te&&Te<99999?"text-danger":"text-dark"}`);const De=document.getElementById("store-det-usage-suppliers");De&&(De.textContent=`${rt} / ${_e(Le)}`,De.className=`fw-bold fs-6 ${rt>=Le&&Le<99999?"text-danger":"text-dark"}`);const ke=(_=S.data)==null?void 0:_[0],ne=document.getElementById("store-det-shift-status");ne&&(((ke==null?void 0:ke.status)||"").toUpperCase()==="OPEN"?(ne.className="badge bg-success",ne.textContent="🟢 شفت كاشير مفتوح حالياً"):(ne.className="badge bg-secondary",ne.textContent="⚪ لا يوجد شفت نشط"));const se=B.data||[];let dt=0;se.forEach(b=>{const L=(b.status||"").toLowerCase();(L==="paid"||L==="completed"||L==="active")&&(dt+=Number(b.amount||0))}),document.getElementById("store-det-invoices-count").textContent=`${se.length} فواتير اشتراك`;const ct=document.getElementById("store-det-sub-badge-count");ct&&(ct.textContent=`${se.length} فواتير`),document.getElementById("store-det-total-paid").textContent=`₪${dt.toFixed(2)}`;const Re=document.getElementById("store-det-sub-invoices-tbody");Re&&(se.length===0?Re.innerHTML='<tr><td colspan="8" class="text-muted text-center p-3">لا توجد فواتير اشتراك مسددة لهذا المتجر بعد.</td></tr>':Re.innerHTML=I(se.map((b,L)=>{var k;return`
            <tr>
              <td>${L+1}</td>
              <td><code>${f(b.invoice_number||((k=b.id)==null?void 0:k.slice(0,8)))}</code></td>
              <td class="fw-bold text-success">₪${Number(b.amount||0).toFixed(2)}</td>
              <td><span class="badge bg-info">${f(b.billing_cycle||"شهري")}</span></td>
              <td><span class="badge bg-light text-dark border">${f(b.payment_method||"يدوي")}</span></td>
              <td><span class="badge ${b.status==="paid"?"bg-success":"bg-warning"}">${b.status==="paid"?"مسددة":"معلقة"}</span></td>
              <td>${b.paid_at||b.created_at?new Date(b.paid_at||b.created_at).toLocaleDateString("ar-EG"):"-"}</td>
              <td>
                <button class="btn btn-sm btn-outline-primary" data-action="printInvoiceReceipt" data-args='${f(JSON.stringify([b.id]))}' title="طباعة سند القبض">
                  <i class="fas fa-print me-1"></i> سند
                </button>
              </td>
            </tr>
          `}).join("")));const Ae=document.getElementById("store-det-sales-tbody");Ae&&(H.length===0?Ae.innerHTML='<tr><td colspan="6" class="text-muted text-center p-3">لا توجد فواتير مبيعات مسجلة في هذا المتجر بعد.</td></tr>':Ae.innerHTML=I(H.slice(0,10).map((b,L)=>{var k;return`
            <tr>
              <td>${L+1}</td>
              <td><code>${f(b.invoice_number||((k=b.id)==null?void 0:k.slice(0,8))||"-")}</code></td>
              <td class="fw-bold text-success">₪${Number(b.total||b.total_amount||0).toFixed(2)}</td>
              <td><span class="badge bg-light text-dark border">${f(b.payment_method||"كاش")}</span></td>
              <td><span class="badge ${(b.payment_status||b.status)==="paid"?"bg-success":"bg-warning"}">${f(b.payment_status||b.status||"مكتملة")}</span></td>
              <td>${b.created_at?new Date(b.created_at).toLocaleString("ar-EG"):"-"}</td>
            </tr>
          `}).join("")));const Ne=document.getElementById("store-det-staff-tbody");if(Ne){const{data:b}=await c.from("store_employees").select("*, profiles:user_id(full_name, phone), roles:role_id(name)").eq("store_id",e.id);!b||b.length===0?Ne.innerHTML='<tr><td colspan="5" class="text-muted text-center p-3">لم يتم إضافة موظفين أو كاشيرات إضافيين بعد.</td></tr>':Ne.innerHTML=I(b.map((L,k)=>{var R,G,yt;return`
            <tr>
              <td>${k+1}</td>
              <td class="fw-bold">${f(((R=L.profiles)==null?void 0:R.full_name)||L.full_name||L.name||"-")}</td>
              <td><code>${f(((G=L.profiles)==null?void 0:G.phone)||L.email||"-")}</code></td>
              <td><span class="badge bg-primary-subtle text-primary">${f(((yt=L.roles)==null?void 0:yt.name)||L.role||"كاشير")}</span></td>
              <td><span class="badge ${L.is_active!==!1?"bg-success":"bg-danger"}">${L.is_active!==!1?"نشط":"معطل"}</span></td>
            </tr>
          `}).join(""))}const Oe=document.getElementById("store-det-shifts-tbody");if(Oe){const b=S.data||[];b.length===0?Oe.innerHTML='<tr><td colspan="6" class="text-muted text-center p-3">لا توجد جلسات شفت كاشير مسجلة في هذا المتجر بعد.</td></tr>':Oe.innerHTML=I(b.slice(0,10).map((L,k)=>{var R,G;return`
            <tr>
              <td>${k+1}</td>
              <td><code>#${f((R=L.id)==null?void 0:R.slice(0,6))}</code></td>
              <td>${f(((G=L.profiles)==null?void 0:G.full_name)||"الكاشير")}</td>
              <td>₪${Number(L.starting_cash||L.opening_cash||0).toFixed(2)}</td>
              <td><span class="badge ${(L.status||"").toUpperCase()==="OPEN"?"bg-success":"bg-secondary"}">${(L.status||"").toUpperCase()==="OPEN"?"🟢 مفتوح":"مغلق"}</span></td>
              <td>${L.opened_at?new Date(L.opened_at).toLocaleString("ar-EG"):"-"}</td>
            </tr>
          `}).join(""))}const be=(w==null?void 0:w.data)||[],Pe=(y==null?void 0:y.custom_max_devices)??((u=y==null?void 0:y.subscription_plans)==null?void 0:u.max_devices)??1,qe=document.getElementById("store-det-devices-badge");qe&&(qe.textContent=`${be.length} أجهزة نشطة`,qe.className=`badge fs-6 ${be.length>Pe?"bg-danger":"bg-primary"}`);const lt=document.getElementById("store-det-devices-limit");lt&&(lt.textContent=`الحد المسموح للباقة: ${Pe} ${Pe===1?"جهاز":"أجهزة"}`);const He=document.getElementById("store-det-devices-tbody");He&&(be.length===0?He.innerHTML='<tr><td colspan="6" class="text-muted text-center py-4"><i class="fas fa-mobile-alt me-1"></i> لا توجد أجهزة متصلة حالياً بهذا الحساب</td></tr>':He.innerHTML=I(be.map(b=>{const L=b.last_active_at?new Date(b.last_active_at).toLocaleString("ar-EG",{dateStyle:"short",timeStyle:"short"}):"غير محدد",k=f(b.device_name||b.device_model||"جوال متصل"),R=f(b.device_id||"-"),G=f([b.os_version,b.app_version?`v${b.app_version}`:""].filter(Boolean).join(" - ")||"Android/iOS");return`
              <tr>
                <td>
                  <div class="d-flex align-items-center gap-2">
                    <i class="fas fa-mobile-alt text-primary fs-5"></i>
                    <div>
                      <div class="fw-bold">${k}</div>
                      <small class="text-muted">${f(b.device_model||"")}</small>
                    </div>
                  </div>
                </td>
                <td><code>${R.length>20?R.slice(0,18)+"...":R}</code></td>
                <td>
                  <span class="badge bg-light text-dark border">${G}</span>
                </td>
                <td><small>${L}</small></td>
                <td>
                  <span class="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25">
                    <i class="fas fa-wifi me-1"></i> متصل
                  </span>
                </td>
                <td class="text-center">
                  <button class="btn btn-sm btn-outline-danger" data-action="disconnectDeviceFromDetails" data-args='${f(JSON.stringify([b.id,e.id]))}' title="قطع الاتصال وتسجيل الخروج">
                    <i class="fas fa-sign-out-alt me-1"></i> طرد
                  </button>
                </td>
              </tr>
            `}).join("")));const Ue=e.phone||((E=e.profiles)==null?void 0:E.phone),we=document.getElementById("store-det-btn-whatsapp");if(we)if(Ue){we.classList.remove("d-none");let b=Ue.replace(/[^0-9]/g,"");b.startsWith("0")&&(b="970"+b.slice(1)),we.href=`https://wa.me/${b}?text=${encodeURIComponent(`مرحباً ${((x=e.profiles)==null?void 0:x.full_name)||""}، بخصوص متجركم (${e.name}) على منصة SaaS POS:`)}`}else we.classList.add("d-none");const mt=document.getElementById("store-det-btn-backup");mt&&(mt.onclick=()=>qt(e.id));const ut=document.getElementById("store-det-btn-seed-data");ut&&(ut.onclick=()=>Pt(e.id));const pt=document.getElementById("store-det-btn-reset-pass");pt&&(pt.onclick=()=>{var L,k,R;const b=e.owner_id||((L=e.profiles)==null?void 0:L.id);Rt(b,((k=e.profiles)==null?void 0:k.full_name)||"مالك المتجر",((R=e.profiles)==null?void 0:R.email)||"",Ue||"",e.name)});const ft=document.getElementById("store-det-btn-manage-sub");ft&&(ft.onclick=()=>{var L;const b=bootstrap.Modal.getInstance(document.getElementById("modal-store-details"));b&&b.hide(),window.openManageSubscription&&window.openManageSubscription(e.id,e.name,((L=e.profiles)==null?void 0:L.full_name)||"",y==null?void 0:y.plan_id,y==null?void 0:y.status,y==null?void 0:y.billing_cycle,y!=null&&y.expires_at?y.expires_at.split("T")[0]:"",y==null?void 0:y.notes,y==null?void 0:y.custom_max_devices,y==null?void 0:y.custom_max_products,y==null?void 0:y.custom_max_customers,y==null?void 0:y.custom_max_suppliers,y==null?void 0:y.custom_max_invoices)});const gt=document.getElementById("store-det-btn-add-employee");gt&&(gt.onclick=()=>{const b=bootstrap.Modal.getInstance(document.getElementById("modal-store-details"));b&&b.hide(),Ht(e.id)})}catch(v){console.error("Error fetching store 360 details:",v)}const o=document.getElementById("modal-store-details");o&&new bootstrap.Modal(o).show()}async function Rt(n,e,t,s,o){if(!n){m("لا يوجد معرف مالك مرتبط بهذا المتجر","warning");return}document.getElementById("reset-owner-id").value=n,document.getElementById("reset-owner-name").textContent=e||"-",document.getElementById("reset-owner-email").textContent=t||"جاري التحميل...",document.getElementById("reset-owner-store").textContent=o||"-",document.getElementById("reset-owner-phone").value=s||"";const a=document.getElementById("reset-owner-new-password");a&&(a.value=At());const i=document.getElementById("modal-reset-owner-password");if(i&&window.bootstrap&&new window.bootstrap.Modal(i).show(),!t&&n)try{const{data:r}=await c.rpc("admin_get_employee_email",{p_user_id:n}),d=document.getElementById("reset-owner-email");d&&(d.textContent=r||"-")}catch{const r=document.getElementById("reset-owner-email");r&&(r.textContent="-")}}function At(){const n="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$";let e="";for(let t=0;t<10;t++)e+=n.charAt(Math.floor(Math.random()*n.length));return e}async function Nt(n){var l,p,g,_,u;n.preventDefault();const e=document.getElementById("reset-owner-id").value,t=document.getElementById("reset-owner-new-password").value.trim(),s=document.getElementById("reset-owner-phone").value.trim(),o=document.getElementById("reset-owner-name").textContent.trim(),a=document.getElementById("reset-owner-store").textContent.trim(),i=((l=document.getElementById("reset-owner-send-email"))==null?void 0:l.checked)??!0,r=((p=document.getElementById("reset-owner-send-wa"))==null?void 0:p.checked)??!1;if(!e||!t){m("يرجى كتابة كلمة المرور الجديدة","warning");return}const d=document.getElementById("btn-submit-reset-password");d&&(d.disabled=!0,d.innerHTML='<span class="spinner-border spinner-border-sm me-1"></span> جاري التحديث...');try{const{data:E,error:x}=await c.rpc("admin_reset_user_password",{p_user_id:e,p_new_password:t});if(x)throw x;if(E&&E.success===!1)throw new Error(E.error||"فشل تحديث كلمة المرور للمستخدم");const v=document.getElementById("reset-owner-email"),B=v?v.textContent.trim():"",T=(E==null?void 0:E.email)||(B&&B!=="-"&&B!=="جاري التحميل..."?B:"");m("تم تعيين وتحديث كلمة المرور للمالك بنجاح! 🔑","success");const M=`🔐 تم تحديث بيانات الدخول لمتجركم (${a})`,h=`مرحباً ${o}،
تمت إعادة تعيين كلمة المرور الخاصة بحسابكم على منصة المحاسب الذكي (التاجر الذكي).

بيانات الدخول الجديدة:
- البريد الإلكتروني: ${T||"بريدك المسجل"}
- كلمة المرور الجديدة: ${t}

نصيحة أمنية: يرجى تسجيل الدخول وتغيير كلمة المرور من إعدادات حسابك بعد تسجيل الدخول الأول.`;if(i&&T){let w=!1,C=on,$="onboarding@resend.dev";try{const{data:y}=await c.from("system_settings").select("value").eq("key","email_service").maybeSingle();(g=y==null?void 0:y.value)!=null&&g.resend_api_key&&(C=y.value.resend_api_key),(_=y==null?void 0:y.value)!=null&&_.sender_email&&($=y.value.sender_email)}catch(y){console.warn("API Email settings error:",y)}if(C)try{const y=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${C}`,"Content-Type":"application/json"},body:JSON.stringify({from:$,to:[T],subject:M,text:h,html:`
                <div dir="rtl" style="font-family: Arial, Tahoma, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
                  <div style="text-align: center; margin-bottom: 25px;">
                    <h2 style="color: #0f172a; margin: 0 0 6px 0; font-size: 22px;">🔐 تم تحديث بيانات الدخول لمتجركم</h2>
                    <span style="display: inline-block; background-color: #f1f5f9; padding: 4px 12px; border-radius: 20px; font-weight: bold; color: #0284c7; font-size: 14px;">${f(a)}</span>
                  </div>
                  
                  <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                    مرحباً <strong>${f(o)}</strong>،<br>
                    تمت إعادة تعيين كلمة المرور الخاصة بحسابكم على منصة <strong>المحاسب الذكي (التاجر الذكي)</strong>.
                  </p>

                  <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 18px; margin-bottom: 25px;">
                    <div style="font-weight: bold; color: #0f172a; margin-bottom: 12px; font-size: 15px;">بيانات الدخول الجديدة:</div>
                    <div style="margin-bottom: 10px; font-size: 14px;">
                      <strong>• البريد الإلكتروني:</strong> <code style="background: #e2e8f0; padding: 3px 8px; border-radius: 4px; font-family: monospace; font-size: 14px;">${f(T)}</code>
                    </div>
                    <div style="font-size: 14px;">
                      <strong>• كلمة المرور الجديدة:</strong> <code style="background: #fee2e2; color: #dc2626; padding: 3px 8px; border-radius: 4px; font-family: monospace; font-size: 15px; font-weight: bold;">${f(t)}</code>
                    </div>
                  </div>

                  <div style="background-color: #eff6ff; border-right: 4px solid #3b82f6; padding: 12px 16px; border-radius: 4px; margin-bottom: 25px; font-size: 13px; color: #1d4ed8; line-height: 1.6;">
                    💡 <strong>نصيحة أمنية:</strong> يرجى تسجيل الدخول وتغيير كلمة المرور من إعدادات حسابك بعد تسجيل الدخول الأول.
                  </div>

                  <div style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 16px; color: #94a3b8; font-size: 12px;">
                    تم إرسال هذا البريد تلقائياً من لوحة إدارة المحاسب الذكي (التاجر الذكي).
                  </div>
                </div>
              `})}),D=await y.json();y.ok&&D.id?(w=!0,m(`تم إرسال بريد إلكتروني رسمي للمالك بنجاح عبر Resend! ✉️ (${T})`,"success")):(console.warn("Resend API response error:",D),D.message&&m(D.message,"warning"))}catch(y){console.warn("API Email sending error:",y)}if(!w){const y=`mailto:${T}?subject=${encodeURIComponent(M)}&body=${encodeURIComponent(h)}`;window.open(y,"_blank"),m("تم تجهيز وفتح البريد الإلكتروني للإرسال ✉️","info")}}if(r&&s){let w=s.replace(/[^0-9]/g,"");w.startsWith("0")&&(w="970"+w.slice(1));const C=`مرحباً ${o}،
تم تحديث بيانات الدخول لمتجركم (${a}) على منصة المحاسب الذكي (التاجر الذكي).

بيانات الدخول الجديدة:
- البريد الإلكتروني: ${T}
- كلمة المرور الجديدة: ${t}

نصيحة أمنية: يرجى تسجيل الدخول وتغيير كلمة المرور من إعدادات حسابك بعد تسجيل الدخول الأول.`;window.open(`https://wa.me/${w}?text=${encodeURIComponent(C)}`,"_blank")}const S=document.getElementById("modal-reset-owner-password");S&&window.bootstrap&&((u=window.bootstrap.Modal.getInstance(S))==null||u.hide())}catch(E){m("فشل إعادة تعيين كلمة المرور: "+E.message,"danger")}finally{d&&(d.disabled=!1,d.innerHTML='<i class="fas fa-key me-1"></i> حفظ وتحديث كلمة المرور')}}function $n(n){var s;const e=q.find(o=>o.id===n);if(!e)return;document.getElementById("edit-store-id").value=e.id,document.getElementById("edit-store-name").value=e.name||"",document.getElementById("edit-store-type").value=e.business_type||"",document.getElementById("edit-store-phone").value=e.phone||((s=e.profiles)==null?void 0:s.phone)||"",document.getElementById("edit-store-currency").value=e.currency||"ILS";const t=document.getElementById("modal-edit-store");t&&window.bootstrap&&new window.bootstrap.Modal(t).show()}async function Ot(n){var r;n.preventDefault();const e=document.getElementById("edit-store-id").value,t=document.getElementById("edit-store-name").value.trim(),s=document.getElementById("edit-store-type").value.trim(),o=document.getElementById("edit-store-phone").value.trim(),a=document.getElementById("edit-store-currency").value.trim();if(!e||!t){m("يرجى كتابة اسم المتجر","warning");return}const i=document.getElementById("btn-submit-edit-store");i&&(i.disabled=!0,i.innerHTML='<span class="spinner-border spinner-border-sm me-1"></span> جاري الحفظ...');try{const{error:d}=await c.from("stores").update({name:t,business_type:s,phone:o,currency:a,updated_at:new Date().toISOString()}).eq("id",e);if(d)throw d;await c.from("audit_logs").insert({store_id:e,action:"UPDATE_STORE_INFO",entity_type:"stores",entity_id:e,new_values:{name:t,business_type:s,phone:o,currency:a}}),m("تم تحديث بيانات المتجر بنجاح! 🎉","success");const l=document.getElementById("modal-edit-store");l&&window.bootstrap&&((r=window.bootstrap.Modal.getInstance(l))==null||r.hide()),await J()}catch(d){m("فشل حفظ بيانات المتجر: "+d.message,"danger")}finally{i&&(i.disabled=!1,i.innerHTML='<i class="fas fa-save me-1"></i> حفظ التعديلات')}}async function Pt(n){const e=q.find(s=>s.id===n);if(!(!e||!confirm(`هل تريد توليد وإدخال بيانات تجريبية (5 منتجات، 3 فواتير بيع، وشفت كاشير مفتوح) لمتجر "${e.name}" لمعاينة كافة التبويبات والمؤشرات؟`))){m("جاري توليد وإدخال البيانات التجريبية للمتجر...","info");try{const s=[{store_id:n,name:"حليب المراعي 1 لتر",barcode:"6291003000012",sale_price:6.5,purchase_price:5},{store_id:n,name:"شيبس برينجلز كلاسيك",barcode:"8690504001234",sale_price:10,purchase_price:7.5},{store_id:n,name:"كوكاكولا 330 مل",barcode:"5449000000996",sale_price:2.5,purchase_price:1.8},{store_id:n,name:"أرز مصري 5 كجم",barcode:"6281007000101",sale_price:28,purchase_price:22},{store_id:n,name:"زيت زيتون بكر 1 لتر",barcode:"6251001000555",sale_price:35,purchase_price:28}],{error:o}=await c.from("products").upsert(s,{ignoreDuplicates:!0});o&&console.warn("Demo products error:",o);const a=[{store_id:n,invoice_number:"INV-"+Math.floor(1e5+Math.random()*9e5),total:85,subtotal:85,paid_amount:85,payment_status:"paid",created_at:new Date(Date.now()-36e5*2).toISOString()},{store_id:n,invoice_number:"INV-"+Math.floor(1e5+Math.random()*9e5),total:142.5,subtotal:142.5,paid_amount:142.5,payment_status:"paid",created_at:new Date(Date.now()-36e5*5).toISOString()},{store_id:n,invoice_number:"INV-"+Math.floor(1e5+Math.random()*9e5),total:39,subtotal:39,paid_amount:39,payment_status:"paid",created_at:new Date(Date.now()-36e5*8).toISOString()}],{error:i}=await c.from("invoices").insert(a);i&&console.warn("Invoices insert error:",i);const r={store_id:n,opened_by:e.owner_id,starting_cash:250,status:"OPEN",opened_at:new Date(Date.now()-36e5*3).toISOString()},{error:d}=await c.from("shifts").insert(r);d&&console.warn("Shift insert error:",d),m("تمت إضافة 3 فواتير بيع و 5 منتجات وشفت كاشير بنجاح! 🚀","success"),await re(n),await O()}catch(s){m("تمت محاولة إدخال البيانات: "+s.message,"info"),await re(n)}}}async function qt(n){const e=q.find(t=>t.id===n);if(e){m("جاري استخراج وتجميع نسخة بيانات المتجر الشاملة...","info");try{const[t,s,o,a,i,r]=await Promise.all([c.from("products").select("*").eq("store_id",n).is("deleted_at",null),c.from("store_employees").select("*").eq("store_id",n).is("deleted_at",null),c.from("invoices").select("*, invoice_items(*)").eq("store_id",n).is("deleted_at",null).limit(500),c.from("categories").select("*").eq("store_id",n),c.from("customers").select("*").eq("store_id",n).is("deleted_at",null),c.from("suppliers").select("*").eq("store_id",n).is("deleted_at",null)]),d={store_info:e,exported_at:new Date().toISOString(),categories:a.data||[],products:t.data||[],customers:i.data||[],suppliers:r.data||[],employees:s.data||[],recent_sales_invoices:o.data||[]},l=new Blob([JSON.stringify(d,null,2)],{type:"application/json;charset=utf-8;"}),p=URL.createObjectURL(l),g=document.createElement("a");g.href=p,g.download=`backup_${e.name.replace(/\s+/g,"_")}_${Date.now()}.json`,document.body.appendChild(g),g.click(),document.body.removeChild(g),m("تم تصدير نسخة بيانات المتجر بنجاح ✅","success")}catch(t){m("فشل استخراج البيانات: "+t.message,"danger")}}}async function Cn(n,e){try{const{error:t}=await c.from("stores").update({is_active:e}).eq("id",n);if(t)throw t;m("تم تحديث حالة المحل بنجاح","success"),await J(),await O()}catch(t){m("فشل تحديث حالة المحل: "+t.message,"danger")}}async function Mn(n){var r,d,l;n.preventDefault();const e=document.getElementById("store-name").value.trim(),t=document.getElementById("store-type").value.trim(),s=document.getElementById("store-currency").value,o=((r=document.querySelector('input[name="owner-mode"]:checked'))==null?void 0:r.value)||"existing",a=document.getElementById("btn-save-create-store"),i=a.innerHTML;a.disabled=!0,a.innerHTML='<span class="spinner-border spinner-border-sm me-1"></span> جاري الإنشاء...';try{let p=null;if(o==="existing"){if(p=document.getElementById("store-owner-id").value,!p)throw new Error("يرجى اختيار مالك المحل.")}else{const x=document.getElementById("new-owner-name").value.trim(),v=document.getElementById("new-owner-email").value.trim(),B=document.getElementById("new-owner-phone").value.trim(),T=document.getElementById("new-owner-password").value.trim();if(!x||!v||!T)throw new Error("يرجى ملء جميع حقول المالك الجديد (الاسم، البريد، كلمة المرور).");const{data:M,error:h}=await c.rpc("admin_create_user_and_profile",{p_email:v,p_password:T,p_full_name:x,p_phone:B||null});if(h)throw new Error("فشل إنشاء حساب المالك: "+h.message);p=M}const{data:g,error:_}=await c.from("stores").insert({name:e,business_type:t,currency:s,owner_id:p}).select().single();if(_)throw _;const u=(d=document.getElementById("store-initial-plan"))==null?void 0:d.value;if(u&&(g!=null&&g.id)){const x=parseInt((l=document.getElementById("store-initial-duration"))==null?void 0:l.value)||30,v=new Date;v.setDate(v.getDate()+x);const{error:B}=await c.from("store_subscriptions").insert({store_id:g.id,plan_id:u,status:"active",billing_cycle:x>=365?"yearly":"monthly",starts_at:new Date().toISOString(),expires_at:v.toISOString()});B&&console.warn("Could not assign initial subscription:",B)}m("تم إنشاء المحل بنجاح! 🎉","success");const E=bootstrap.Modal.getInstance(document.getElementById("modal-create-store"));E&&E.hide(),document.getElementById("create-store-form").reset(),document.getElementById("mode-existing").checked=!0,document.getElementById("owner-existing-section").style.display="",document.getElementById("owner-new-section").style.display="none",await J(),await O(),window.loadUsers&&await window.loadUsers()}catch(p){m("فشل إنشاء المحل: "+p.message,"danger")}finally{a.disabled=!1,a.innerHTML=i}}let We=[],Dn={};async function Ht(n){document.getElementById("admin-add-emp-store-id").value=n,document.getElementById("form-admin-add-employee").reset();const e=document.getElementById("admin-add-emp-role"),t=document.getElementById("admin-add-emp-permissions");e.innerHTML='<option value="">جاري تحميل الأدوار...</option>',t.innerHTML='<div class="text-center w-100"><i class="fas fa-spinner fa-spin"></i></div>',new bootstrap.Modal(document.getElementById("modal-admin-add-employee")).show();try{const{data:s,error:o}=await c.from("roles").select("id, name").or(`store_id.eq.${n},store_id.is.null`);if(o)throw o;if(e.innerHTML='<option value="">اختر دوراً</option>'+s.map(a=>`<option value="${a.id}">${f(a.name)}</option>`).join(""),We.length===0){const{data:a,error:i}=await c.from("permissions").select("id, description, module");if(i)throw i;We=a||[]}Dn={},t.innerHTML=We.map(a=>`
      <div class="col-12 col-md-6">
        <div class="form-check">
          <input class="form-check-input admin-perm-checkbox" type="checkbox" value="${a.id}" id="admin_perm_${a.id}">
          <label class="form-check-label" for="admin_perm_${a.id}">
            ${f(a.description)} <small class="text-muted">(${f(a.module)})</small>
          </label>
        </div>
      </div>
    `).join("")}catch(s){console.error("Error opening add employee modal:",s),e.innerHTML='<option value="">فشل التحميل</option>',t.innerHTML=`<div class="text-danger">خطأ: ${s.message}</div>`}}async function kn(n){n.preventDefault();const e=document.getElementById("admin-add-emp-store-id").value,t=document.getElementById("admin-add-emp-name").value.trim(),s=document.getElementById("admin-add-emp-email").value.trim(),o=document.getElementById("admin-add-emp-password").value,a=document.getElementById("admin-add-emp-role").value;if(!e||!t||!s||!o||!a){m("يرجى ملء جميع الحقول المطلوبة","warning");return}const i=[];document.querySelectorAll(".admin-perm-checkbox").forEach(l=>{const p=l.dataset.defaultChecked==="true";l.checked!==p&&i.push({permission_id:l.value,is_granted:l.checked})});const r=document.getElementById("btn-admin-add-emp"),d=r.innerHTML;r.disabled=!0,r.innerHTML='<span class="spinner-border spinner-border-sm me-1"></span> جاري الإنشاء...';try{const{error:l}=await c.rpc("admin_create_store_employee",{p_store_id:e,p_email:s,p_password:o,p_full_name:t,p_role_id:a,p_overrides:i});if(l)throw l;m("تم إضافة الموظف للمتجر بنجاح 🎉","success"),bootstrap.Modal.getInstance(document.getElementById("modal-admin-add-employee")).hide(),await J()}catch(l){let p=l.message;p.includes("email_already_exists")?p="هذا البريد الإلكتروني مسجل مسبقاً.":p.includes("invalid_role")&&(p="الدور المختار غير صالح لهذا المتجر."),m("فشل إضافة الموظف: "+p,"danger")}finally{r.disabled=!1,r.innerHTML=d}}async function Ut(){if(Ee&&confirm("هل أنت متأكد من تسجيل خروج وقطع اتصال جميع الأجهزة المتصلة بحساب هذا المتجر؟"))try{const{error:n}=await c.from("store_active_devices").update({is_active:!1,updated_at:new Date().toISOString()}).eq("store_id",Ee).eq("is_active",!0);if(n)throw n;m("تم تسجيل خروج وقطع اتصال جميع الأجهزة بنجاح 🚪","success"),await re(Ee)}catch(n){m("فشل فصل الأجهزة: "+n.message,"danger")}}async function Ft(n,e){if(confirm("هل أنت متأكد من قطع اتصال هذا الجهاز وتسجيل خروجه فوراً؟"))try{const{error:t}=await c.from("store_active_devices").update({is_active:!1,updated_at:new Date().toISOString()}).eq("id",n);if(t)throw t;m("تم فصل الجهاز بنجاح وإتاحة الخانة للتاجر 📱","success"),await re(e)}catch(t){m("فشل فصل الجهاز: "+t.message,"danger")}}window.disconnectAllStoreDevicesFromDetails=Ut;window.disconnectDeviceFromDetails=Ft;let Q=[];async function Ie(){const n=document.getElementById("users-table-body"),e=document.getElementById("store-owner-id");if(!n)return;const{data:t,error:s}=await c.from("profiles").select("id, full_name, phone, is_system_admin, created_at").order("created_at",{ascending:!1});if(s){n.innerHTML=I(`<tr><td colspan="5" class="text-danger text-center">خطأ: ${s.message}</td></tr>`);return}Q=t||[],e&&(e.innerHTML=I(Q.map(o=>`
      <option value="${o.id}">${f(o.full_name)} (${o.phone||"بدون هاتف"})</option>
    `).join(""))),jt(Q)}function jt(n){const e=document.getElementById("users-table-body"),t=document.getElementById("users-count-badge");if(e){if(t&&(t.textContent=`المستخدمين: ${n.length}`),n.length===0){e.innerHTML=I('<tr><td colspan="5" class="text-muted text-center py-4">لا توجد حسابات تطابق معايير البحث</td></tr>');return}e.innerHTML=I(n.map((s,o)=>`
    <tr>
      <td>${o+1}</td>
      <td><strong>${f(s.full_name)}</strong></td>
      <td>${f(s.phone||"-")}</td>
      <td>
        <span class="badge ${s.is_system_admin?"bg-danger":"bg-secondary"}">
          ${s.is_system_admin?"مدير نظام (System Admin)":"مستخدم عادي"}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline-warning" data-action='toggleAdminStatus' data-args='${f(JSON.stringify([s.id,!s.is_system_admin]))}'>
          <i class="fas fa-shield-alt"></i> ${s.is_system_admin?"إلغاء صفة مدير النظام":"ترقية لمدير نظام"}
        </button>
      </td>
    </tr>
  `).join(""))}}function Rn(){var s,o;const n=(((s=document.getElementById("search-users"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("filter-users-role"))==null?void 0:o.value)||"",t=Q.filter(a=>{const i=!n||a.full_name&&a.full_name.toLowerCase().includes(n)||a.phone&&a.phone.toLowerCase().includes(n);let r=!0;return e==="admin"?r=!!a.is_system_admin:e==="user"&&(r=!a.is_system_admin),i&&r});jt(t)}function An(){if(Q.length===0){m("لا توجد بيانات مستخدمين للتصدير","warning");return}const n=["رقم","الاسم الكامل","الهاتف","نوع الحساب (مدير/عادي)","تاريخ التسجيل"],e=Q.map((t,s)=>[s+1,t.full_name,t.phone||"-",t.is_system_admin?"مدير نظام SuperAdmin":"مستخدم عادي",new Date(t.created_at).toLocaleDateString("ar-EG")]);j("users_list.csv",n,e)}async function Nn(n,e){try{const{error:t}=await c.rpc("admin_set_system_admin_status",{p_target_user_id:n,p_is_system_admin:e});if(t)throw t;m("تم تحديث صلاحية الحساب بنجاح","success"),await Ie()}catch(t){m("فشل تعديل الصلاحية: "+t.message,"danger")}}let he=[];async function le(){const n=document.getElementById("admin-employees-table-body");if(!n)return;const{data:e,error:t}=await c.from("admin_employees").select("*, profiles(full_name, phone)").order("created_at",{ascending:!1});if(t){n.innerHTML=I(`<tr><td colspan="5" class="text-danger text-center">خطأ: ${t.message}</td></tr>`);return}he=e||[],Gt(he)}function Gt(n){const e=document.getElementById("admin-employees-table-body"),t=document.getElementById("admin-employees-count-badge");if(e){if(t&&(t.textContent=`المساعدين: ${n.length}`),n.length===0){e.innerHTML=I('<tr><td colspan="5" class="text-muted text-center py-4">لا يوجد مساعدين مضافين</td></tr>');return}e.innerHTML=I(n.map((s,o)=>{var a;return`
    <tr>
      <td>${o+1}</td>
      <td>
        <strong>${f(((a=s.profiles)==null?void 0:a.full_name)||"غير معروف")}</strong>
      </td>
      <td><span class="badge bg-info text-dark">${s.permissions&&s.permissions.length>0?`${s.permissions.length} صلاحية`:"مساعد"}</span></td>
      <td>
        <span class="badge ${s.is_active?"bg-success":"bg-danger"}">
          ${s.is_active?"نشط":"موقوف"}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline-primary ms-1" data-action='prepareEditAdminEmployee' data-args='${f(JSON.stringify([s.id]))}'>
          <i class="fas fa-edit"></i> تعديل
        </button>
        <button class="btn btn-sm btn-outline-${s.is_active?"danger":"success"}" data-action='toggleAdminEmployeeStatus' data-args='${f(JSON.stringify([s.id,!s.is_active]))}'>
          <i class="fas fa-${s.is_active?"ban":"check"}"></i> ${s.is_active?"إيقاف":"تفعيل"}
        </button>
      </td>
    </tr>
  `}).join(""))}}function On(){var t;const n=(((t=document.getElementById("search-admin-employees"))==null?void 0:t.value)||"").trim().toLowerCase(),e=he.filter(s=>{var o,a,i;return!n||((o=s.profiles)==null?void 0:o.full_name)&&s.profiles.full_name.toLowerCase().includes(n)||((a=s.profiles)==null?void 0:a.email)&&s.profiles.email.toLowerCase().includes(n)||((i=s.profiles)==null?void 0:i.phone)&&s.profiles.phone.toLowerCase().includes(n)});Gt(e)}async function Pn(){document.getElementById("admin-employee-form").reset();const n=document.getElementById("admin-emp-permissions");n.innerHTML='<div class="text-center text-muted">جاري تحميل الصلاحيات...</div>';const{data:e,error:t}=await c.from("permissions").select("*").order("module");t||!e||e.length===0?n.innerHTML='<div class="text-danger">لا يوجد صلاحيات متاحة حالياً.</div>':n.innerHTML=Vt(e)}function Vt(n,e=[]){const t={};return n.forEach(s=>{t[s.module]||(t[s.module]=[]),t[s.module].push(s)}),Object.entries(t).map(([s,o])=>`
    <div class="mb-3">
      <h6 class="fw-bold border-bottom pb-1 text-primary">${s}</h6>
      <div class="row">
        ${o.map(a=>{const i=e.includes(a.code)?"checked":"";return`
            <div class="col-md-6">
              <div class="form-check">
                <input class="form-check-input perm-cb" type="checkbox" value="${a.code}" id="perm_${a.code}" ${i}>
                <label class="form-check-label" for="perm_${a.code}">
                  ${a.description}
                </label>
              </div>
            </div>
          `}).join("")}
      </div>
    </div>
  `).join("")}async function qn(){const n=document.getElementById("admin-emp-name").value.trim(),e=document.getElementById("admin-emp-email").value.trim(),t=document.getElementById("admin-emp-phone").value.trim(),s=document.getElementById("admin-emp-password").value,o=document.querySelectorAll("#admin-emp-permissions .perm-cb:checked"),a=Array.from(o).map(d=>d.value);if(!n||!e||!s||a.length===0){m("يرجى تعبئة جميع الحقول المطلوبة وتحديد صلاحية واحدة على الأقل","warning");return}const i=document.getElementById("admin-emp-save-btn"),r=i.innerHTML;i.innerHTML='<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...',i.disabled=!0;try{const{error:d}=await c.rpc("admin_create_system_employee",{p_email:e,p_password:s,p_full_name:n,p_phone:t||null,p_permissions:a,p_admin_id:(await c.auth.getUser()).data.user.id});if(d)throw d;m("تمت إضافة المساعد بنجاح!","success"),bootstrap.Modal.getInstance(document.getElementById("modal-admin-employee")).hide(),le()}catch(d){m("خطأ أثناء إضافة المساعد: "+d.message,"danger")}finally{i.innerHTML=r,i.disabled=!1}}async function Hn(n){var a,i;const e=he.find(r=>r.id===n);if(!e)return;document.getElementById("edit-admin-emp-id").value=e.id,document.getElementById("edit-admin-emp-user-id").value=e.user_id,document.getElementById("edit-admin-emp-name").value=((a=e.profiles)==null?void 0:a.full_name)||"",document.getElementById("edit-admin-emp-phone").value=((i=e.profiles)==null?void 0:i.phone)||"";const t=document.getElementById("edit-admin-emp-email");t.value="جاري التحميل...",c.rpc("admin_get_employee_email",{p_user_id:e.user_id}).then(({data:r,error:d})=>{d?t.value="غير متاح":t.value=r||"غير معروف"});const s=document.getElementById("edit-admin-emp-permissions");s.innerHTML='<div class="text-center text-muted">جاري تحميل الصلاحيات...</div>';try{const{data:r,error:d}=await c.from("permissions").select("*").order("module");if(d)throw d;const l=e.permissions||[];s.innerHTML=Vt(r,l)}catch(r){console.error("Error loading permissions:",r),s.innerHTML='<div class="text-danger">خطأ في تحميل الصلاحيات</div>'}new bootstrap.Modal(document.getElementById("modal-edit-admin-employee")).show()}async function Un(n,e){if(confirm(`هل أنت متأكد من رغبتك في ${e?"تفعيل":"إيقاف"} هذا المساعد؟`))try{const{error:t}=await c.from("admin_employees").update({is_active:e}).eq("id",n);if(t)throw t;m(`تم ${e?"تفعيل":"إيقاف"} المساعد بنجاح!`,"success"),le()}catch(t){m("خطأ أثناء تحديث حالة المساعد: "+t.message,"danger")}}async function Fn(){const n=document.getElementById("edit-admin-emp-id").value,e=document.getElementById("edit-admin-emp-user-id").value,t=document.querySelectorAll("#edit-admin-emp-permissions .perm-cb:checked"),s=Array.from(t).map(d=>d.value),o=document.getElementById("edit-admin-emp-name").value,a=document.getElementById("edit-admin-emp-phone").value;if(!n||!o||s.length===0){m("يرجى تعبئة الحقول المطلوبة وتحديد صلاحية واحدة على الأقل","warning");return}const i=document.getElementById("edit-admin-save-btn"),r=i.innerHTML;i.innerHTML='<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...',i.disabled=!0;try{const{error:d}=await c.from("profiles").update({full_name:o,phone:a||null}).eq("id",e);if(d)throw d;const{error:l}=await c.from("admin_employees").update({permissions:s}).eq("id",n);if(l)throw l;m("تم تحديث بيانات المساعد بنجاح!","success"),bootstrap.Modal.getInstance(document.getElementById("modal-edit-admin-employee")).hide(),le()}catch(d){m("خطأ أثناء التحديث: "+d.message,"danger")}finally{i.innerHTML=r,i.disabled=!1}}let U=[];async function z(){await Promise.all([Wt(),me()])}async function Wt(){const n=document.getElementById("plans-cards-container"),e=document.getElementById("sub-modal-plan-id");if(n)try{const{data:t,error:s}=await c.from("subscription_plans").select("*").is("deleted_at",null).order("sort_order",{ascending:!0});if(s){console.warn("Subscription plans table not ready yet:",s),n.innerHTML=I(`
        <div class="col-12">
          <div class="alert alert-warning d-flex align-items-center justify-content-between">
            <div>
              <i class="fas fa-exclamation-triangle me-2"></i>
              <strong>تنبيه:</strong> لم يتم تشغيل سكريبت الـ SQL الخاص بجدول الباقات والاشتراكات في Supabase بعد.
            </div>
            <a href="https://supabase.com/dashboard/project/uponioriqhyvhbgvhnyk/sql" target="_blank" class="btn btn-sm btn-dark">
              فتح SQL Editor
            </a>
          </div>
        </div>
      `);return}U=t||[],document.getElementById("sub-kpi-plans").textContent=U.length,e&&(e.innerHTML=I(U.map(a=>`
        <option value="${a.id}">${f(a.name)} - (₪${a.price}/${a.duration_days} يوم)</option>
      `).join("")));const o=document.getElementById("store-initial-plan");if(o&&(o.innerHTML=I('<option value="">بدون اشتراك حالياً (يدوي لاحقاً)</option>'+U.map(a=>`
          <option value="${a.id}">${f(a.name)} - (₪${a.price}/${a.duration_days} يوم)</option>
        `).join(""))),U.length===0){n.innerHTML=`
        <div class="col-12 text-center py-5 text-secondary">
          <i class="fas fa-layer-group fs-1 mb-3"></i>
          <p>لا توجد باقات مدخلة حالياً. اضغط على "إضافة باقة جديدة" للبدء.</p>
        </div>
      `;return}n.innerHTML=U.map(a=>{const i=Array.isArray(a.features)?a.features:[];return`
        <div class="col-md-6 col-lg-3">
          <div class="card h-100 shadow-sm border-0 position-relative ${a.is_popular?"border-top border-warning border-4 shadow":""}">
            ${a.is_popular?'<span class="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle px-3 py-1 fw-bold shadow-sm"><i class="fas fa-crown me-1"></i>الأكثر طلباً</span>':""}
            <div class="card-body d-flex flex-column p-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h5 class="fw-bold mb-0 text-primary">${f(a.name)}</h5>
                <span class="badge ${a.is_active?"bg-success":"bg-secondary"}">
                  ${a.is_active?"نشطة":"معطلة"}
                </span>
              </div>
              <div class="d-flex align-items-center gap-2 mb-2">
                <span class="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-2 py-1">
                  <i class="fas fa-bolt me-1"></i> ${(a.feature_codes||[]).length} ميزة تشغيلية
                </span>
              </div>
              <p class="text-secondary small mb-3">${f(a.description||"")}</p>

              <div class="my-3 py-2 border-top border-bottom">
                <div class="d-flex align-items-baseline gap-1">
                  <h2 class="fw-bold mb-0 text-dark">₪${Number(a.price).toFixed(0)}</h2>
                  <small class="text-secondary">كل ${a.duration_days} يوم</small>
                </div>
              </div>

              <div class="small mb-4 flex-grow-1">
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-store me-1 text-primary"></i> عدد الفروع:</span>
                  <span class="fw-bold">${a.max_stores>=99?"غير محدود":a.max_stores}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-users me-1 text-primary"></i> موظفين / محل:</span>
                  <span class="fw-bold">${a.max_employees_per_store>=999?"غير محدود":a.max_employees_per_store}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-mobile-alt me-1 text-primary"></i> أجهزة الجوال:</span>
                  <span class="fw-bold text-success">${(a.max_devices||1)>=99?"غير محدود":a.max_devices||1}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-boxes me-1 text-success"></i> حد المنتجات:</span>
                  <span class="fw-bold">${a.max_products>=1e5?"غير محدود":Number(a.max_products||500).toLocaleString()}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-user-friends me-1 text-info"></i> حد العملاء:</span>
                  <span class="fw-bold">${(a.max_customers||500)>=1e5?"غير محدود":Number(a.max_customers||500).toLocaleString()}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-truck me-1 text-warning"></i> حد الموردين:</span>
                  <span class="fw-bold">${(a.max_suppliers||100)>=1e4?"غير محدود":Number(a.max_suppliers||100).toLocaleString()}</span>
                </div>
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-secondary"><i class="fas fa-file-invoice me-1 text-danger"></i> حد الفواتير:</span>
                  <span class="fw-bold">${(a.max_invoices||1e3)>=1e5?"غير محدود":Number(a.max_invoices||1e3).toLocaleString()}</span>
                </div>

                <div class="mt-3">
                  <span class="fw-bold text-dark d-block mb-1">الميزات المشمولة:</span>
                  <ul class="list-unstyled mb-0">
                    ${i.map(r=>`
                      <li class="d-flex align-items-center gap-2 mb-1 text-secondary">
                        <i class="fas fa-check-circle text-success fs-6"></i>
                        <span>${f(r)}</span>
                      </li>
                    `).join("")}
                  </ul>
                </div>
              </div>

              <div class="d-flex gap-2 pt-2 border-top">
                <button class="btn btn-sm btn-outline-primary flex-grow-1" data-action='editPlan' data-args='${f(JSON.stringify([a.id]))}'>
                  <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="btn btn-sm ${a.is_active?"btn-outline-warning":"btn-outline-success"}" data-action='togglePlanStatus' data-args='${f(JSON.stringify([a.id,!a.is_active]))}'>
                  <i class="fas ${a.is_active?"fa-pause":"fa-play"}"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" data-action='deletePlan' data-args='${f(JSON.stringify([a.id]))}'>
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `}).join("")}catch(t){console.error("Error loading plans:",t),n.innerHTML=`<div class="col-12 alert alert-danger">حدث خطأ: ${t.message}</div>`}}async function me(){const n=document.getElementById("store-subscriptions-table-body");if(n)try{const[e,t,s]=await Promise.all([c.from("stores").select("id, name, owner_id, is_active, created_at, profiles(full_name, phone)").is("deleted_at",null),c.from("store_subscriptions").select("*, subscription_plans(id, name, code, price, duration_days, max_devices)"),c.from("store_active_devices").select("store_id").eq("is_active",!0)]),o=e.data||[],a=t.data||[],i=s.data||[],r={};i.forEach(_=>{r[_.store_id]=(r[_.store_id]||0)+1});const d={};a.forEach(_=>{d[_.store_id]=_});let l=0,p=0,g=0;if(o.length===0){n.innerHTML='<tr><td colspan="8" class="text-center py-4 text-secondary">لا توجد محلات مسجلة</td></tr>';return}n.innerHTML=o.map(_=>{var A,P,ge,H;const u=d[_.id],E=((A=u==null?void 0:u.subscription_plans)==null?void 0:A.name)||"بدون باقة نشطة",x=(u==null?void 0:u.status)||"expired",v=(u==null?void 0:u.billing_cycle)==="yearly"?"سنوي":(u==null?void 0:u.billing_cycle)==="lifetime"?"مدى الحياة":"شهري",B=u!=null&&u.starts_at?new Date(u.starts_at).toLocaleDateString("ar-EG"):new Date(_.created_at).toLocaleDateString("ar-EG"),T=u!=null&&u.expires_at?new Date(u.expires_at).toLocaleDateString("ar-EG"):"غير محدد",M=u!=null&&u.expires_at?u.expires_at.split("T")[0]:"",h=((P=_.profiles)==null?void 0:P.full_name)||"غير معروف";if(x==="active"){l++;const ye=((ge=u==null?void 0:u.subscription_plans)==null?void 0:ge.price)||0;g+=Number(ye)}else p++;let S,w;switch(x){case"active":S="bg-success",w="نشط (Active)";break;case"past_due":S="bg-danger",w="متأخر (Past Due)";break;case"expired":S="bg-danger",w="منتهي / معلق (Expired)";break;case"canceled":S="bg-dark",w="ملغي (Canceled)";break;default:S="bg-secondary",w="غير مشترك";break}const C=(u==null?void 0:u.custom_max_devices)||((H=u==null?void 0:u.subscription_plans)==null?void 0:H.max_devices)||1,$=r[_.id]||0,D=$>=C&&C<99?"bg-danger text-white":$>0?"bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25":"bg-light text-muted border";return`
        <tr>
          <td class="fw-bold"><i class="fas fa-store text-primary me-2"></i>${f(_.name)}</td>
          <td>${f(h)}</td>
          <td><span class="badge bg-primary fs-7">${f(E)}</span></td>
          <td>
            <span class="badge ${D} px-2 py-1">
              <i class="fas fa-mobile-alt me-1"></i>${$} / ${C>=99?"غير محدود":C}
            </span>
          </td>
          <td>${v}</td>
          <td><small>${B}</small></td>
          <td><small class="fw-bold">${T}</small></td>
          <td><span class="badge ${S}">${w}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" data-action='openManageSubscription' data-args='${f(JSON.stringify([_.id,_.name,h,(u==null?void 0:u.plan_id)||"",x,(u==null?void 0:u.billing_cycle)||"monthly",M,(u==null?void 0:u.notes)||"",(u==null?void 0:u.custom_max_devices)||"",(u==null?void 0:u.custom_max_products)||"",(u==null?void 0:u.custom_max_customers)||"",(u==null?void 0:u.custom_max_suppliers)||"",(u==null?void 0:u.custom_max_invoices)||""]))}'>
              <i class="fas fa-cog"></i> إدارة الاشتراك
            </button>
          </td>
        </tr>
      `}).join(""),document.getElementById("sub-kpi-active").textContent=l,document.getElementById("sub-kpi-trials").textContent=p,document.getElementById("sub-kpi-mrr").textContent=`₪${g.toFixed(0)}`}catch(e){console.error("Error loading store subscriptions:",e),n.innerHTML=`<tr><td colspan="8" class="text-center text-danger py-4">فشل تحميل اشتراكات المتاجر: ${e.message}</td></tr>`}}const Jt={basic:["pos_core","pos_discounts","pos_returns","pos_hold_receipts","inventory_basic","inventory_variants","inventory_low_stock_alerts","customers_basic","customers_credit_debts","suppliers_purchases","suppliers_credit_debts","expenses_tracking","cash_shifts_management","reports_daily_sales","reports_vat_tax","zatca_e_invoicing"],pro:["pos_core","pos_discounts","pos_returns","pos_hold_receipts","pos_offline_mode","inventory_basic","inventory_variants","inventory_multi_units","inventory_batch_expiry","inventory_low_stock_alerts","inventory_transfers","inventory_stocktaking","customers_basic","customers_credit_debts","customers_loyalty_points","suppliers_purchases","suppliers_mwa_cost","suppliers_credit_debts","expenses_tracking","cash_shifts_management","reports_daily_sales","reports_cogs_profit","reports_vat_tax","reports_export","multi_branches","staff_custom_roles","audit_trail_logs","zatca_e_invoicing","whatsapp_receipts"],enterprise:["pos_core","pos_discounts","pos_returns","pos_hold_receipts","pos_offline_mode","inventory_basic","inventory_variants","inventory_multi_units","inventory_batch_expiry","inventory_low_stock_alerts","inventory_transfers","inventory_stocktaking","customers_basic","customers_credit_debts","customers_loyalty_points","suppliers_purchases","suppliers_mwa_cost","suppliers_credit_debts","expenses_tracking","cash_shifts_management","reports_daily_sales","reports_cogs_profit","reports_vat_tax","reports_export","multi_branches","staff_custom_roles","audit_trail_logs","zatca_e_invoicing","whatsapp_receipts"]};function K(){const n=document.getElementById("selected-features-count");if(!n)return;const e=document.querySelectorAll(".feature-cb:checked").length;n.textContent=e}window.onMultiBranchToggle=function(n){var i;const e=n?n.checked:(i=document.getElementById("feat_multi_branches"))==null?void 0:i.checked,t=document.getElementById("branches-limit-box"),s=document.getElementById("plan-max-stores"),o=document.getElementById("feat-branches-limit-input"),a=document.getElementById("branches-limit-badge");if(t&&(t.style.display=e?"block":"none"),e){let r=parseInt(s==null?void 0:s.value)||1;r<=1&&(r=3),s&&(s.value=r),o&&(o.value=r),a&&(a.textContent=r>=99?"غير محدود":`${r} فروع`)}else s&&(s.value=1),o&&(o.value=1),a&&(a.textContent="1 فرع")};window.applyPlanPreset=function(n){const e=Jt[n]||[];document.querySelectorAll(".feature-cb").forEach(g=>{g.checked=e.includes(g.value)});const t=document.getElementById("plan-max-stores"),s=document.getElementById("feat-branches-limit-input"),o=document.getElementById("plan-max-employees"),a=document.getElementById("plan-max-devices"),i=document.getElementById("plan-max-products"),r=document.getElementById("plan-max-customers"),d=document.getElementById("plan-max-suppliers"),l=document.getElementById("plan-max-invoices");n==="enterprise"?(t&&(t.value=99),s&&(s.value=99),o&&(o.value=999),a&&(a.value=99),i&&(i.value=999999),r&&(r.value=999999),d&&(d.value=999999),l&&(l.value=999999)):n==="pro"?(t&&(t.value=3),s&&(s.value=3),o&&(o.value=10),a&&(a.value=3),i&&(i.value=5e3),r&&(r.value=2500),d&&(d.value=250),l&&(l.value=5e3)):(t&&(t.value=1),s&&(s.value=1),o&&(o.value=5),a&&(a.value=1),i&&(i.value=1e3),r&&(r.value=500),d&&(d.value=100),l&&(l.value=1e3));const p=document.getElementById("feat_multi_branches");p&&window.onMultiBranchToggle(p),K(),m(`تم تطبيق قالب (${n.toUpperCase()}) بنجاح (${e.length} ميزة)`,"info")};window.toggleAllFeatures=function(n){document.querySelectorAll(".feature-cb").forEach(t=>{t.checked=!!n});const e=document.getElementById("feat_multi_branches");e&&window.onMultiBranchToggle(e),K()};window.toggleGroupFeatures=function(n){const e=document.querySelector(`.${n}`);if(!e)return;const t=e.querySelectorAll(".feature-cb"),s=Array.from(t).every(a=>a.checked);t.forEach(a=>{a.checked=!s});const o=document.getElementById("feat_multi_branches");o&&window.onMultiBranchToggle(o),K()};window.prepareNewPlanModal=function(){document.getElementById("create-plan-form").reset(),document.getElementById("plan-id").value="",document.getElementById("modal-plan-title").innerHTML='<i class="fas fa-layer-group text-primary me-2"></i>إضافة باقة جديدة',document.getElementById("plan-is-active").checked=!0,document.getElementById("plan-is-popular").checked=!1;const n=document.getElementById("branches-limit-box");n&&(n.style.display="none");const e=document.getElementById("feat-branches-limit-input");e&&(e.value=3);const t=document.getElementById("plan-max-devices");t&&(t.value=1);const s=document.getElementById("plan-max-products");s&&(s.value=1e3);const o=document.getElementById("plan-max-customers");o&&(o.value=500);const a=document.getElementById("plan-max-suppliers");a&&(a.value=100);const i=document.getElementById("plan-max-invoices");i&&(i.value=1e3),window.applyPlanPreset("basic");const r=document.querySelector("#modal-create-plan .nav-link");r&&new bootstrap.Tab(r).show()};window.editPlan=function(n){const e=U.find(u=>u.id===n);if(!e)return;document.getElementById("plan-id").value=e.id,document.getElementById("plan-name").value=e.name,document.getElementById("plan-code").value=e.code,document.getElementById("plan-description").value=e.description||"",document.getElementById("plan-price").value=e.price,document.getElementById("plan-duration-days").value=e.duration_days,document.getElementById("plan-max-stores").value=e.max_stores,document.getElementById("plan-max-employees").value=e.max_employees_per_store,document.getElementById("plan-max-products").value=e.max_products||1e3;const t=document.getElementById("plan-max-devices");t&&(t.value=e.max_devices||1);const s=document.getElementById("plan-max-customers");s&&(s.value=e.max_customers||500);const o=document.getElementById("plan-max-suppliers");o&&(o.value=e.max_suppliers||100);const a=document.getElementById("plan-max-invoices");a&&(a.value=e.max_invoices||1e3),document.getElementById("plan-features-highlights").value=Array.isArray(e.features)?e.features.join(`
`):"",document.getElementById("plan-is-popular").checked=!!e.is_popular,document.getElementById("plan-is-active").checked=!!e.is_active;const i=Array.isArray(e.feature_codes)?e.feature_codes:Jt[e.code]||[];document.querySelectorAll(".feature-cb").forEach(u=>{u.checked=i.includes(u.value)});const r=i.includes("multi_branches")||e.max_stores>1,d=document.getElementById("feat_multi_branches");d&&(d.checked=r);const l=document.getElementById("branches-limit-box");l&&(l.style.display=r?"block":"none");const p=document.getElementById("feat-branches-limit-input");p&&(p.value=e.max_stores||1);const g=document.getElementById("branches-limit-badge");g&&(g.textContent=e.max_stores>=99?"غير محدود":`${e.max_stores} فروع`),K(),document.getElementById("modal-plan-title").innerHTML='<i class="fas fa-edit text-warning me-2"></i>تعديل الباقة: '+f(e.name);const _=document.querySelector("#modal-create-plan .nav-link");_&&new bootstrap.Tab(_).show(),new bootstrap.Modal(document.getElementById("modal-create-plan")).show()};async function zt(n){var h,S,w,C;n.preventDefault();const e=document.getElementById("plan-id").value,t=document.getElementById("plan-name").value.trim(),s=document.getElementById("plan-code").value.trim().toLowerCase(),o=document.getElementById("plan-description").value.trim(),a=parseFloat(document.getElementById("plan-price").value)||0,i=parseInt(document.getElementById("plan-duration-days").value)||30,r=parseInt(document.getElementById("plan-max-stores").value)||1,d=parseInt(document.getElementById("plan-max-employees").value)||5,l=parseInt(document.getElementById("plan-max-products").value)||1e3,p=Math.max(1,parseInt((h=document.getElementById("plan-max-devices"))==null?void 0:h.value,10)||1),g=parseInt((S=document.getElementById("plan-max-customers"))==null?void 0:S.value,10)||500,_=parseInt((w=document.getElementById("plan-max-suppliers"))==null?void 0:w.value,10)||100,u=parseInt((C=document.getElementById("plan-max-invoices"))==null?void 0:C.value,10)||1e3,E=document.getElementById("plan-features-highlights").value.trim(),x=document.getElementById("plan-is-popular").checked,v=document.getElementById("plan-is-active").checked,B=Array.from(document.querySelectorAll(".feature-cb:checked")).map($=>$.value);let T=E.split(`
`).map($=>$.trim()).filter(Boolean);T.length===0&&(T=[`تتضمن ${B.length} ميزة تشغيلية مفعّلة`]);const M={name:t,code:s,description:o,price:a,duration_days:i,max_stores:r,max_employees_per_store:d,max_products:l,max_devices:p,max_customers:g,max_suppliers:_,max_invoices:u,feature_codes:B,features:T,is_popular:x,is_active:v,updated_at:new Date().toISOString()};try{let $;if(e?$=await c.from("subscription_plans").update(M).eq("id",e):$=await c.from("subscription_plans").insert(M),$.error)throw $.error;m(e?"تم حفظ وتحديث الباقة بنجاح":"تم إنشاء الباقة بنجاح","success"),bootstrap.Modal.getInstance(document.getElementById("modal-create-plan")).hide(),await z()}catch($){m("فشل حفظ الباقة: "+$.message,"danger")}}window.togglePlanStatus=async function(n,e){try{const{error:t}=await c.from("subscription_plans").update({is_active:e}).eq("id",n);if(t)throw t;m("تم تحديث حالة الباقة بنجاح","success"),await z()}catch(t){m("فشل تعديل حالة الباقة: "+t.message,"danger")}};window.deletePlan=async function(n){const e=U.find(s=>s.id===n),t=e?e.name:"الباقة";if(confirm(`هل أنت متأكد من حذف ${t}؟
(سيتم إيقافها وإزالتها من كتالوج الباقات المتاحة، مع الحفاظ على صلاحيات المشتركين الحاليين حتى انتهاء اشتراكاتهم دون إمكانية التجديد عليها)`))try{const{data:s,error:o}=await c.rpc("admin_delete_subscription_plan",{p_plan_id:n});if(!o&&s)m(s.message||"تم حذف وأرشفة الباقة بنجاح","success");else{const{error:a}=await c.from("subscription_plans").update({deleted_at:new Date().toISOString(),is_active:!1,updated_at:new Date().toISOString()}).eq("id",n);if(a)throw a;m("تم حذف وأرشفة الباقة بنجاح مع الاحتفاظ باشتراكات المشتركين الحاليين.","success")}await z(),await O()}catch(s){m("فشل حذف الباقة: "+s.message,"danger")}};window.openManageSubscription=async function(n,e,t,s,o,a,i,r,d,l,p,g,_){document.getElementById("sub-store-id").value=n,document.getElementById("sub-modal-store-name").textContent=e,document.getElementById("sub-modal-store-owner").textContent="المالك: "+t,s&&(document.getElementById("sub-modal-plan-id").value=s),document.getElementById("sub-modal-status").value=o||"active",document.getElementById("sub-modal-cycle").value=a||"monthly",document.getElementById("sub-modal-expires-at").value=i||new Date(Date.now()+30*864e5).toISOString().split("T")[0],document.getElementById("sub-modal-notes").value=r||"";const u=document.getElementById("sub-modal-custom-devices");u&&(u.value=d?String(d):"");const E=document.getElementById("sub-modal-custom-products");E&&(E.value=l?String(l):"");const x=document.getElementById("sub-modal-custom-customers");x&&(x.value=p?String(p):"");const v=document.getElementById("sub-modal-custom-suppliers");v&&(v.value=g?String(g):"");const B=document.getElementById("sub-modal-custom-invoices");B&&(B.value=_?String(_):""),new bootstrap.Modal(document.getElementById("modal-manage-subscription")).show(),await xe(n)};async function Yt(n){var B,T,M,h,S;n.preventDefault();const e=document.getElementById("sub-store-id").value,t=document.getElementById("sub-modal-plan-id").value,s=document.getElementById("sub-modal-status").value,o=document.getElementById("sub-modal-cycle").value,a=document.getElementById("sub-modal-expires-at").value,i=document.getElementById("sub-modal-notes").value.trim(),r=(B=document.getElementById("sub-modal-custom-devices"))==null?void 0:B.value.trim(),d=r?parseInt(r,10):null,l=(T=document.getElementById("sub-modal-custom-products"))==null?void 0:T.value.trim(),p=l?parseInt(l,10):null,g=(M=document.getElementById("sub-modal-custom-customers"))==null?void 0:M.value.trim(),_=g?parseInt(g,10):null,u=(h=document.getElementById("sub-modal-custom-suppliers"))==null?void 0:h.value.trim(),E=u?parseInt(u,10):null,x=(S=document.getElementById("sub-modal-custom-invoices"))==null?void 0:S.value.trim(),v=x?parseInt(x,10):null;try{const{error:w}=await c.from("store_subscriptions").upsert({store_id:e,plan_id:t,status:s,billing_cycle:o,expires_at:new Date(a).toISOString(),custom_max_devices:d,custom_max_products:p,custom_max_customers:_,custom_max_suppliers:E,custom_max_invoices:v,notes:i,updated_at:new Date().toISOString()},{onConflict:"store_id"});if(w)throw w;await c.from("audit_logs").insert({store_id:e,action:"UPDATE_SUBSCRIPTION",entity_type:"subscription",entity_id:e,new_values:{plan_id:t,status:s,billing_cycle:o,expires_at:a,custom_max_devices:d,custom_max_products:p,custom_max_customers:_,custom_max_suppliers:E,custom_max_invoices:v}}),m("تم تحديث اشتراك المحل بنجاح","success"),bootstrap.Modal.getInstance(document.getElementById("modal-manage-subscription")).hide(),await me(),await O()}catch(w){m("فشل تحديث الاشتراك: "+w.message,"danger")}}async function xe(n){const e=document.getElementById("sub-modal-devices-list"),t=document.getElementById("sub-modal-devices-badge");if(e){e.innerHTML='<div class="text-center py-2 text-muted"><span class="spinner-border spinner-border-sm me-1"></span> جاري جلب الأجهزة...</div>';try{const{data:s,error:o}=await c.from("store_active_devices").select("*").eq("store_id",n).eq("is_active",!0).order("last_active_at",{ascending:!1});if(o){e.innerHTML='<div class="text-muted text-center py-2">لا توجد سجلات أجهزة متاحة</div>',t&&(t.textContent="0 جهاز");return}const a=s||[];if(t&&(t.textContent=`${a.length} جهاز نشط`),a.length===0){e.innerHTML='<div class="text-muted text-center py-2">لا توجد أجهزة متصلة حالياً بهذا الحساب</div>';return}e.innerHTML=`
      <div class="list-group list-group-flush border rounded bg-white">
        ${a.map(i=>{const r=i.last_active_at?new Date(i.last_active_at).toLocaleString("ar-EG",{dateStyle:"short",timeStyle:"short"}):"غير محدد",d=f(i.device_name||i.device_model||"جوال متصل"),l=f(i.device_id||""),p=f([i.os_version,i.app_version?`v${i.app_version}`:""].filter(Boolean).join(" - ")||"تطبيق الجوال");return`
            <div class="list-group-item d-flex justify-content-between align-items-center p-2">
              <div class="d-flex align-items-center gap-2">
                <i class="fas fa-mobile-alt text-primary fs-5"></i>
                <div>
                  <div class="fw-bold text-dark">${d} <span class="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25" style="font-size: 0.68rem;">متصل</span></div>
                  <div class="text-muted" style="font-size: 0.75rem;">
                    <code>${l}</code> | ${p} | آخر ظهور: ${r}
                  </div>
                </div>
              </div>
              <button type="button" class="btn btn-xs btn-outline-danger" title="قطع الاتصال وتسجيل الخروج" data-action="disconnectStoreDevice" data-args='${f(JSON.stringify([i.id,n]))}'>
                <i class="fas fa-times me-1"></i> طرد
              </button>
            </div>
          `}).join("")}
      </div>
    `}catch(s){console.error("Error in loadStoreDevicesInModal:",s),e.innerHTML='<div class="text-danger text-center py-2">فشل تحميل الأجهزة: '+f(s.message)+"</div>"}}}async function jn(n,e){if(confirm("هل أنت متأكد من قطع اتصال هذا الجهاز وتسجيل خروجه فوراً؟"))try{const{error:t}=await c.from("store_active_devices").update({is_active:!1,updated_at:new Date().toISOString()}).eq("id",n);if(t)throw t;m("تم فصل الجهاز بنجاح وإتاحة الخانة للتاجر 📱","success"),await xe(e),await me()}catch(t){m("فشل فصل الجهاز: "+t.message,"danger")}}async function Gn(n){var t;const e=n||((t=document.getElementById("sub-store-id"))==null?void 0:t.value);if(e&&confirm("هل أنت متأكد من تسجيل خروج وقطع اتصال جميع الأجهزة المتصلة بحساب هذا المتجر؟"))try{const{error:s}=await c.from("store_active_devices").update({is_active:!1,updated_at:new Date().toISOString()}).eq("store_id",e).eq("is_active",!0);if(s)throw s;m("تم تسجيل خروج وقطع اتصال جميع الأجهزة بنجاح 🚪","success"),await xe(e),await me()}catch(s){m("فشل فصل الأجهزة: "+s.message,"danger")}}let N=[],X=null;async function te(){const n=document.getElementById("sub-requests-table-body");if(n)try{const{data:e,error:t}=await c.from("subscription_requests").select("*, stores(id, name), user_profile:profiles!subscription_requests_user_id_fkey(id, full_name, phone), subscription_plans(id, name, code, price, duration_days)").order("created_at",{ascending:!1});if(t){console.warn("Subscription requests table not ready:",t),n.innerHTML=`<tr><td colspan="10" class="text-center text-danger py-3">خطأ في جلب البيانات: ${t.message} (يرجى التأكد من تشغيل سكريبت الـ SQL)</td></tr>`;return}N=e||[];const s=N.filter(p=>p.status==="pending").length,o=N.filter(p=>p.status==="approved").length;let a=0;N.forEach(p=>{(p.status==="pending"||p.status==="approved")&&(a+=Number(p.amount||0))});const i=document.getElementById("req-kpi-pending"),r=document.getElementById("req-kpi-approved"),d=document.getElementById("req-kpi-total-amount");i&&(i.textContent=s),r&&(r.textContent=o),d&&(d.textContent=`₪${a.toFixed(2)}`);const l=document.getElementById("badge-pending-requests");l&&(l.textContent=s,l.style.display=s>0?"inline-block":"none"),Qt(N)}catch(e){console.error("Error loading subscription requests:",e),n.innerHTML=`<tr><td colspan="10" class="text-center text-danger py-3">${e.message}</td></tr>`}}function Qt(n){const e=document.getElementById("sub-requests-table-body");if(e){if(n.length===0){e.innerHTML='<tr><td colspan="10" class="text-center py-4 text-secondary">لا توجد طلبات اشتراكات واردة حالياً</td></tr>';return}e.innerHTML=n.map(t=>{var l,p,g;let s="bg-warning text-dark",o="قيد المراجعة";t.status==="approved"?(s="bg-success",o="معتمد ومفعل"):t.status==="rejected"&&(s="bg-danger",o="مرفوض");const a=t.billing_cycle==="yearly"?"سنوي":t.billing_cycle==="lifetime"?"مدى الحياة":"شهري",i=((l=t.stores)==null?void 0:l.name)||"محل",r=((p=t.user_profile)==null?void 0:p.full_name)||"",d=((g=t.subscription_plans)==null?void 0:g.name)||"باقة";return`
      <tr>
        <td class="fw-bold text-primary"><code>${f(t.request_number||t.id.slice(0,8))}</code></td>
        <td class="fw-bold">${f(i)}</td>
        <td><small class="text-secondary">${f(r)}</small></td>
        <td><span class="badge bg-primary-subtle text-primary fw-bold">${f(d)}</span></td>
        <td>${a}</td>
        <td class="fw-bold text-success">₪${Number(t.amount).toFixed(2)}</td>
        <td>
          <div class="small"><strong>مرجع:</strong> <code>${f(t.transfer_reference||"-")}</code></div>
          <small class="text-muted">${f(t.sender_bank||"")} (${f(t.sender_name||"")})</small>
        </td>
        <td><small>${new Date(t.created_at).toLocaleDateString("ar-EG")}</small></td>
        <td><span class="badge ${s}">${o}</span></td>
        <td>
          <button class="btn btn-sm ${t.status==="pending"?"btn-primary":"btn-outline-secondary"}" data-action='openReviewSubRequestModal' data-args='${f(JSON.stringify([t.id]))}'>
            <i class="fas ${t.status==="pending"?"fa-check-circle":"fa-eye"}"></i> ${t.status==="pending"?"مراجعة واعتماد":"تفاصيل"}
          </button>
        </td>
      </tr>
    `}).join("")}}window.filterSubscriptionRequests=function(){var s,o;const n=(((s=document.getElementById("search-sub-requests"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("request-filter-status"))==null?void 0:o.value)||"",t=N.filter(a=>{var d,l;const i=!n||a.request_number&&a.request_number.toLowerCase().includes(n)||a.transfer_reference&&a.transfer_reference.toLowerCase().includes(n)||a.sender_name&&a.sender_name.toLowerCase().includes(n)||((d=a.stores)==null?void 0:d.name)&&a.stores.name.toLowerCase().includes(n)||((l=a.user_profile)==null?void 0:l.full_name)&&a.user_profile.full_name.toLowerCase().includes(n),r=!e||a.status===e;return i&&r});Qt(t)};window.exportRequestsCsv=function(){if(N.length===0){m("لا توجد بيانات طلبات للتصدير","warning");return}const n=["رقم الطلب","المتجر","المالك","الباقة","الدورة","المبلغ","المرجع البنكي","اسم المحول","البنك","الحالة","تاريخ الطلب"],e=N.map(t=>{var s,o,a;return[t.request_number||t.id,((s=t.stores)==null?void 0:s.name)||"غير معروف",((o=t.profiles)==null?void 0:o.full_name)||"غير معروف",((a=t.subscription_plans)==null?void 0:a.name)||"غير محدد",t.billing_cycle==="yearly"?"سنوي":"شهري",t.amount,t.transfer_reference||"-",t.sender_name||"-",t.sender_bank||"-",t.status,new Date(t.created_at).toLocaleDateString("ar-EG")]});j("subscription_requests.csv",n,e)};window.openReviewSubRequestModal=function(n){var r,d,l,p,g,_,u;const e=N.find(E=>E.id===n);if(!e)return;X=e.id,document.getElementById("req-modal-number").textContent=e.request_number||e.id.slice(0,8),document.getElementById("req-modal-store").textContent=((r=e.stores)==null?void 0:r.name)||"المحل",document.getElementById("req-modal-owner").textContent=((d=e.user_profile)==null?void 0:d.full_name)||"المالك",document.getElementById("req-modal-plan").textContent=((l=e.subscription_plans)==null?void 0:l.name)||"الباقة",document.getElementById("req-modal-amount").textContent=`₪${Number(e.amount).toFixed(2)}`,document.getElementById("req-modal-cycle").textContent=`(${e.billing_cycle==="yearly"?"اشتراك سنوي":"اشتراك شهري"})`,document.getElementById("req-modal-ref").textContent=e.transfer_reference||"غير محدد",document.getElementById("req-modal-sender").textContent=e.sender_name||"غير محدد",document.getElementById("req-modal-bank").textContent=e.sender_bank||"غير محدد",document.getElementById("req-modal-date").textContent=new Date(e.created_at).toLocaleString("ar-EG"),document.getElementById("req-modal-notes").textContent=e.user_notes||"لا توجد ملاحظات إضافية من التاجر.",document.getElementById("req-modal-admin-notes").value=e.admin_notes||"";const t=document.getElementById("req-modal-receipt-container"),s=document.getElementById("req-modal-receipt-link");e.receipt_url?(t.style.display="block",s.href=e.receipt_url):(t.style.display="none",s.href="#");const o=((p=e.user_profile)==null?void 0:p.phone)||((g=e.stores)==null?void 0:g.phone);let a=o?o.replace(/[^0-9]/g,""):"";a.startsWith("0")&&(a="970"+a.slice(1));const i=document.getElementById("req-modal-btn-whatsapp");i&&(a?(i.classList.remove("d-none"),i.href=`https://wa.me/${a}?text=${encodeURIComponent(`مرحباً ${((_=e.user_profile)==null?void 0:_.full_name)||""}، بخصوص طلب اشتراككم (${(u=e.stores)==null?void 0:u.name}) برقم #${e.request_number||e.id.slice(0,8)}:`)}`):i.classList.add("d-none")),new bootstrap.Modal(document.getElementById("modal-review-sub-request")).show()};window.approveCurrentRequest=async function(){if(!X)return;const n=document.getElementById("req-modal-admin-notes").value.trim(),e=N.find(t=>t.id===X);try{const{error:t}=await c.rpc("approve_subscription_request",{p_request_id:X,p_admin_notes:n||"تم الاعتماد والتفعيل بنجاح"});if(e&&e.store_id&&e.plan_id){const s=new Date;let o=new Date;e.billing_cycle==="yearly"?o.setFullYear(s.getFullYear()+1):o.setMonth(s.getMonth()+1);const{error:a}=await c.from("store_subscriptions").upsert({store_id:e.store_id,plan_id:e.plan_id,status:"active",billing_cycle:e.billing_cycle||"monthly",starts_at:s.toISOString(),expires_at:o.toISOString(),updated_at:s.toISOString()},{onConflict:"store_id"});if(a){console.warn("Fallback activation failed:",a),m("Fallback error: "+a.message,"danger");return}await c.from("subscription_requests").update({status:"approved",admin_notes:n||"تم الاعتماد والتفعيل بنجاح",updated_at:s.toISOString()}).eq("id",e.id),await c.from("stores").update({is_active:!0,updated_at:s.toISOString()}).eq("id",e.store_id)}t&&!t.message.includes("already")&&(console.warn("RPC Error (Ignored due to fallback):",t),m("RPC Error: "+t.message,"warning")),m("تم قبول الطلب وتفعيل اشتراك المتجر بنجاح! 🎉","success"),bootstrap.Modal.getInstance(document.getElementById("modal-review-sub-request")).hide(),await te(),await z(),await ce(),await O()}catch(t){m("فشل اعتماد الطلب: "+t.message,"danger")}};window.rejectCurrentRequest=async function(){if(!X)return;const n=document.getElementById("req-modal-admin-notes").value.trim();if(!n){alert("يرجى كتابة سبب الرفض في حقل ملاحظات المشرف ليتمكن التاجر من معرفة السبب.");return}if(confirm("هل أنت متأكد من رفض هذا الطلب؟"))try{const{error:e}=await c.rpc("reject_subscription_request",{p_request_id:X,p_admin_notes:n});if(e)throw e;m("تم رفض الطلب وحفظ السبب بنجاح","warning"),bootstrap.Modal.getInstance(document.getElementById("modal-review-sub-request")).hide(),await te()}catch(e){m("فشل رفض الطلب: "+e.message,"danger")}};let _t=[];async function ue(){const n=document.getElementById("promo-codes-table-body");if(n)try{const{data:e,error:t}=await c.from("promo_codes").select("*").order("created_at",{ascending:!1});if(t)throw t;_t=e||[],Xt(_t)}catch(e){console.error("Error loading promo codes:",e),n.innerHTML='<tr><td colspan="7" class="text-danger text-center p-3">فشل تحميل كوبونات الخصم (يرجى التأكد من تشغيل ملف الترحيل)</td></tr>'}}function Xt(n){const e=document.getElementById("promo-codes-table-body");if(e){if(!n||n.length===0){e.innerHTML='<tr><td colspan="7" class="text-muted text-center p-4">لا توجد كوبونات خصم منشأة حالياً. أنشئ كوبونك الأول!</td></tr>';return}e.innerHTML=I(n.map((t,s)=>{const o=t.discount_percent&&t.discount_percent>0?`<span class="badge bg-success-subtle text-success fs-6">${t.discount_percent}% خصم</span>`:`<span class="badge bg-primary-subtle text-primary fs-6">₪${t.discount_amount||0} خصم نقدي</span>`,a=t.max_uses&&t.max_uses>0?`<span class="badge bg-light text-dark border">${t.used_count||0} / ${t.max_uses}</span>`:`<span class="badge bg-info-subtle text-info">غير محدود (${t.used_count||0} استخدام)</span>`,i=t.is_active?'<span class="badge bg-success">نشط ومتاح</span>':'<span class="badge bg-secondary">معطل</span>',r=t.expires_at?new Date(t.expires_at).toLocaleDateString("ar-EG"):'<span class="text-muted">دائم (بلا انتهاء)</span>';return`
      <tr>
        <td>${s+1}</td>
        <td>
          <div class="d-flex align-items-center justify-content-center gap-2">
            <code class="fs-6 fw-bold text-primary bg-light px-2 py-1 border rounded">${f(t.code)}</code>
            <button class="btn btn-sm btn-outline-secondary py-0 px-2" title="نسخ الكود" data-action="copyPromoCode" data-args='["${f(t.code)}"]'>
              <i class="fas fa-copy"></i>
            </button>
          </div>
        </td>
        <td>${o}</td>
        <td>${a}</td>
        <td>${r}</td>
        <td>${i}</td>
        <td>
          <div class="btn-group btn-group-sm">
            <button class="btn ${t.is_active?"btn-outline-warning":"btn-outline-success"}" data-action="togglePromoCodeStatus" data-args='["${t.id}", ${!t.is_active}]'>
              <i class="fas ${t.is_active?"fa-pause":"fa-play"}"></i> ${t.is_active?"تعطيل":"تفعيل"}
            </button>
            <button class="btn btn-outline-danger" data-action="deletePromoCode" data-args='["${t.id}"]'>
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `}).join(""))}}function Vn(){const n=document.getElementById("form-create-promo-code");n&&n.reset();const e=document.getElementById("promo-code-input");e&&(e.value="PROMO"+Math.floor(1e3+Math.random()*9e3).toString())}async function Zt(n){var r;n.preventDefault();const e=document.getElementById("promo-code-input").value.trim().toUpperCase(),t=document.getElementById("promo-discount-type").value,s=parseFloat(document.getElementById("promo-discount-val").value)||0,o=parseInt(document.getElementById("promo-max-uses").value)||null,a=document.getElementById("promo-expires-at").value||null;if(!e){m("يرجى إدخال كود الخصم","warning");return}const i={code:e,discount_percent:t==="percent"?s:null,discount_amount:t==="fixed"?s:null,max_uses:o,expires_at:a?new Date(a).toISOString():null,is_active:!0};try{const{error:d}=await c.from("promo_codes").insert([i]);if(d)throw d;m(`تم إنشاء كود الخصم (${e}) بنجاح! 🎟️`,"success");const l=document.getElementById("modal-create-promo-code");l&&window.bootstrap&&((r=window.bootstrap.Modal.getInstance(l))==null||r.hide()),await ue()}catch(d){m("فشل إنشاء كود الخصم: "+d.message,"danger")}}async function Wn(n,e){try{const{error:t}=await c.from("promo_codes").update({is_active:e}).eq("id",n);if(t)throw t;m("تم تحديث حالة الكوبون بنجاح","success"),await ue()}catch(t){m("فشل التحديث: "+t.message,"danger")}}async function Jn(n){if(confirm("هل أنت متأكد من حذف هذا الكوبون نهائياً؟"))try{const{error:e}=await c.from("promo_codes").delete().eq("id",n);if(e)throw e;m("تم حذف كود الخصم بنجاح","info"),await ue()}catch(e){m("فشل الحذف: "+e.message,"danger")}}function zn(n){navigator.clipboard.writeText(n).then(()=>{m(`تم نسخ الكود (${n}) إلى الحافظة! 📋`,"info")})}let Z=[];async function Ke(){await pe()}async function pe(){const n=document.getElementById("master-products-table-body"),e=document.getElementById("master-products-count-badge");if(n){n.innerHTML=I('<tr><td colspan="7" class="text-center py-4 text-secondary"><i class="fas fa-spinner fa-spin me-2"></i>جاري تحميل كتالوج الباركود العالمي...</td></tr>');try{const{data:t,error:s}=await c.from("master_products").select("*").order("created_at",{ascending:!1}).limit(1e3);if(s){console.warn("Master products table not ready:",s),n.innerHTML=I('<tr><td colspan="7" class="text-center text-muted py-3">يرجى تشغيل سكريبت الـ SQL لتفعيل الكتالوج الموحد</td></tr>');return}Z=t||[],e&&(e.textContent=`المنتجات العامة: ${Z.length}`),et(Z)}catch(t){console.error("Error loading master products:",t),n.innerHTML=I(`<tr><td colspan="7" class="text-danger text-center py-3">خطأ في التحميل: ${f(t.message)}</td></tr>`)}}}function et(n){const e=document.getElementById("master-products-table-body"),t=document.getElementById("master-products-count-badge");if(e){if(t&&(t.textContent=`المنتجات العامة: ${n.length}`),n.length===0){e.innerHTML=I('<tr><td colspan="7" class="text-center py-4 text-muted">لا توجد منتجات تطابق البحث في الكتالوج العام</td></tr>');return}e.innerHTML=I(n.map((s,o)=>`
      <tr>
        <td>${o+1}</td>
        <td>
          <span class="badge bg-dark font-monospace fs-6 px-2 py-1">${f(s.barcode)}</span>
        </td>
        <td>
          <div class="fw-bold">${f(s.name)}</div>
          ${s.brand?`<small class="text-secondary">الماركة: ${f(s.brand)}</small>`:""}
        </td>
        <td><span class="badge bg-info">${f(s.category||"عام")}</span></td>
        <td><span class="badge bg-light text-dark border">${f(s.unit||"قطعة")}</span></td>
        <td class="fw-bold text-success">₪${Number(s.suggested_price||0).toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" data-action="deleteMasterProduct" data-args='${f(JSON.stringify([s.id]))}' title="حذف من الكتالوج">
            <i class="fas fa-trash-alt"></i>
          </button>
        </td>
      </tr>
    `).join(""))}}function Yn(){var s,o;const n=(((s=document.getElementById("search-master-products"))==null?void 0:s.value)||"").trim().toLowerCase(),e=((o=document.getElementById("filter-master-category"))==null?void 0:o.value)||"",t=Z.filter(a=>{const i=!n||a.barcode&&a.barcode.toLowerCase().includes(n)||a.name&&a.name.toLowerCase().includes(n)||a.brand&&a.brand.toLowerCase().includes(n)||a.category&&a.category.toLowerCase().includes(n),r=!e||a.category===e;return i&&r});et(t)}function Qn(){const n=document.getElementById("form-create-master-product");n&&n.reset()}async function Kt(n){n.preventDefault();const e=document.getElementById("master-prod-barcode").value.trim(),t=document.getElementById("master-prod-name").value.trim(),s=document.getElementById("master-prod-category").value.trim(),o=document.getElementById("master-prod-brand").value.trim(),a=document.getElementById("master-prod-unit").value.trim()||"قطعة",i=parseFloat(document.getElementById("master-prod-price").value)||0;try{const{error:r}=await c.from("master_products").insert({barcode:e,name:t,category:s,brand:o,unit:a,suggested_price:i});if(r)throw r.code==="23505"?new Error("هذا الباركود مسجل مسبقاً في الكتالوج العام!"):r;m("تمت إضافة المنتج إلى الكتالوج العالمي بنجاح 🎉","success");const d=bootstrap.Modal.getInstance(document.getElementById("modal-create-master-product"));d&&d.hide(),await pe()}catch(r){m("فشل إضافة المنتج: "+r.message,"danger")}}async function Xn(n){if(confirm("هل أنت متأكد من حذف هذا المنتج من الكتالوج العام؟"))try{const{error:e}=await c.from("master_products").delete().eq("id",n);if(e)throw e;m("تم حذف المنتج من الكتالوج العام","success"),await pe()}catch(e){m("فشل الحذف: "+e.message,"danger")}}function Zn(){if(Z.length===0){m("لا توجد منتجات لتصديرها","warning");return}const n=["الباركود","اسم المنتج","التصنيف","الماركة","الوحدة","السعر المقترح (₪)"],e=Z.map(t=>[t.barcode,t.name,t.category||"عام",t.brand||"",t.unit||"قطعة",t.suggested_price||0]);j("master_barcode_catalog.csv",n,e)}function Kn(n){var s;const e=(s=n.target.files)==null?void 0:s[0];if(!e||typeof window>"u"||!window.FileReader)return;const t=new window.FileReader;t.onload=async o=>{const a=o.target.result;await es(a),n.target.value=""},t.readAsText(e)}async function es(n){if(!n||!n.trim()){m("ملف الـ CSV فارغ!","warning");return}m("جاري قراءة ومعالجة ملف المنتجات...","info");const e=n.split(/\r\n|\n/).map(o=>o.trim()).filter(o=>o.length>0);if(e.length<=1){m("لا توجد صفوف بيانات كافية في الملف","warning");return}const t=e[0].toLowerCase().includes("barcode")||e[0].includes("باركود")?1:0,s=[];for(let o=t;o<e.length;o++){const a=e[o].split(",").map(_=>_.replace(/^"|"$/g,"").trim());if(a.length<2)continue;const i=String(a[0]||"").replace(/[^a-zA-Z0-9\-_.]/g,"").slice(0,50),r=String(a[1]||"").trim().slice(0,200);if(!i||!r)continue;const d=String(a[2]||"عام").trim().slice(0,100),l=String(a[3]||"").trim().slice(0,100),p=String(a[4]||"قطعة").trim().slice(0,50);let g=parseFloat(a[5]);(isNaN(g)||g<0)&&(g=0),s.push({barcode:i,name:r,category:d,brand:l,unit:p,suggested_price:g,updated_at:new Date().toISOString()})}if(s.length===0){m("لم يتم العثور على منتجات صالحة في الملف","warning");return}try{const{error:o}=await c.from("master_products").upsert(s,{onConflict:"barcode"});if(o)throw o;m(`تم استيراد وتحديث ${s.length} منتج في الكتالوج العالمي بنجاح! 🚀`,"success"),await pe()}catch(o){m("فشل استيراد المنتجات: "+o.message,"danger")}}const ie={is_enabled:!0,referrer_reward_days:30,referred_reward_days:14,trigger_type:"invoices_count",target_invoices_count:5,max_referrals_per_store:10,share_message_template:`أهلاً يا غالي، استخدمت تطبيق (المحاسب الذكي) لمتجري وريحني جداً في المبيعات والديون والحسابات.. حمّل التطبيق واستخدم كود الدعوة الخاص بي {code} لتحصل على {referred_days} يوماً مجاناً هدية:
{app_link}`};let V=[],W={...ie};async function tt(){await Promise.all([en(),fe()])}async function en(){try{const{data:n,error:e}=await c.from("system_settings").select("*").eq("key","referral_program").maybeSingle();if(e){console.warn("Could not load referral_program settings:",e);return}n&&n.value?W={...ie,...n.value}:W={...ie},tn(W)}catch(n){console.error("Error in loadReferralSettings:",n)}}function tn(n){const e=document.getElementById("setting-ref-is-enabled"),t=document.getElementById("setting-ref-referrer-days"),s=document.getElementById("setting-ref-referred-days"),o=document.getElementById("setting-ref-trigger-type"),a=document.getElementById("setting-ref-target-invoices"),i=document.getElementById("setting-ref-max-referrals"),r=document.getElementById("setting-ref-template"),d=document.getElementById("ref-program-status-badge");e&&(e.checked=!!n.is_enabled),t&&(t.value=n.referrer_reward_days??30),s&&(s.value=n.referred_reward_days??14),o&&(o.value=n.trigger_type||"invoices_count"),a&&(a.value=n.target_invoices_count??5),i&&(i.value=n.max_referrals_per_store??10),r&&(r.value=n.share_message_template||ie.share_message_template),d&&(n.is_enabled?(d.className="badge bg-success d-inline-flex align-items-center gap-1",d.innerHTML='<i class="fas fa-check-circle"></i> البرنامج نشط ومفعّل'):(d.className="badge bg-danger d-inline-flex align-items-center gap-1",d.innerHTML='<i class="fas fa-pause-circle"></i> البرنامج متوقف حالياً')),nn()}function nn(){const n=document.getElementById("setting-ref-trigger-type"),e=document.getElementById("setting-ref-target-invoices-container");if(!n||!e)return;const t=n.value==="invoices_count";e.style.opacity=t?"1":"0.4";const s=document.getElementById("setting-ref-target-invoices");s&&(s.disabled=!t)}async function sn(n){var s,o,a,i,r,d,l;n&&typeof n.preventDefault=="function"&&n.preventDefault();const e=document.getElementById("btn-save-ref-settings"),t=e?e.innerHTML:"";try{e&&(e.disabled=!0,e.innerHTML='<span class="spinner-border spinner-border-sm me-1"></span> جاري الحفظ...');const p=((s=document.getElementById("setting-ref-is-enabled"))==null?void 0:s.checked)??!0,g=Math.max(1,parseInt((o=document.getElementById("setting-ref-referrer-days"))==null?void 0:o.value,10)||30),_=Math.max(0,parseInt((a=document.getElementById("setting-ref-referred-days"))==null?void 0:a.value,10)||14),u=((i=document.getElementById("setting-ref-trigger-type"))==null?void 0:i.value)||"invoices_count",E=Math.max(1,parseInt((r=document.getElementById("setting-ref-target-invoices"))==null?void 0:r.value,10)||5),x=Math.max(1,parseInt((d=document.getElementById("setting-ref-max-referrals"))==null?void 0:d.value,10)||10),v=((l=document.getElementById("setting-ref-template"))==null?void 0:l.value.trim())||ie.share_message_template,B={is_enabled:p,referrer_reward_days:g,referred_reward_days:_,trigger_type:u,target_invoices_count:E,max_referrals_per_store:x,share_message_template:v},{error:T}=await c.from("system_settings").upsert({key:"referral_program",value:B,description:"إعدادات وسياسة برنامج إحالات المتاجر والمكافآت",updated_at:new Date().toISOString()},{onConflict:"key"});if(T)throw T;W=B,tn(W);try{await c.from("audit_logs").insert({action:"UPDATE_REFERRAL_SETTINGS",entity_type:"system_settings",entity_id:"referral_program",new_values:B})}catch(M){console.warn("Failed to insert audit log:",M)}m("تم حفظ إعدادات برنامج الإحالات بنجاح 🎁","success")}catch(p){console.error("Error saving referral settings:",p),m("فشل حفظ إعدادات الإحالات: "+p.message,"danger")}finally{e&&(e.disabled=!1,e.innerHTML=t)}}async function fe(){const n=document.getElementById("referrals-table-body"),e=document.getElementById("referrals-alert-container");if(n)try{const{data:t,error:s}=await c.from("store_referrals").select(`
        *,
        referrer:stores!referrer_store_id(id, name, phone),
        referred:stores!referred_store_id(id, name, phone, created_at)
      `).order("created_at",{ascending:!1});if(s){console.warn("Could not query store_referrals:",s),e&&(e.innerHTML=I(`
          <div class="alert alert-warning border-0 shadow-sm d-flex align-items-center justify-content-between p-3 mb-3">
            <div class="d-flex align-items-center gap-2">
              <i class="fas fa-exclamation-triangle fs-4 text-warning"></i>
              <div>
                <strong>تنبيه قاعدة البيانات:</strong> جدول <code>store_referrals</code> غير موجود أو لم يتم تشغيل سكريبت الترحيل في Supabase بعد.
                <div class="small text-muted mt-1">تم توفير سكريبت الترحيل الكامل في مجلد <code>migrations/20260908000001_referral_program.sql</code>.</div>
              </div>
            </div>
            <a href="https://supabase.com/dashboard/project/uponioriqhyvhbgvhnyk/sql" target="_blank" class="btn btn-sm btn-dark flex-shrink-0">
              <i class="fas fa-external-link-alt me-1"></i> فتح SQL Editor
            </a>
          </div>
        `)),V=[],bt([]),nt([]);return}e&&(e.innerHTML=""),V=t||[],bt(V),an()}catch(t){console.error("Error in loadStoreReferrals:",t),m("خطأ أثناء تحميل سجلات الإحالات: "+t.message,"danger")}}function bt(n){const e=document.getElementById("ref-kpi-total"),t=document.getElementById("ref-kpi-completed"),s=document.getElementById("ref-kpi-days"),o=n.length,a=n.filter(d=>d.status==="completed"),i=a.length,r=a.reduce((d,l)=>{const p=Number(l.referrer_reward_days)||0,g=Number(l.referred_reward_days)||0;return d+p+g},0);e&&(e.textContent=o.toLocaleString("ar-EG")),t&&(t.textContent=i.toLocaleString("ar-EG")),s&&(s.textContent=`${r.toLocaleString("ar-EG")} يوم`)}function an(){const n=document.getElementById("ref-search-input"),e=document.getElementById("ref-filter-status"),t=((n==null?void 0:n.value)||"").trim().toLowerCase(),s=(e==null?void 0:e.value)||"all",o=V.filter(a=>{var u,E,x,v,B,T,M,h;const i=((E=(u=a.referrer)==null?void 0:u.name)==null?void 0:E.toLowerCase())||"",r=((v=(x=a.referrer)==null?void 0:x.phone)==null?void 0:v.toLowerCase())||"",d=((T=(B=a.referred)==null?void 0:B.name)==null?void 0:T.toLowerCase())||"",l=((h=(M=a.referred)==null?void 0:M.phone)==null?void 0:h.toLowerCase())||"",p=(a.referral_code||"").toLowerCase(),g=!t||i.includes(t)||r.includes(t)||d.includes(t)||l.includes(t)||p.includes(t),_=s==="all"||a.status===s;return g&&_});nt(o)}function nt(n){const e=document.getElementById("referrals-table-body"),t=document.getElementById("ref-records-count");if(!e)return;if(t&&(t.textContent=`${n.length} من أصل ${V.length}`),!n||n.length===0){e.innerHTML=I(`
      <tr>
        <td colspan="7" class="text-center py-5 text-secondary">
          <div class="py-4">
            <i class="fas fa-gift text-secondary opacity-50 mb-3" style="font-size: 3rem;"></i>
            <h5 class="fw-bold mb-1">لا توجد إحالات مسجلة</h5>
            <p class="text-muted small mb-0">لم يتم تسجيل أي عمليات دعوة بعد أو لا توجد نتائج مطابقة لبحثك.</p>
          </div>
        </td>
      </tr>
    `);return}const s=n.map(o=>{var v,B,T;const a=((v=o.referrer)==null?void 0:v.name)||"متجر غير معروف",i=((B=o.referrer)==null?void 0:B.phone)||"بدون هاتف",r=((T=o.referred)==null?void 0:T.name)||"متجر جديد",d=o.created_at?new Date(o.created_at).toLocaleDateString("ar-EG",{year:"numeric",month:"short",day:"numeric"}):"-",l=o.rewarded_at?new Date(o.rewarded_at).toLocaleDateString("ar-EG",{year:"numeric",month:"short",day:"numeric"}):"-",p=Math.max(1,o.target_invoices_count??W.target_invoices_count??5),g=Math.min(o.qualifying_invoices_count||0,p),_=Math.min(100,Math.round(g/p*100));let u="bg-warning";_>=100?u="bg-success":_>=50&&(u="bg-info");const E=o.status==="completed"?'<span class="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2 py-1"><i class="fas fa-check-circle me-1"></i> مكتمل ومكافأ</span>':o.status==="rejected"?'<span class="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 px-2 py-1"><i class="fas fa-times-circle me-1"></i> مرفوض</span>':'<span class="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 px-2 py-1"><i class="fas fa-hourglass-half me-1"></i> قيد المتابعة</span>',x=o.status==="completed"?`
          <span class="text-success small fw-bold d-inline-flex align-items-center gap-1">
            <i class="fas fa-award"></i> أضيفت المكافأة (+${o.referrer_reward_days||30} يوم)
          </span>
        `:`
          <div class="d-flex align-items-center justify-content-center gap-1">
            <button 
              type="button" 
              class="btn btn-xs btn-success d-inline-flex align-items-center gap-1 shadow-sm px-2 py-1"
              title="اعتماد الإحالة ومنح الأيام فوراً"
              data-action="manuallyCompleteReferral"
              data-args='["${f(o.id)}"]'
            >
              <i class="fas fa-check"></i> اعتماد ومنح
            </button>
            ${o.status!=="rejected"?`
              <button 
                type="button" 
                class="btn btn-xs btn-outline-danger d-inline-flex align-items-center px-2 py-1"
                title="رفض الإحالة"
                data-action="rejectReferral"
                data-args='["${f(o.id)}"]'
              >
                <i class="fas fa-times"></i> رفض
              </button>
            `:""}
          </div>
        `;return`
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              <div class="avatar-sm rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center fw-bold" style="width: 36px; height: 36px;">
                <i class="fas fa-store"></i>
              </div>
              <div>
                <div class="fw-bold text-dark">${f(a)}</div>
                <small class="text-muted"><i class="fas fa-phone-alt me-1 opacity-75"></i>${f(i)}</small>
              </div>
            </div>
          </td>
          <td>
            <div class="d-inline-flex align-items-center gap-1 bg-light px-2 py-1 rounded border">
              <code class="fw-bold text-primary">${f(o.referral_code)}</code>
              <button 
                type="button" 
                class="btn btn-link btn-sm p-0 text-muted" 
                title="نسخ كود الدعوة"
                data-action="copyReferralCode"
                data-args='["${f(o.referral_code)}"]'
              >
                <i class="fas fa-copy"></i>
              </button>
            </div>
          </td>
          <td>
            <div>
              <span class="fw-bold text-dark d-block">${f(r)}</span>
              <small class="text-muted"><i class="fas fa-calendar-alt me-1"></i>${d}</small>
            </div>
          </td>
          <td style="min-width: 140px;">
            <div class="d-flex justify-content-between align-items-center mb-1 small">
              <span class="fw-bold text-secondary">${g} / ${p} فواتير</span>
              <span class="badge ${u} bg-opacity-75">${_}%</span>
            </div>
            <div class="progress" style="height: 6px;">
              <div 
                class="progress-bar ${u}" 
                role="progressbar" 
                style="width: ${_}%;" 
                aria-valuenow="${_}" 
                aria-valuemin="0" 
                aria-valuemax="100"
              ></div>
            </div>
          </td>
          <td>${E}</td>
          <td><small class="text-muted fw-bold">${l}</small></td>
          <td class="text-center">${x}</td>
        </tr>
      `}).join("");e.innerHTML=I(s)}function ts(n){n&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(n).then(()=>m(`تم نسخ كود الدعوة: ${n} 📋`,"info")).catch(()=>m(`كود الدعوة: ${n}`,"info")):m(`كود الدعوة: ${n}`,"info"))}async function ns(n){var a,i,r;const e=V.find(d=>d.id===n);if(!e){m("لم يتم العثور على سجل الإحالة","danger");return}const t=((a=e.referrer)==null?void 0:a.name)||"المتجر الداعي",s=Number(e.referrer_reward_days)||W.referrer_reward_days||30;if(window.confirm(`هل أنت متأكد من اعتماد الإحالة يدوياً؟
سيتم إضافة (+${s} يوماً) لاشتراك متجر [${t}] فوراً.`))try{const{data:d,error:l}=await c.from("store_subscriptions").select("*").eq("store_id",e.referrer_store_id).maybeSingle();if(l&&l.code!=="PGRST116")throw l;let p=new Date;d!=null&&d.expires_at&&new Date(d.expires_at)>new Date&&(p=new Date(d.expires_at)),p.setDate(p.getDate()+s);const g=p.toISOString(),_=`مكافأة إحالة متجر (${((i=e.referred)==null?void 0:i.name)||e.referred_store_id}) +${s} يوم`;if(d){const{error:E}=await c.from("store_subscriptions").update({status:"active",expires_at:g,notes:d.notes?`${d.notes} | ${_}`:_,updated_at:new Date().toISOString()}).eq("store_id",e.referrer_store_id);if(E)throw E}else{const{data:E}=await c.from("subscription_plans").select("id").eq("is_active",!0).order("sort_order",{ascending:!0}).limit(1),x=((r=E==null?void 0:E[0])==null?void 0:r.id)||null,{error:v}=await c.from("store_subscriptions").insert({store_id:e.referrer_store_id,plan_id:x,status:"active",billing_cycle:"monthly",starts_at:new Date().toISOString(),expires_at:g,notes:_});if(v)throw v}const{error:u}=await c.from("store_referrals").update({status:"completed",rewarded_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq("id",n);if(u)throw u;try{await c.from("audit_logs").insert({store_id:e.referrer_store_id,action:"APPROVE_REFERRAL",entity_type:"store_referrals",entity_id:n,new_values:{status:"completed",days_added:s,new_expires_at:g}})}catch(E){console.warn("Audit log insert failed:",E)}m(`تم اعتماد الإحالة بنجاح! تم تمديد اشتراك [${t}] لمدة ${s} يوماً 🎁`,"success"),await fe()}catch(d){console.error("Error completing referral:",d),m("فشل اعتماد الإحالة: "+d.message,"danger")}}async function ss(n){if(window.confirm("هل أنت متأكد من رفض هذه الإحالة؟"))try{const{error:t}=await c.from("store_referrals").update({status:"rejected",updated_at:new Date().toISOString()}).eq("id",n);if(t)throw t;try{await c.from("audit_logs").insert({action:"REJECT_REFERRAL",entity_type:"store_referrals",entity_id:n,new_values:{status:"rejected"}})}catch(s){console.warn("Audit log insert failed:",s)}m("تم رفض الإحالة بنجاح","warning"),await fe()}catch(t){console.error("Error rejecting referral:",t),m("فشل رفض الإحالة: "+t.message,"danger")}}function as(n){const e=document.getElementById("setting-ref-template");if(!e)return;const t=e.selectionStart||0,s=e.selectionEnd||0,o=e.value,a=`{${n}}`;e.value=o.substring(0,t)+a+o.substring(s),e.focus();const i=t+a.length;e.setSelectionRange(i,i)}function os(){const n=document.getElementById("ref-search-input"),e=document.getElementById("ref-filter-status"),t=((n==null?void 0:n.value)||"").trim().toLowerCase(),s=(e==null?void 0:e.value)||"all",o=V.filter(r=>{var x,v,B,T,M,h,S,w;const d=((v=(x=r.referrer)==null?void 0:x.name)==null?void 0:v.toLowerCase())||"",l=((T=(B=r.referrer)==null?void 0:B.phone)==null?void 0:T.toLowerCase())||"",p=((h=(M=r.referred)==null?void 0:M.name)==null?void 0:h.toLowerCase())||"",g=((w=(S=r.referred)==null?void 0:S.phone)==null?void 0:w.toLowerCase())||"",_=(r.referral_code||"").toLowerCase(),u=!t||d.includes(t)||l.includes(t)||p.includes(t)||g.includes(t)||_.includes(t),E=s==="all"||r.status===s;return u&&E}),a=["معرف الإحالة","المتجر الداعي","هاتف الداعي","كود الدعوة","المتجر المدعو","هاتف المدعو","تاريخ التسجيل","الفواتير المحققة","الفواتير المستهدفة","أيام مكافأة الداعي","أيام مكافأة المدعو","الحالة","تاريخ منح المكافأة"],i=o.map(r=>{var d,l,p,g;return[r.id,((d=r.referrer)==null?void 0:d.name)||"",((l=r.referrer)==null?void 0:l.phone)||"",r.referral_code||"",((p=r.referred)==null?void 0:p.name)||"",((g=r.referred)==null?void 0:g.phone)||"",r.created_at?new Date(r.created_at).toLocaleDateString("ar-EG"):"",r.qualifying_invoices_count||0,r.target_invoices_count||5,r.referrer_reward_days||30,r.referred_reward_days||14,r.status==="completed"?"مكتمل":r.status==="rejected"?"مرفوض":"قيد المتابعة",r.rewarded_at?new Date(r.rewarded_at).toLocaleDateString("ar-EG"):""]});j(`سجل_إحالات_المتاجر_${new Date().toISOString().split("T")[0]}.csv`,a,i)}window.escapeHtml=f;window.showToast=m;window.exportToCsv=j;window.showConfigModal=rn;window.loadDashboardStats=O;window.filterStoresTable=Tn;window.exportStoresCsv=Ln;window.openStoreDetails=re;window.toggleStoreStatus=Cn;window.openAdminAddEmployee=Ht;window.loadStores=J;window.exportStoreBackup=qt;window.openResetOwnerPasswordModal=Rt;window.handleSaveOwnerPassword=Nt;window.generateRandomPassword=At;window.openEditStoreModal=$n;window.handleSaveStoreInfo=Ot;window.seedStoreDemoData=Pt;window.disconnectDeviceFromDetails=Ft;window.disconnectAllStoreDevicesFromDetails=Ut;window.loadUsers=Ie;window.filterUsersTable=Rn;window.exportUsersCsv=An;window.toggleAdminStatus=Nn;window.loadAdminEmployees=le;window.filterAdminEmployeesTable=On;window.prepareAdminEmployeeModal=Pn;window.saveAdminEmployee=qn;window.prepareEditAdminEmployee=Hn;window.toggleAdminEmployeeStatus=Un;window.saveAdminEmployeeData=Fn;window.loadSubscriptionsModule=z;window.loadSubscriptionRequestsModule=te;window.loadPlans=Wt;window.loadStoreSubscriptions=me;window.handleSavePlan=zt;window.handleSaveStoreSubscription=Yt;window.loadPromoCodes=ue;window.renderPromoCodesTable=Xt;window.prepareNewPromoCodeModal=Vn;window.handleCreatePromoCode=Zt;window.togglePromoCodeStatus=Wn;window.deletePromoCode=Jn;window.copyPromoCode=zn;window.disconnectStoreDevice=jn;window.disconnectAllStoreDevices=Gn;window.loadStoreDevicesInModal=xe;window.logoutAdmin=Dt;window.openAdminSettingsModal=xn;window.saveAdminSettings=Bn;window.filterAuditLogsTable=gn;window.showAuditDetails=_n;window.renderAuditLogsTable=Qe;window.getActionBadge=It;window.exportAuditCsv=yn;window.translateEntity=xt;window.loadAuditLogs=oe;window.translateAction=Xe;window.loadSettingsModule=Ze;window.handleSavePlatformInfo=St;window.handleSavePaymentGateways=Lt;window.handleSaveAppControls=$t;window.handleSaveExchangeRates=Tt;window.checkSystemHealth=Bt;window.runDatabaseInspector=Ct;window.copyMigrationSql=bn;window.loadBroadcastsModule=ee;window.toggleBroadcastStatus=En;window.handleCreateBroadcast=Mt;window.prepareNewBroadcastModal=wn;window.deleteBroadcast=vn;window.loadPermissionsMatrix=ze;window.openReplyTicketModal=cn;window.loadTicketsModule=de;window.filterTickets=dn;window.handleSaveTicketReply=Et;window.renderTicketsTable=ve;window.printInvoiceReceipt=fn;window.loadBillingModule=ce;window.handleCreateInvoice=ht;window.exportInvoicesCsv=mn;window.previewInvoiceReceipt=pn;window.renderInvoicesTable=Ye;window.prepareNewInvoiceModal=un;window.filterInvoices=ln;window.loadInvoices=vt;window.loadMasterProductsModule=Ke;window.loadMasterProducts=pe;window.renderMasterProductsTable=et;window.filterMasterProducts=Yn;window.prepareNewMasterProductModal=Qn;window.handleCreateMasterProduct=Kt;window.deleteMasterProduct=Xn;window.exportMasterProductsCsv=Zn;window.handleMasterCsvFileSelected=Kn;window.loadReferralsModule=tt;window.loadReferralSettings=en;window.saveReferralSettings=sn;window.loadStoreReferrals=fe;window.filterReferrals=an;window.renderReferralsTable=nt;window.copyReferralCode=ts;window.manuallyCompleteReferral=ns;window.rejectReferral=ss;window.insertTemplateVariable=as;window.handleTriggerTypeChange=nn;window.exportReferralsCsv=os;let Je=null;async function wt(){rs(),ls();try{if(Je=await In(),!Je)return;is(Je),await O(),await J(),await Ie(),await z(),await te(),await tt(),await ce(),await ee(),await de(),await Ze(),await Ke(),await ze(),await oe(),ms()}catch(n){console.error("Initialization error:",n),m("حدث خطأ أثناء تحميل البيانات: "+n.message,"danger")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",wt):wt();document.addEventListener("click",n=>{const e=n.target.closest("[data-action]");if(!e)return;const t=e.getAttribute("data-action");if(e.tagName==="A"&&(!e.getAttribute("href")||e.getAttribute("href")==="#")&&n.preventDefault(),typeof window[t]=="function"){let s=[];try{const o=e.getAttribute("data-args");o&&(s=JSON.parse(o))}catch(o){console.error("Failed to parse action args:",o)}window[t](...s)}});function rs(){const n=localStorage.getItem("saas_admin_rtl")!=="false";document.documentElement.setAttribute("dir",n?"rtl":"ltr"),document.documentElement.setAttribute("lang",n?"ar":"en"),localStorage.getItem("saas_admin_dark")==="true"&&document.body.classList.add("dark-mode")}function is(n){var t;const e=document.getElementById("admin-user-name");e&&(e.textContent=((t=n.profile)==null?void 0:t.full_name)||n.email),ds()}function ds(){document.querySelectorAll("[data-permission]").forEach(e=>{var s;const t=e.getAttribute("data-permission");if(window.hasAdminPermission(t))e.style.display="";else{e.style.display="none";const o=e.getAttribute("href")||((s=e.querySelector("a"))==null?void 0:s.getAttribute("href"));if(o&&window.location.hash===o){window.location.hash="#section-dashboard";const a=document.querySelector('a[href="#section-dashboard"]');a&&window.bootstrap&&new window.bootstrap.Tab(a).show()}}})}function cs(){const n=document.getElementById("btn-sidebar-toggle"),e=document.getElementById("btn-sidebar-close"),t=document.getElementById("sidebar-backdrop"),s=document.getElementById("admin-sidebar"),o=r=>{r&&r.preventDefault(),s&&s.classList.add("show"),t&&t.classList.add("show"),document.body.style.overflow="hidden"},a=r=>{r&&r.preventDefault(),s&&s.classList.remove("show"),t&&t.classList.remove("show"),document.body.style.overflow=""};n&&n.addEventListener("click",o),e&&e.addEventListener("click",a),t&&t.addEventListener("click",a),document.querySelectorAll("#admin-sidebar .nav-link").forEach(r=>{r.addEventListener("click",()=>{window.innerWidth<992&&a()})}),window.addEventListener("resize",()=>{window.innerWidth>=992&&a()})}function ls(){var T,M;cs();const n=document.getElementById("btn-logout");n&&n.addEventListener("click",Dt);const e=document.getElementById("theme-toggle");e&&e.addEventListener("click",h=>{h.preventDefault(),document.body.classList.toggle("dark-mode");const S=document.body.classList.contains("dark-mode");localStorage.setItem("saas_admin_dark",S)}),document.getElementById("admin-employee-form")&&document.getElementById("admin-employee-form").addEventListener("submit",h=>{h.preventDefault(),window.saveAdminEmployee()}),document.getElementById("edit-admin-employee-form")&&document.getElementById("edit-admin-employee-form").addEventListener("submit",h=>{h.preventDefault(),window.saveAdminEmployeeData()}),document.getElementById("admin-settings-form")&&document.getElementById("admin-settings-form").addEventListener("submit",h=>{h.preventDefault(),window.saveAdminSettings()});const t=document.getElementById("rtl-toggle");t&&t.addEventListener("click",h=>{h.preventDefault();const w=document.documentElement.getAttribute("dir")==="rtl"?"ltr":"rtl";document.documentElement.setAttribute("dir",w),document.documentElement.setAttribute("lang",w==="rtl"?"ar":"en"),localStorage.setItem("saas_admin_rtl",w==="rtl")}),document.getElementById("create-store-form")&&document.getElementById("create-store-form").addEventListener("submit",Mn),document.getElementById("form-edit-store")&&document.getElementById("form-edit-store").addEventListener("submit",Ot),document.getElementById("form-admin-add-employee")&&document.getElementById("form-admin-add-employee").addEventListener("submit",kn),document.querySelectorAll('input[name="owner-mode"]').forEach(h=>{h.addEventListener("change",S=>{const w=S.target.value==="new",C=document.getElementById("owner-existing-section"),$=document.getElementById("owner-new-section");C&&(C.style.display=w?"none":""),$&&($.style.display=w?"":"none");const y=document.getElementById("store-owner-id"),D=document.getElementById("new-owner-email"),A=document.getElementById("new-owner-name"),P=document.getElementById("new-owner-password");y&&(y.required=!w),D&&(D.required=w),A&&(A.required=w),P&&(P.required=w)})});const s=document.getElementById("create-plan-form");s&&s.addEventListener("submit",zt),(T=document.getElementById("feat-branches-limit-input"))==null||T.addEventListener("input",h=>{const S=parseInt(h.target.value)||1,w=document.getElementById("plan-max-stores"),C=document.getElementById("branches-limit-badge");w&&(w.value=S),C&&(C.textContent=S>=99?"غير محدود":`${S} فروع`)}),(M=document.getElementById("plan-max-stores"))==null||M.addEventListener("input",h=>{const S=parseInt(h.target.value)||1,w=document.getElementById("feat_multi_branches"),C=document.getElementById("feat-branches-limit-input"),$=document.getElementById("branches-limit-box"),y=document.getElementById("branches-limit-badge");S>1?(w&&(w.checked=!0),$&&($.style.display="block"),C&&(C.value=S),y&&(y.textContent=S>=99?"غير محدود":`${S} فروع`)):(w&&(w.checked=!1),$&&($.style.display="none"),C&&(C.value=1)),K()});const o=document.getElementById("manage-subscription-form");o&&o.addEventListener("submit",Yt);const a=document.getElementById("create-invoice-form");a&&a.addEventListener("submit",ht);const i=document.getElementById("create-broadcast-form");i&&i.addEventListener("submit",Mt);const r=document.getElementById("reply-ticket-form");r&&r.addEventListener("submit",Et);const d=document.getElementById("platform-info-form");d&&d.addEventListener("submit",St);const l=document.getElementById("payment-gateways-form");l&&l.addEventListener("submit",Lt);const p=document.getElementById("exchange-rates-form");p&&p.addEventListener("submit",Tt);const g=document.getElementById("app-controls-form");g&&g.addEventListener("submit",$t);const _=document.getElementById("form-create-master-product");_&&_.addEventListener("submit",Kt);const u=document.getElementById("form-create-promo-code");u&&u.addEventListener("submit",Zt);const E=document.getElementById("form-reset-owner-password");E&&E.addEventListener("submit",Nt);const x=document.getElementById("form-referral-settings");x&&x.addEventListener("submit",sn),document.addEventListener("change",h=>{h.target&&h.target.classList.contains("feature-cb")&&K()}),document.querySelectorAll('.nav-link[data-bs-toggle="pill"]').forEach(h=>{h.addEventListener("shown.bs.tab",S=>{const w=S.target.getAttribute("href");w==="#section-dashboard"&&O(),w==="#section-stores"&&J(),w==="#section-subscriptions"&&(z(),ue()),w==="#section-requests"&&te(),w==="#view-referrals"&&tt(),w==="#section-billing"&&ce(),w==="#section-broadcasts"&&ee(),w==="#section-support"&&de(),w==="#section-settings"&&(Ze(),Ct()),w==="#section-master-catalog"&&Ke(),w==="#section-users"&&Ie(),w==="#section-admin-employees"&&le(),w==="#section-permissions"&&ze(),w==="#section-audit"&&oe()})});const B=document.getElementById("audit-filter-action");B&&B.addEventListener("change",()=>oe(B.value))}function ms(){c.channel("audit_logs_realtime").on("postgres_changes",{event:"INSERT",schema:"public",table:"audit_logs"},()=>{oe(),O(),m("تم تسجيل حركة حساسة جديدة في Audit Logs","info")}).subscribe(),c.channel("sub_requests_realtime").on("postgres_changes",{event:"*",schema:"public",table:"subscription_requests"},()=>{te(),m("تحديث جديد في طلبات الاشتراكات 🔔","info")}).subscribe(),c.channel("support_tickets_realtime").on("postgres_changes",{event:"*",schema:"public",table:"support_tickets"},()=>{de(),m("تحديث جديد في تذاكر الدعم الفني 🎧","info")}).subscribe(),c.channel("store_referrals_realtime").on("postgres_changes",{event:"*",schema:"public",table:"store_referrals"},()=>{fe()}).subscribe()}
