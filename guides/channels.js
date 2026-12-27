(function(routes) {
  'use strict';
  // Only approved channel labels. Never forward arbitrary parameters, URLs or visitor IDs.
  const keys=new URLSearchParams(location.search).getAll('via');
  if(keys.length!==1) return;
  for(const a of document.querySelectorAll('a[href^="https://play.google.com/store/apps/details?"]')){
    const u=new URL(a.href);
    const rule=routes.find(row=>row[0]===u.searchParams.get('id'));
    if(!rule||!rule[2].includes(keys[0]))continue;
    const ref=new URLSearchParams(u.searchParams.get('referrer')||'');
    const tags={utm_source:keys[0],utm_campaign:'ev_'+rule[1]+'_dec26',utm_medium:'referral'};
    for(const [k,v] of Object.entries(tags)){u.searchParams.set(k,v);ref.set(k,v)}
    u.searchParams.set('referrer',ref.toString());
    a.href=u.href;
  }
})([["com.elsevane.fbaresolutionaudit","fba",["sellerstack","commercecaffeine","sellershowcase","foronlinesellers","githubcsv"]],["com.elsevane.kitpick","kits",["makerweekly","craftguild","supplychainer","commercecaffeine","githubcsv"]],["com.sku.redirectmapper","sku",["commercecaffeine","ecomlu","migrationpartner","seotoolsdirectory","liquidweekly","githubcsv"]]]);
