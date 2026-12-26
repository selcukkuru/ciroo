(function(){
const P={
 logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
 back:'M19 12H5M12 19l-7-7 7-7',
 edit:'M3 6h13M3 11h13M3 16h7M14 20l6-6-2-2-6 6v2z',
 receipt:'M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4',
 chart:'M6 20V10M12 20V4M18 20v-7',
 spark:'M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z',
 cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
 down:'M6 9l6 6 6-6', right:'M9 6l6 6-6 6',
 share:'M12 3v12M7 8l5-5 5 5M5 14v6h14v-6',
 pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
 book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
 gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C10 5 6 5 6 8s6 1 6 1 6 2 6-1-4-3-6 1',
 print:'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z',
 dots:'M6 12h.01M12 12h.01M18 12h.01'
};
const ic=(n,extra='')=>`<svg class="ic" ${extra} viewBox="0 0 24 24"><path d="${P[n]}" ${n==='dots'?'stroke-width="3.5"':''}/></svg>`;
const fmt=n=>'₺'+Math.round(n).toLocaleString('tr-TR');
const CATS=[['KIRTASİYE','pen'],['KİTAP','book'],['OYUNCAK','gift'],['FOTOKOPİ','print'],['DİĞER','dots']];
const status=`<div class="status"><span>20:14</span><span style="display:flex;gap:6px;align-items:center"><svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#0B2545"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="#0B2545"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#0B2545"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="#0B2545"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="#0B2545" opacity=".5"/><rect x="2" y="2" width="15" height="8" rx="2" fill="#0B2545"/><rect x="22.5" y="4" width="2" height="4" rx="1" fill="#0B2545" opacity=".5"/></svg></span></div>`;
const R={
home(s={}){const t=s.today??4740,w=s.week??21860,p=s.pct??12;return `<div class="scr">${status}
<div class="appbar">Örnek Kırtasiye<span class="r">${ic('logout')}</span></div>
<div class="pad"><div class="welcome">Tekrar hoş geldin, Ayşe</div><div class="date">Cumartesi, 26 Aralık 2026</div>
<div class="today"><div class="lb">BUGÜN</div><div class="v">${fmt(t)}</div><div class="wk"><span>Bu hafta</span><span><b>${fmt(w)}</b><span class="up">▲ ${p}%</span></span></div></div>
<div class="btn" style="margin-top:24px;background:#1671B8">${ic('edit')} CİRO GİRİŞİ</div>
<div class="row2"><div class="btn" style="background:#153F70">${ic('receipt')}KAYITLAR</div><div class="btn" style="background:#0B2545">${ic('chart')}RAPORLAR</div></div>
<div class="btn" style="margin-top:14px;background:#00695C">${ic('spark')} CİROO'YA SOR</div></div></div>`},
entry(s={}){const v=s.vals??[2150,1480,600,320,190];return `<div class="scr">${status}
<div class="appbar left"><span class="l">${ic('back')}</span>CİRO GİRİŞİ</div>
<div class="pad" style="padding-top:4px"><div class="card datecard">${ic('cal','style="color:#153F70"')}<span class="t">Tarih</span><span class="d">26.12.2026</span>${ic('down','style="color:#60758D;width:18px"')}</div>
<div class="sec">GÜNLÜK CİRO GİRİŞİ</div>
${CATS.map((c,i)=>`<div class="card ent"><div class="n">${ic(c[1])}${c[0]}</div><div class="in ${v[i]?'':'z'} ${s.focus===i?'f':''}">${v[i]?Math.round(v[i]).toLocaleString('tr-TR'):'0'}</div><div class="cur">₺</div></div>`).join('')}
<div class="card note"><div class="lb">NOT</div><div class="tx" style="${s.note===''?'color:#71839A':''}">${s.note??'Okul listesi siparişleri yoğundu'}</div></div>
<div class="btn send">GÖNDER</div></div>${s.snack?'<div class="snack">Gönderildi ✓</div>':''}</div>`},
reports(s={}){const vals=s.vals??[71200,46900,14600,9800,5800];const tot=vals.reduce((a,b)=>a+b,0);return `<div class="scr">${status}
<div class="appbar"><span class="l">${ic('back')}</span>RAPORLAR<span class="r">${ic('share')}</span></div>
<div class="pad" style="padding-top:4px"><div class="card drop">TÜM SATIŞLAR ${ic('down','style="color:#153F70;width:18px"')}</div>
<div class="card best"><div class="lb">EN İYİ AY</div><div class="m">Eylül 2026</div><div class="v">${fmt(s.total??tot)}</div>
<div class="grid">${CATS.map((c,i)=>`<div class="tile ${i===4?'c':''}"><div class="t">${ic(c[1])}${c[0]}</div><div class="v">${fmt(vals[i])}</div></div>`).join('')}</div></div>
<div class="card drop" style="margin-top:14px;color:#60758D;font-weight:700;letter-spacing:1px;font-size:14px">AYLIK GENEL BAKIŞ ${ic('down','style="color:#153F70;width:18px"')}</div></div></div>`},
ask(s={}){const qs=["Bugün ne kazandım?","Bu hafta ne kazandım?","Bu ay ne kazandım?","Geçen aya göre trendim nasıl?","En çok satan kategorim hangisi?","En iyi ayım hangisiydi?","Bu yıl toplam ne kazandım?","Geçen haftaya göre bu haftam nasıl?"];
return `<div class="scr">${status}<div class="appbar ask"><span class="l">${ic('back')}</span>Ciroo'ya Sor</div>
<div style="padding:16px">${qs.map((q,i)=>`<div class="card q ${s.sel===i?'sel':''}">${q}${ic('right')}</div>`).join('')}</div></div>`},
answer(s={}){const a=s.text??"Bu hafta (ilk 6 gün) ₺21.860 kazandın, geçen haftanın aynı gün sayısına göre %12 artış.";return `<div class="scr">${status}<div class="appbar ask"><span class="l">${ic('back')}</span>Ciroo'ya Sor</div>
<div style="padding:20px"><div class="qh">Geçen haftaya göre bu haftam nasıl?</div><div class="card ans">${a}</div><div class="btn again">Başka soru sor</div></div></div>`}
};
window.CIROO={render:(n,s)=>R[n](s),fmt,CATS,ic};
})();
