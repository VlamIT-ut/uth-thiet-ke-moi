{
const U=window.UTH;if(!U)throw new Error('app.js chưa chạy');
const {$,$$,esc,arr,fields,progs,fname,norm,slug,toast,app}=U;
const page=document.body.dataset.page;

/* cơ sở đào tạo: 5 địa điểm, đúng như chân trang uttest.ut.edu.vn */
const camps=[
 ['Cơ sở 1','Số 2, đường Võ Oanh, P. Thạnh Mỹ Tây, TP.HCM'],
 ['Giảng đường An Khánh','Số 10, Đường số 12, P. An Khánh, TP. Thủ Đức, TP.HCM'],
 ['Giảng đường Quận 12','Số 70, Đường Tô Ký, P. Trung Mỹ Tây, Quận 12, TP.HCM'],
 ['Giảng đường Vũng Tàu','Số 17, Đường 3 tháng 2, P. Phước Thắng, TP. Vũng Tàu'],
 ['Cơ sở 2, Đồng Nai','Xã Bình An, Huyện Long Thành, Tỉnh Đồng Nai',1]];
if($('#camp'))$('#camp').innerHTML=camps.map(([n,a,pr],i)=>`<li${pr?' class="pr"':''}><span class="cn">${String(i+1).padStart(2,'0')}</span><div><b>${n}</b><span>${a}</span><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a)}" target="_blank" rel="noopener">Xem bản đồ ↗</a></div></li>`).join('');

/* đánh dấu mục đang xem trong thanh mục con và cột trái */
const spy=$$('.subnav a, .side a[href^="#"]');
if(spy.length){
 const ids=[...new Set(spy.map(a=>a.getAttribute('href')))].filter(h=>h.length>1&&$(h));
 const upd=()=>{
  let cur=ids[0];
  ids.forEach(h=>{if($(h).getBoundingClientRect().top<200)cur=h});
  spy.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===cur));
  const on=$('.subnav a.on');if(on){const w=on.parentElement;const l=on.offsetLeft-16;if(l<w.scrollLeft||on.offsetLeft+on.offsetWidth>w.scrollLeft+w.clientWidth)w.scrollTo({left:l,behavior:'smooth'})}
 };
 addEventListener('scroll',upd,{passive:true});app.addEventListener('scroll',upd,{passive:true});upd();
}

/* tuyển sinh: bảng ngành và ô chọn ngành */
if(page==='tuyen-sinh'){
 const rows=$('#tsrows');
 const draw=()=>{const k=norm($('#tsq').value.trim());
  const ls=progs.filter(p=>!k||norm(p.n).includes(k)||norm(fname(p.f)).includes(k));
  rows.className=ls.length?'groups':'';
  rows.innerHTML=ls.length?fields.filter(f=>ls.some(p=>p.f===f.id)).map(f=>`<div class="grp"><h3>${esc(f.n)}</h3>${ls.filter(p=>p.f===f.id).map(p=>`<a href="nganh.html#${slug(p.n)}">${esc(p.n)}${arr}</a>`).join('')}</div>`).join(''):`<p class="empty">Không có ngành khớp. Gọi 028 3512 8986 để được tư vấn.</p>`};
 $('#tsq').addEventListener('input',draw);draw();
 $('#f-nganh').insertAdjacentHTML('beforeend',fields.map(f=>`<optgroup label="${esc(f.n)}">${progs.filter(p=>p.f===f.id).map(p=>`<option>${esc(p.n)}</option>`).join('')}</optgroup>`).join(''));
}

/* danh sách ngành */
if(page==='nganh'&&$('#nlist')){
 let cur='all';
 $('#nchips').innerHTML=[{id:'all',n:'Tất cả'},...fields.map(f=>({id:f.id,n:f.k}))].map(t=>`<button type="button" data-f="${t.id}" aria-pressed="${t.id==='all'}">${esc(t.n)}</button>`).join('');
 const draw=()=>{
  const k=norm($('#nq').value.trim());
  const ls=progs.filter(p=>(cur==='all'||p.f===cur)&&(!k||norm(p.n).includes(k)||norm(fname(p.f)).includes(k)));
  const L=$('#nlist');
  if(!ls.length){L.className='';L.innerHTML=`<p class="empty">Chưa thấy ngành khớp với “${esc($('#nq').value)}”. Thử từ khóa khác hoặc gọi 028 3512 8986.</p>`;return}
  if(cur==='all'&&!k){L.className='frows';L.innerHTML=fields.map((f,i)=>`<div class="frow"><div class="fh"><span>${String(i+1).padStart(2,'0')}</span><h3><button type="button" data-f="${f.id}">${esc(f.n)}</button></h3><p>${esc(f.s)}</p></div><div class="fl">${progs.filter(p=>p.f===f.id).map(p=>`<a href="nganh.html#${slug(p.n)}">${esc(p.n)}${arr}</a>`).join('')}</div></div>`).join('');return}
  L.className='pgrid';
  L.innerHTML=ls.map(p=>`<a class="prog" href="nganh.html#${slug(p.n)}"><span style="margin:0"><b>${esc(p.n)}</b>${cur==='all'?`<span>${esc(fname(p.f))}</span>`:''}</span>${arr}</a>`).join('');
 };
 const setF=id=>{cur=id;$$('#nchips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===id));draw()};
 $('#nchips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setF(b.dataset.f)});
 $('#nlist').addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b)setF(b.dataset.f)});
 $('#nq').addEventListener('input',draw);
 draw();
}

/* trang một ngành */
if($('#pd-name')){
 const show=()=>{
  const s=location.hash.slice(1);
  const p=progs.find(x=>slug(x.n)===s)||progs.find(x=>x.n==='Kỹ thuật thiết kế vi mạch và AI');
  $('#pd-name').textContent=p.n;$('#pd-crumb').textContent=p.n;
  $('#pd-field').textContent=fname(p.f);$('#pd-field2').textContent=fname(p.f);
  document.title=p.n+', Trường Đại học Giao thông vận tải TP.HCM';
  $('#pd-rel').innerHTML=progs.filter(x=>x.f===p.f&&x!==p).map(x=>`<a href="nganh.html#${slug(x.n)}">${esc(x.n)}${arr}</a>`).join('')||'<p class="empty">Lĩnh vực này hiện có một ngành.</p>';
 };
 addEventListener('hashchange',()=>{show();U.go('top')});show();
}

/* tin tức (tiêu đề thật từ trang hiện tại) */
const news=[
 {c:'Hợp tác',t:'UTH thiết lập quan hệ đối tác chiến lược với Trường Đại học Giao thông vận tải Liên bang Nga',img:'ky-tuc-xa'},
 {c:'Nghiên cứu',t:'UTH khép lại hành trình Euréka 2026 với giải Ba',img:'clb'},
 {c:'Hợp tác',t:'UTH thúc đẩy hợp tác ba nhà để hỗ trợ doanh nghiệp chuyển đổi số'},
 {c:'Sự kiện',t:'UTH đăng cai ICEOE 2026, kết nối nghiên cứu quốc tế',img:'thu-vien'},
 {c:'Tin tức',t:'Đường sắt tốc độ cao: gỡ nút thắt nguồn nhân lực',p:'Đây là công trình trọng điểm quốc gia, mang ý nghĩa xương sống đối với phát triển kinh tế, xã hội trong nhiều thập niên.'},
 {c:'Tin tức',t:'UTH, hạt nhân trong chiến lược đào tạo nguồn nhân lực đường sắt của Việt Nam'},
 {c:'Hợp tác',t:'Sinh viên UTH hoàn thành học kỳ doanh nghiệp tại CRRC Chu Châu, Trung Quốc'},
 {c:'Sự kiện',t:'Khánh thành phòng mô phỏng đường sắt tốc độ cao'},
 {c:'Sự kiện',t:'Vinh danh tân giáo sư, phó giáo sư năm 2025'},
 {c:'Thông báo',t:'Đăng ký tham gia Lễ vinh danh tân tiến sĩ, thạc sĩ, kỹ sư và cử nhân năm 2026',k:'Tốt nghiệp'},
 {c:'Thông báo',t:'Mời viết bài cho Hội thảo Khoa học và Công nghệ Giao thông vận tải CTST 2027',k:'Khoa học'},
 {c:'Thông báo',t:'Lựa chọn tổ chức hành nghề đấu giá tài sản',k:'Hành chính'},
 {c:'Thông báo',t:'Thư cảm ơn nhân kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11/2026',k:'Nhà trường'}];
if($('#tgrid')){
 const cats=['Tất cả','Tin tức','Sự kiện','Hợp tác','Nghiên cứu','Thông báo'];
 const hk={'#su-kien':'Sự kiện','#thong-bao':'Thông báo'};
 let cur=hk[location.hash]||'Tất cả';
 $('#tchips').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cur}">${c}</button>`).join('');
 const card=n=>n.c==='Thông báo'?`<a class="nc2 tb" href="#" data-soon><span class="cat">Thông báo, ${esc(n.k.toLowerCase())}</span><h3>${esc(n.t)}</h3><span class="go">Xem văn bản</span></a>`:`<a class="nc2${n.img?'':' tx'}" href="bai-viet.html">${n.img?`<span class="ph2"><img src="assets/img/${n.img}.jpg" alt="" loading="lazy"></span>`:''}<span class="cat">${esc(n.c)}</span><h3>${esc(n.t)}</h3>${n.p?`<p>${esc(n.p)}</p>`:''}</a>`;
 const draw=()=>{
  const ls=news.filter(n=>cur==='Tất cả'||n.c===cur);
  const lead=ls.find(n=>n.img);
  if(lead&&cur!=='Thông báo'){$('#tlead').innerHTML=`<a class="lead-n" href="bai-viet.html"><img class="nimg" src="assets/img/${lead.img}.jpg" alt=""><span class="cat">${esc(lead.c)}</span><h3>${esc(lead.t)}</h3>${lead.p?`<p>${esc(lead.p)}</p>`:''}<span class="more">Đọc bài viết ${arr}</span></a>`;$('#tgrid').innerHTML=ls.filter(n=>n!==lead).map(card).join('')}
  else{$('#tlead').innerHTML='';$('#tgrid').innerHTML=ls.length?ls.map(card).join(''):'<p class="empty">Chưa có tin trong chuyên mục này.</p>'}
 };
 $('#tchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.textContent;$$('#tchips button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
 draw();
}
if($('#arel')){
 $('#arel').innerHTML=news.filter(n=>n.c!=='Thông báo'&&!n.t.startsWith('Đường sắt tốc độ cao')).slice(4,8).map(n=>`<a class="ni" href="bai-viet.html" style="padding:14px 0"><span class="cat">${esc(n.c)}</span><h3 style="font-size:16px">${esc(n.t)}</h3></a>`).join('');
 $('#copy-link').addEventListener('click',()=>{const ok=()=>toast('Đã sao chép liên kết bài viết.');try{navigator.clipboard.writeText(location.href).then(ok,()=>toast('Chưa sao chép được, hãy chép địa chỉ trên thanh trình duyệt.'))}catch(e){toast('Trình duyệt chưa cho sao chép.')}});
}

/* chặng đường: nút lùi, tiếp */
if($('#yr')){const y=$('#yr');$$('[data-y]').forEach(b=>b.addEventListener('click',()=>y.scrollBy({left:+b.dataset.y*y.clientWidth*.7,behavior:'smooth'})))}
/* bài viết: thanh tiến độ đọc */
if($('#rprog')){const r=$('#rprog'),a=$('.art article');const up=()=>{const b=a.getBoundingClientRect();const k=Math.min(1,Math.max(0,(innerHeight-b.top)/(b.height+innerHeight*.2)));r.style.width=(k*100)+'%'};addEventListener('scroll',up,{passive:true});app.addEventListener('scroll',up,{passive:true});up()}
}
