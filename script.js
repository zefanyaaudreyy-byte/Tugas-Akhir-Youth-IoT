/* ====== DATA (edit sesuai kebutuhan) ====== */
const roles=["Electrical Engineering","TeamWork","Problem Solver"];
const skills=[
  {n:"HTML & CSS",v:20,c:"web"},{n:"JavaScript",v:20,c:"web"},
  {n:"Git & GitHub",v:50,c:"tools"},{n:"Excel",v:45,c:"tools"},
  {n:"Canva",v:90,c:"tools"},{n:"Figma",v:75,c:"tools"},
  {n:"Komunikasi",v:90,c:"soft"},{n:"Kerja tim",v:90,c:"soft"}
];
const projects=[
  {t:"Tutor Bimbel Kalkulus",d:"Membantu mempersiapkan UTS maupun UAS untuk angkatan 2026",tags:["Komunikasi"],bg:"#3350FF"},
  {t:"Gelora Muda Internship",d:"Ikut kegiatan magang pada BEM UPN Veteran Jakarta di Departemen Pengembangan Karier",tags:["Komunikasi","Teamwork"],bg:"#0E8F6B"},
  {t:"Asisten Laboratorium Pengukuran Besaran Listrik",d:"Membantu dan membimbing angkatan 2026 dalam menjalankan praktikum",tags:["Komunikasi","Teamwork"],bg:"#D9501E"}
];
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];

/* tema gelap/terang */
const root=document.documentElement,tbtn=$("#theme");
function setTheme(t){root.dataset.theme=t;tbtn.textContent=t==="dark"?"☀️":"🌙";try{localStorage.setItem("theme",t)}catch(e){}}
let saved;try{saved=localStorage.getItem("theme")}catch(e){}
setTheme(saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
tbtn.onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark");

/* menu mobile */
$("#menuBtn").onclick=()=>$("#links").classList.toggle("open");
$$("#links a").forEach(a=>a.onclick=()=>$("#links").classList.remove("open"));

/* efek mengetik */
let ri=0,ci=0,del=false;
(function type(){
  const w=roles[ri];ci+=del?-1:1;
  $("#role").textContent=w.slice(0,ci);
  let s=del?45:90;
  if(!del&&ci===w.length){del=true;s=1400}
  else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;s=300}
  setTimeout(type,s);
})();

/* kartu identitas 3D mengikuti kursor */
const card=$("#idCard");
card.parentElement.addEventListener("mousemove",e=>{
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  card.style.transform=`rotateY(${(x-.5)*16}deg) rotateX(${(.5-y)*16}deg)`;
  card.style.setProperty("--mx",x*100+"%");card.style.setProperty("--my",y*100+"%");
});
card.parentElement.addEventListener("mouseleave",()=>card.style.transform="");

/* render skill */
$("#skills").innerHTML=skills.map(s=>`<div class="skill rv" data-c="${s.c}"><div class="skill-top"><span>${s.n}</span><em>${s.v}%</em></div><div class="bar"><i data-w="${s.v}"></i></div></div>`).join("");
$$(".tab").forEach(b=>b.onclick=()=>{
  $$(".tab").forEach(x=>x.classList.remove("on"));b.classList.add("on");
  $$(".skill").forEach(s=>s.classList.toggle("hide",b.dataset.f!=="all"&&s.dataset.c!==b.dataset.f));
  animateBars();
});
function animateBars(){$$(".skill:not(.hide) .bar i").forEach(i=>{i.style.width="0";requestAnimationFrame(()=>requestAnimationFrame(()=>i.style.width=i.dataset.w+"%"))})}

/* render proyek + modal */
$("#projects").innerHTML=projects.map((p,i)=>`<button class="card rv" data-i="${i}"><div class="thumb" style="background:${p.bg}">${p.t[0]}</div><div class="body"><h3>${p.t}</h3><p>${p.d.slice(0,70)}...</p>${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div></button>`).join("");
const modal=$("#modal");
$$(".card").forEach(c=>c.onclick=()=>{
  const p=projects[c.dataset.i];
  $("#mTitle").textContent=p.t;$("#mDesc").textContent=p.d;
  $("#mTags").innerHTML=p.tags.map(t=>`<span class="tag">${t}</span>`).join("");
  modal.classList.add("open");$("#mClose").focus();
});
const closeM=()=>modal.classList.remove("open");
$("#mClose").onclick=closeM;modal.onclick=e=>{if(e.target===modal)closeM()};
addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});

/* animasi saat scroll: reveal, bar skill, hitung angka */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add("in");io.unobserve(e.target);
  if(e.target.id==="skills"||e.target.classList.contains("skill"))animateBars();
  $$("[data-count]",e.target).forEach(counter);
}),{threshold:.2});
$$(".rv,#skills").forEach(el=>io.observe(el));
function counter(el){
  const end=+el.dataset.count;let n=0;
  const t=setInterval(()=>{n++;el.textContent=n+"+";if(n>=end)clearInterval(t)},900/end);
}

/* progress bar + menu aktif */
const secs=$$("main section"),navA=$$("#links a");
addEventListener("scroll",()=>{
  const h=document.documentElement;
  $("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100+"%";
  let cur="home";secs.forEach(s=>{if(scrollY>=s.offsetTop-140)cur=s.id});
  navA.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
},{passive:true});

/* validasi form */
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3000)}
$("#form").addEventListener("submit",e=>{
  e.preventDefault();
  const f=[["#fn",v=>v.trim().length>=3,"Nama minimal 3 karakter."],
           ["#fe",v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),"Format email belum benar."],
           ["#fm",v=>v.trim().length>=10,"Pesan minimal 10 karakter."]];
  let ok=true;
  f.forEach(([s,fn,msg])=>{const i=$(s),er=i.parentElement.querySelector(".err");const good=fn(i.value);er.textContent=good?"":msg;if(!good)ok=false});
  if(ok){toast("Pesan terkirim. Terima kasih!");e.target.reset()}
});
$("#yr").textContent=new Date().getFullYear();
