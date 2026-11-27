(()=>{'use strict';
  // Tidak melaksanakan login, API atau operasi Sheets dari GitHub. Semua transaksi
  // perlu melalui portal Apps Script yang mengesahkan OTP dan role di server.
  const c=window.ELABEL_CONFIG||{};
  const validBase=u=>{try{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='script.google.com'&&/\/s\/[A-Za-z0-9_-]+\/exec\/?$/.test(x.pathname)}catch{return false}};
  const staffBase=validBase(c.staffPortalUrl)?c.staffPortalUrl:'';
  const applicantBase=validBase(c.applicantPortalUrl)?c.applicantPortalUrl:'';
  const q=new URLSearchParams(location.search);
  const caseId=String(q.get('case')||'').trim().toUpperCase();
  const validCase=/^EL-(?:STG|UAT)-\d{4}-\d{4,6}$/.test(caseId);
  function staffUrl(){if(!staffBase)return '';const u=new URL(staffBase);u.searchParams.set('portal','staff');if(validCase)u.searchParams.set('case',caseId);return u.href}
  function applicantUrl(){if(!applicantBase)return '';const u=new URL(applicantBase);if(validCase)u.searchParams.set('case',caseId);return u.href}
  function bind(selector,url){const el=document.querySelector(selector);if(!el)return; if(!url){el.removeAttribute('href');el.classList.add('disabled-link');el.setAttribute('aria-disabled','true');el.title='Pautan Apps Script belum ditetapkan';return}el.href=url;el.rel='noreferrer noopener';el.referrerPolicy='no-referrer'}
  bind('#staffPrimary',staffUrl());bind('#staffLink',staffUrl());bind('#applicantPrimary',applicantUrl());bind('#applicantLink',applicantUrl());
  if(validCase){const bar=document.querySelector('#caseBar');bar.classList.remove('hidden');const label=document.createElement('strong');label.textContent='Fail diimbas: '+caseId+' · ';const a=document.createElement('a');a.href=staffUrl();a.textContent='Buka rekod melalui login OTP →';a.rel='noreferrer noopener';bar.append(label,a);}
  else if(caseId){const bar=document.querySelector('#caseBar');bar.classList.remove('hidden');bar.textContent='Format rujukan kes tidak sah. Buka portal dan masukkan ID permohonan yang betul.';}
  // Tiada localStorage atau nombor statistik rekaan dalam portal ini.
})();
