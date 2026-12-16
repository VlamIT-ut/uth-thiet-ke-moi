{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr='<svg class="ic"><use href="#i-arr"/></svg>';
const app=$('#app');

/* lĩnh vực và ngành (lấy từ trang hiện tại) */
const fields=[
 {id:'hh',k:'Hàng hải',n:'Hàng hải và đường thủy',s:'Tàu thủy, công trình thủy'},
 {id:'ck',k:'Ô tô và cơ khí',n:'Ô tô, cơ khí và hàng không',s:'Ô tô, cơ khí, tự động'},
 {id:'dt',k:'Điện và công nghệ thông tin',n:'Điện, điện tử và công nghệ thông tin',s:'Vi mạch, mạng, tự động hóa'},
 {id:'xd',k:'Xây dựng',n:'Xây dựng và công trình giao thông',s:'Cầu đường, môi trường'},
 {id:'vt',k:'Vận tải và logistics',n:'Vận tải và logistics',s:'Chuỗi cung ứng, kinh tế'},
 {id:'nn',k:'Ngôn ngữ',n:'Ngôn ngữ',s:'Ngôn ngữ Anh'}];
const progs=[
 ['Khoa học hàng hải','hh'],['Kỹ thuật tàu thủy','hh'],['Tàu thủy công trình','hh'],['Kỹ thuật xây dựng công trình thủy','hh'],
 ['Kỹ thuật ô tô','ck'],['Công nghệ kỹ thuật ô tô','ck'],['Cơ điện tử ô tô','ck'],['Kỹ thuật cơ khí','ck'],['Công nghệ kỹ thuật cơ khí','ck'],['Cơ khí tự động','ck'],['Kỹ thuật cơ khí hàng không','ck'],
 ['Công nghệ thông tin','dt'],['Kỹ thuật thiết kế vi mạch và AI','dt'],['Mạng máy tính và truyền thông dữ liệu','dt'],['Kỹ thuật điện','dt'],['Điện công nghiệp','dt'],['Điện tử viễn thông','dt'],['Điều khiển và tự động hóa','dt'],
 ['Kỹ thuật xây dựng','xd'],['Kỹ thuật xây dựng công trình giao thông','xd'],['Kinh tế xây dựng','xd'],['Kỹ thuật môi trường','xd'],
 ['Logistics và quản lý chuỗi cung ứng','vt'],['Smart Logistics','vt'],['Khai thác vận tải','vt'],['Kinh tế vận tải','vt'],
 ['Ngôn ngữ Anh','nn']].map(([n,f])=>({n,f}));
const fname=id=>fields.find(x=>x.id===id).n;
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();

const matchP=v=>{const k=norm(v.trim());if(!k)return[];return progs.filter(p=>norm(p.n).includes(k)||norm(fname(p.f)).includes(k))};
/* menu chính */
const menu=[
 {n:'Giới thiệu',c:2,g:[['Về trường',['Tổng quan','Lịch sử hình thành','Sứ mệnh và tầm nhìn','Triết lý giáo dục và giá trị cốt lõi']],['Tổ chức',['Chức năng và nhiệm vụ','Cơ cấu tổ chức','Hội đồng trường','Ban giám hiệu','Cơ sở vật chất']]]},
 {n:'Tuyển sinh',c:2,g:[['Đại học',['Tuyển sinh 2026','Phương thức xét tuyển','Học phí và học bổng','Hỏi đáp tuyển sinh']],['Sau đại học và liên kết',['Thạc sĩ và tiến sĩ','Chương trình liên kết quốc tế']]]},
 {n:'Đào tạo',c:2,g:[['Chương trình',['Ngành học','Chương trình chất lượng cao','Đào tạo sau đại học']],['Sinh viên',['Lịch đào tạo|https://portal.ut.edu.vn','E-Learning|https://courses.ut.edu.vn','Học bổng|https://hocbong.ut.edu.vn']]]},
 {n:'Nghiên cứu',c:2,g:[['Khoa học và công nghệ',['Đề tài và dự án','Hội thảo khoa học','Phòng thí nghiệm']],['Xuất bản',['Tạp chí Khoa học Giao thông vận tải|https://jtst.ut.edu.vn']]]},
 {n:'Hợp tác',c:2,g:[['Quốc tế',['Đối tác quốc tế','Trao đổi sinh viên','Chương trình liên kết']],['Doanh nghiệp',['Thực tập và tuyển dụng','Đặt hàng đào tạo']]]},
 {n:'Đơn vị',c:2,g:[['Viện và trung tâm',['Viện Công nghệ thông tin và Điện tử','Viện Cơ khí','Viện Hàng hải','Viện Đường sắt tốc độ cao']],['',['Viện Kinh tế và Phát triển giao thông vận tải','Viện Ngôn ngữ và Khoa học xã hội','Trung tâm Logistics','Viện Đào tạo sau đại học']]]},
 {n:'Tin tức',c:1,g:[['',['Tin tức','Sự kiện','Thông báo','Liên hệ']]]}];
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const P={'Tổng quan':'gioi-thieu.html','Lịch sử hình thành':'gioi-thieu.html#chang-duong','Cơ sở vật chất':'gioi-thieu.html#co-so','Tuyển sinh 2026':'tuyen-sinh.html','Phương thức xét tuyển':'tuyen-sinh.html#phuong-thuc','Học phí và học bổng':'tuyen-sinh.html#hoc-phi','Hỏi đáp tuyển sinh':'tuyen-sinh.html#hoi-dap','Ngành học':'nganh-hoc.html','Tin tức':'tin-tuc.html','Sự kiện':'tin-tuc.html#su-kien','Thông báo':'tin-tuc.html#thong-bao','Liên hệ':'lien-he.html','Đối tác quốc tế':'index.html#doi-tac'};
['Viện Công nghệ thông tin và Điện tử','Viện Cơ khí','Viện Hàng hải','Viện Đường sắt tốc độ cao','Viện Kinh tế và Phát triển giao thông vận tải','Viện Ngôn ngữ và Khoa học xã hội','Trung tâm Logistics','Viện Đào tạo sau đại học'].forEach(n=>P[n]='gioi-thieu.html#don-vi');
const link=t=>{const [n,u]=t.split('|');if(u)return `<a class="ext" href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`;return P[n]?`<a href="${P[n]}">${esc(n)}</a>`:`<a href="#" data-soon>${esc(n)}</a>`};
$('#mainnav').innerHTML=menu.map((m,i)=>`<div class="mi"><button type="button" aria-expanded="false" aria-controls="mg${i}">${m.n}<svg class="ic"><use href="#i-down"/></svg></button><div class="mega" id="mg${i}" style="--c:${m.c}">${m.g.map(([h,ls])=>`<div>${h?`<h4>${h}</h4>`:'<h4>&nbsp;</h4>'}${ls.map(link).join('')}</div>`).join('')}</div></div>`).join('');
$('#mnav').innerHTML=menu.map(m=>`<details><summary>${m.n}<svg class="ic"><use href="#i-down"/></svg></summary>${m.g.flatMap(g=>g[1]).map(link).join('')}</details>`).join('');
const closeMenus=except=>$$('.mi').forEach(x=>{if(x!==except){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')}});
$$('.mi').forEach(mi=>{
 const b=mi.firstElementChild;let t;
 b.addEventListener('click',()=>{const o=!mi.classList.contains('open');closeMenus(mi);mi.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 mi.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){clearTimeout(t);closeMenus(mi);mi.classList.add('open');b.setAttribute('aria-expanded','true')}});
 mi.addEventListener('mouseleave',()=>{t=setTimeout(()=>{mi.classList.remove('open');b.setAttribute('aria-expanded','false')},180)});
});
document.addEventListener('click',e=>{if(!e.target.closest('.mi'))closeMenus()});

if($('#stops')){
/* tuyến lĩnh vực */
$('#stops').innerHTML=fields.map(f=>`<li><a href="#nganh-hoc" data-field="${f.id}">${f.n}<small>${f.s}</small></a></li>`).join('');

/* ngành */
let cur='all';
const tabs=[{id:'all',n:'Tất cả'},...fields.map(f=>({id:f.id,n:f.k}))];
$('#tabs').innerHTML=tabs.map(t=>`<button type="button" role="tab" data-tab="${t.id}" aria-selected="${t.id==='all'}">${t.n}</button>`).join('');
const drawProgs=(hl)=>{
 const P=$('#progs');
 if(cur==='all'){P.className='groups';P.innerHTML=fields.map(f=>`<div class="grp"><h3><button type="button" data-tab="${f.id}">${f.n}</button></h3>${progs.filter(p=>p.f===f.id).map(p=>`<a href="nganh.html#${slug(p.n)}">${esc(p.n)}${arr}</a>`).join('')}</div>`).join('');return}
 P.className='progs';
 P.innerHTML=progs.filter(p=>p.f===cur).map(p=>`<a class="prog${hl&&p.n===hl?' hl':''}" href="nganh.html#${slug(p.n)}"><b>${esc(p.n)}</b>${arr}</a>`).join('');
};
const setTab=(id,hl)=>{cur=id;$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===id));$$('.stops a').forEach(a=>a.classList.toggle('on',a.dataset.field===id));drawProgs(hl)};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.tab)});
$('#progs').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)setTab(b.dataset.tab)});
$('#stops').addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();setTab(a.dataset.field);go('#nganh-hoc')}});
drawProgs();

/* ô tìm ngành */
const q=$('#q'),sug=$('#sug');let act=-1;
const match=v=>{const k=norm(v.trim());if(!k)return[];return progs.filter(p=>norm(p.n).includes(k)||norm(fname(p.f)).includes(k))};
const showSug=()=>{
 const v=q.value,ls=match(v);act=-1;
 if(!v.trim()){sug.classList.remove('on');return}
 sug.innerHTML=ls.length?ls.slice(0,8).map(p=>`<a href="nganh.html#${slug(p.n)}" role="option" data-p="${esc(p.n)}" data-f="${p.f}">${esc(p.n)}<span>${esc(fname(p.f))}</span></a>`).join(''):`<p>Chưa thấy ngành khớp với “${esc(v)}”. Anh chị có thể gọi 028 3512 8986 để được tư vấn.</p>`;
 sug.classList.add('on');
};
const pick=a=>{q.value=a.dataset.p;sug.classList.remove('on');setTab(a.dataset.f,a.dataset.p);go('#nganh-hoc')};
q.addEventListener('input',showSug);
q.addEventListener('focus',showSug);
q.addEventListener('keydown',e=>{
 const it=$$('#sug a');
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!it.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach((a,i)=>a.classList.toggle('act',i===act))}
 else if(e.key==='Enter'){e.preventDefault();const a=it[act>=0?act:0];if(a)pick(a)}
 else if(e.key==='Escape')sug.classList.remove('on');
});
sug.addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();pick(a)}});
$('#qgo').addEventListener('click',()=>{const a=$('#sug a');if(a)pick(a);else{showSug();q.focus()}});
$$('.pop button').forEach(b=>b.addEventListener('click',()=>{q.value=b.dataset.q;q.focus();showSug()}));
document.addEventListener('click',e=>{if(!e.target.closest('.finder'))sug.classList.remove('on')});

/* lối đi theo người dùng */
const paths=[
 {n:'Thí sinh và phụ huynh',l:['Đại học chính quy|#tuyen-sinh','Thạc sĩ và tiến sĩ','Đào tạo từ xa','Liên thông và văn bằng 2','Chương trình liên kết quốc tế|https://iec.ut.edu.vn']},
 {n:'Sinh viên',l:['Thông báo|#thong-bao','Cổng sinh viên|https://portal.ut.edu.vn','E-Learning|https://courses.ut.edu.vn','Học bổng|https://hocbong.ut.edu.vn','Quy chế và quy định|#cong-khai']},
 {n:'Doanh nghiệp',l:['Tuyển dụng sinh viên','Thực tập và học kỳ doanh nghiệp','Đặt hàng đào tạo','Hợp tác nghiên cứu','Phòng thí nghiệm']},
 {n:'Cựu sinh viên',l:['Kết nối cựu sinh viên','Xác minh văn bằng','Học thạc sĩ và tiến sĩ','Tạp chí Khoa học|https://jtst.ut.edu.vn','Đóng góp học bổng']}];
const plink=t=>{const [n,u]=t.split('|');const ext=u&&u.startsWith('http');return `<a href="${u||'#'}"${ext?' target="_blank" rel="noopener"':''}${u?'':' data-soon'}>${esc(n)}${ext?'<span aria-hidden="true" style="color:var(--mut)">↗</span>':arr}</a>`};
$('#paths').innerHTML=paths.map((p,i)=>`<div class="path${i?'':' on'}" role="tabpanel" id="pp${i}"><h3>${p.n}</h3>${p.l.map(plink).join('')}</div>`).join('');
$('#ptabs').innerHTML=paths.map((p,i)=>`<button type="button" role="tab" aria-selected="${!i}" aria-controls="pp${i}" data-pi="${i}">${p.n}</button>`).join('');
const setPath=i=>{$$('.path').forEach((p,j)=>p.classList.toggle('on',j==i));$$('#ptabs button').forEach((b,j)=>b.setAttribute('aria-selected',j==i))};
$('#ptabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setPath(b.dataset.pi)});
$$('[data-path]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();setPath(a.dataset.path);go('#loi-di')}));
try{const sp=sessionStorage.getItem('uth-path');if(sp){setPath(sp);sessionStorage.setItem('uth-path','')}}catch(e){}

/* đời sống sinh viên (ảnh thật từ trang hiện tại) */
const life=[
 ['thu-vien.jpg','Thư viện','Chỗ đọc, máy tính tra cứu và kho sách mở.'],
 ['mo-phong.jpg','Phòng mô phỏng buồng lái tàu','Sinh viên hàng hải thực hành điều khiển tàu trên mô phỏng.'],
 ['the-thao.jpg','Sân bóng đá','Sân cỏ nhân tạo cho các trận bóng đá của sinh viên.'],
 ['ky-tuc-xa.jpg','Ký túc xá','Nơi ở cho sinh viên trong thời gian học.'],
 ['toa-nha.jpg','Câu lạc bộ sinh viên','Câu lạc bộ học thuật, tình nguyện và kỹ năng.']];
$('#strip').innerHTML=life.map(([f,h,p])=>`<figure class="card"><img src="assets/img/${f}" alt="${esc(h)}"><h3>${h}</h3><p>${p}</p></figure>`).join('');
$$('[data-strip]').forEach(b=>b.addEventListener('click',()=>{const s=$('#strip');s.scrollBy({left:(s.clientWidth/3+6)*+b.dataset.strip,behavior:'smooth'})}));
$('#strip').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();$(`[data-strip="${e.key==='ArrowRight'?1:-1}"]`).click()}});

/* chặng đường (trang Tổng quan) */
const tl=[['2009','Huân chương Lao động hạng Nhất'],['2013','Huân chương Độc lập hạng Ba'],['2017','Đạt chuẩn chất lượng giáo dục lần 1'],['2019','Thành viên mạng lưới AUN-QA'],['2022','Đạt chuẩn chất lượng giáo dục lần 2']];
$('#tl').innerHTML=tl.map(([y,t])=>`<li><b>${y}</b><span>${t}</span></li>`).join('');

/* đối tác */
const pts=[['Đại học Tongmyong','Hàn Quốc, quản lý cảng và logistics, công nghệ thông tin'],['Đại học Hàng hải và Hải dương Hàn Quốc','Logistics và quản lý chuỗi cung ứng'],['Australian Catholic University','Úc, công nghệ thông tin'],['Hiệp hội các trường đại học hàng hải quốc tế','IAMU'],['Hiệp hội Giáo dục và Huấn luyện hàng hải toàn cầu','Global MET'],['Hiệp hội các trường đại học quốc tế','IAU'],['Diễn đàn các trường đại học hàng hải và thủy sản châu Á','AMFUF'],['Viện Hàn lâm Khoa học Nga','Đối tác nghiên cứu']];
{const one=pts.map(([b,s])=>`<div class="pt"><b>${b}</b><span>${s}</span></div>`).join('');$('#partners').innerHTML=`<div class="ptrack">${one}<div style="display:contents" aria-hidden="true">${one}</div></div>`}

}
if(!$('#paths'))$$('[data-path]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('uth-path',a.dataset.path)}catch(e){}}));
const page=document.body.dataset.page;
$$('.tabbar a[data-tab-page]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.tabPage===page));
/* tìm kiếm chung */
const pages=['Tuyển sinh 2026|tuyen-sinh.html','Ngành học|nganh-hoc.html','Tin tức và sự kiện|tin-tuc.html','Giới thiệu|gioi-thieu.html','Liên hệ|lien-he.html','Cổng sinh viên|https://portal.ut.edu.vn','E-Learning|https://courses.ut.edu.vn','Học bổng|https://hocbong.ut.edu.vn','Tạp chí Khoa học Giao thông vận tải|https://jtst.ut.edu.vn',...menu.flatMap(m=>m.g.flatMap(g=>g[1])).map(n=>n.includes('|')||!P[n]?n:n+'|'+P[n])];
const sres=()=>{const k=norm($('#sq').value.trim());
 const ps=[...new Set(pages)].map(t=>t.split('|')).filter(([n])=>!k||norm(n).includes(k)).slice(0,6).map(([n,u])=>`<a href="${u||'#'}"${u?'':' data-soon'}${u&&u.startsWith('http')?' target="_blank" rel="noopener"':''} data-close="search">${esc(n)}<span>Trang</span></a>`);
 const gs=k?matchP($('#sq').value).slice(0,6).map(p=>`<a href="nganh.html#${slug(p.n)}" data-close="search">${esc(p.n)}<span>Ngành học</span></a>`):[];
 $('#sres').innerHTML=[...gs,...ps].join('')||'<p class="note">Không có kết quả.</p>'};
$('#sq').addEventListener('input',sres);

/* mở, đóng */
const open=w=>{
 if(w==='search'){$('#ov').classList.add('on');$('#sq').value='';sres();setTimeout(()=>$('#sq').focus(),30)}
 if(w==='menu'){const s=$('#sheet');
  if(app.classList.contains('phone')){s.style.position='absolute';s.style.top=app.scrollTop+'px';s.style.height=app.clientHeight+'px';s.style.bottom='auto';app.style.overflow='hidden'}
  else{s.style.position='fixed';s.style.top='0';s.style.height='';s.style.bottom='0'}
  s.classList.add('on');s.querySelector('button').focus()}
};
const close=w=>{if(w==='search')$('#ov').classList.remove('on');if(w==='menu'){$('#sheet').classList.remove('on');app.style.overflow=''}};
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();open(o.dataset.open);return}
 const c=e.target.closest('[data-close]');if(c){close(c.dataset.close)}
 const s=e.target.closest('[data-soon]');if(s){e.preventDefault();toast('Trang này chưa có trong bản thiết kế đề xuất.')}
 const h=e.target.closest('a[href^="#"]');if(h&&!s&&!o&&h.getAttribute('href').length>1&&!h.dataset.p&&!h.dataset.field&&!h.dataset.path){e.preventDefault();close('menu');go(h.getAttribute('href'))}
 else if(h&&h.getAttribute('href')==='#'&&!s&&!o){e.preventDefault();go('top')}
});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')close('search')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close('search');close('menu');closeMenus()}});

/* cuộn tới khối, chạy được cả trong khung điện thoại */
function go(sel){
 const ph=app.classList.contains('phone');
 if(sel==='top'){ph?app.scrollTo({top:0,behavior:'smooth'}):window.scrollTo({top:0,behavior:'smooth'});return}
 const el=$(sel);if(!el)return;
 if(ph){app.scrollTo({top:el.offsetTop-60,behavior:'smooth'})}
 else{window.scrollTo({top:el.getBoundingClientRect().top+scrollY-130,behavior:'smooth'})}
 }
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}

try{localStorage.removeItem('uth-view')}catch(e){}
window.UTH={$,$$,esc,arr,fields,progs,fname,norm,slug,matchP,toast,go,app};
addEventListener('load',()=>{const h=location.hash;if(h.length>1&&/^#[a-z0-9-]+$/.test(h)&&$(h))setTimeout(()=>go(h),60)});
$$('form[data-proto]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;toast('Đây là bản thiết kế, biểu mẫu chưa gửi đi.')}));
}

/* chuyển động nhẹ khi cuộn: nội dung vẫn hiện nếu trình duyệt không hỗ trợ */
(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const els=document.querySelectorAll('.oc,.tbl li,.docs a,.kf div,.qa li,.sec .sh,.path,.fact,.life .card,.progs>*,.tl li,.steps li,.ni,.lead-n,.ask,.blk,.way,.nc,.cal li,.rd li,.w3,.fe,.frow,.modes2 li,.units2 a,.camp li,.ct,.nc2,.qbad li');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 els.forEach((el,i)=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add('rv');el.style.transitionDelay=(i%4)*60+'ms';io.observe(el)});
})();

/* v4: số liệu đếm lên khi cuộn tới */
(function(){
 var bs=document.querySelectorAll('.facts .fact b');
 if(!bs.length||!('IntersectionObserver' in window))return;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 bs.forEach(function(b){
  var t=b.textContent.trim();b.dataset.v=t;
  if(/^\d{4}$/.test(t))return; // năm thành lập giữ nguyên
  var m=t.match(/^([\d.]+)(\+?)$/);if(!m)return;
  var n=parseInt(m[1].replace(/\./g,''),10),suf=m[2];
  var fmt=function(v){return v.toLocaleString('vi-VN')+suf};
  b.textContent=fmt(0);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(!e.isIntersecting)return;io.disconnect();
   var t0=performance.now(),d=1400;
   (function step(now){var k=Math.min(1,(now-t0)/d);k=1-Math.pow(1-k,3);b.textContent=fmt(Math.round(n*k));if(k<1)requestAnimationFrame(step)})(t0);
  })},{threshold:.5});
  io.observe(b);
 });
})();

/* v5: nút Hỏi tuyển sinh hiện khi đã cuộn qua phần đầu trang */
(function(){
 var f=document.querySelector('.fab');if(!f)return;
 var h=document.querySelector('.hero,.pgh');
 var up=function(){var lim=h?h.offsetTop+h.offsetHeight-200:500;f.classList.toggle('show',window.scrollY>lim)};
 window.addEventListener('scroll',up,{passive:true});up();
 document.addEventListener('click',function(e){if(f.open&&!f.contains(e.target))f.open=false});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&f.open){f.open=false;f.querySelector('summary').focus()}});
})();
