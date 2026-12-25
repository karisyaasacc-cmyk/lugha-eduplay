const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop');
const mix=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function say(t){speechSynthesis.cancel();if(AUDIO[t])return new Audio(AUDIO[t]).play();const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.rate=.75;speechSynthesis.speak(u)}
const card=(ar,sub,pic='',spoken=ar)=>`<button class="card" data-say="${spoken}"><div class="pic">${pic}</div><span class="ar">${ar}</span>${sub}<br>🔊</button>`;
const grid=h=>`<div class="grid">${h}</div>`;
const nav=(to,t)=>`<a class="btn" href="#${to}">${t}</a>`;
const table=(head,body)=>`<div class="panel scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${body.map(r=>`<tr>${r.map(c=>`<td data-say="${c}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
function modal(h){pop.innerHTML=h;pop.showModal()}
// potongan gambar yang digerakkan: [x%,y%,rx%,ry%]
const PARTS={utama:[[13,14,7,13],[21,57,13,31],[7,76,8,13],[83,61,12,30],[90,83,11,13],[90,14,11,13]],
pemula:[[8,12,8,13],[21,50,13,36],[7,77,8,16],[84,64,13,30],[6,36,4,7],[42,28,4,7],[76,21,4,7],[71,46,4,8]],
menengah:[[9,12,10,13],[22,55,14,34],[6,77,8,14],[83,60,12,29],[93,81,9,18],[65,14,15,11]],
lanjutan:[[12,15,10,16],[8,73,10,18],[22,57,13,34],[69,45,9,23],[83,60,12,31],[94,81,7,16],[90,13,8,13]]};
function scene(n){const b=$('#bg'),img=`url(assets/${n}.jpg)`;b.style.backgroundImage=img;
let h=`<div class="full" style="background-image:${img}"></div>`;
(PARTS[n]||[]).forEach(([x,y,a,c],i)=>{const m=`radial-gradient(ellipse ${a}% ${c}% at ${x}% ${y}%,#000 65%,transparent 100%)`;h+=`<div class="full part" style="background-image:${img};-webkit-mask-image:${m};mask-image:${m};transform-origin:${x}% ${y}%;animation-delay:-${i*.7}s"></div>`});
if(n=='utama'||n=='pemula')for(let i=0;i<14;i++)h+=`<span class="fly" style="left:${25+Math.random()*50}%;top:${15+Math.random()*65}%;animation-delay:-${i*.6}s"></span>`;
b.innerHTML=`<div class="scene">${h}</div>`}
const kids=`<div class="kids"><img src="assets/boy.webp" alt="Anak laki-laki penjelajah"><img src="assets/girl.webp" alt="Anak perempuan penjelajah"></div>`;
function choose(title,list){return `<h2>${title}</h2><div>${list.map(([to,t])=>nav(to,t)).join('')}</div>`}

function quiz(items){let i=0,score=0;const draw=()=>{const bar=`<div class="bar"><i style="width:${i*10}%"></i></div>`;
if(i==10){$('#q').innerHTML=bar+`<span class="ar">مُمْتَازٌ!</span><h2>Skor: ${score}/100</h2><br><button id="again">Ulangi</button>`;$('#again').onclick=()=>quiz(items);return}
const [q,ans,opts]=items[i];$('#q').innerHTML=bar+`<p>Soal ${i+1} dari 10, skor ${score}</p><span class="ar">${q}</span>`+opts.map(o=>`<button>${o}</button>`).join('');
const w=$('#q .bar i');w.style.width=i*10+'%';
$('#q').querySelectorAll('button').forEach(b=>b.onclick=()=>{if($('#q').dataset.lock)return;$('#q').dataset.lock=1;const ok=b.textContent==ans;if(ok)score+=10;b.textContent=(ok?'✅ ':'❌ ')+b.textContent;w.style.width=(i+1)*10+'%';setTimeout(()=>{delete $('#q').dataset.lock;i++;draw()},900)})};draw()}
const dhamirQuiz=()=>mix(DHAMIR).slice(0,10).map(([ar,,id])=>[ar,id,mix([id,...mix(DHAMIR.filter(d=>d[0]!=ar).map(d=>d[2])).slice(0,3)])]);
const jumlahQuiz=()=>mix(JUMLAH.flatMap(r=>[[r[1],'Mufrad'],[r[2],'Mutsanna'],[r[3],'Jamak']])).slice(0,10).map(([q,a])=>[q,a,['Mufrad','Mutsanna','Jamak']]);

function match(){const set=mix(DHAMIR.filter(d=>d[1]!='humaa'&&d[1]!='antumaa')).slice(0,6);
$('#q').innerHTML=grid(mix(set.flatMap((d,k)=>[[d[0],k],[d[2],k]])).map(([t,k])=>`<button class="card" data-k="${k}">${t}</button>`).join(''));
let first,left=6;$('#q').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!first){first=b;b.classList.add('sel');return}if(first!=b&&first.dataset.k==b.dataset.k){first.classList.add('done');b.classList.add('done');if(!--left)modal('<span class="ar">مُمْتَازٌ!</span><button data-close>Tutup</button>')}first.classList.remove('sel');first=null})}

const back={pemula:'utama',menengah:'utama',lanjutan:'utama',join:'utama',worksheet:'utama',hijaiyah:'pemula',mufradat:'pemula',fiil:'pemula',nahwu:'menengah',sharaf:'menengah',dhamir:'nahwu',jumlah:'nahwu',lughawi:'sharaf',istilahi:'sharaf'};
function render(){const [p,s]=decodeURI(location.hash.slice(1)||'home').split('/');pop.close();speechSynthesis.cancel();
const root=x=>back[x]&&back[x]!='utama'?root(back[x]):x;
scene(p=='join'||p=='worksheet'||p=='home'?'home':root(p));if(p!='home')stopMusic();$('#music').hidden=p!='home';
let h=p=='home'||p=='utama'?'':nav(s?p:back[p],'⬅️ Kembali');
if(p=='home')h=`<h1>Ahlan wa Sahlan!</h1>${kids}<button id="next">Lanjutkan</button>`;
if(p=='utama')h=`<h1 style="color:#fff;text-shadow:0 3px 6px #000">Menu Utama</h1><button id="levels">Pilih Menu Belajar</button><br>${nav('join','Join Kelas Bahasa Arab!')}${nav('worksheet','Download Worksheet')}`;
if(p=='pemula')h+=choose('Menu Pemula',[['hijaiyah','Belajar Hijaiyah, Yuk!'],['mufradat','Mengenal Mufradat'],['fiil',"Mengenal Fi'il"]]);
if(p=='menengah')h+=choose('Menu Menengah',[['nahwu','Nahwu'],['sharaf','Sharaf']]);
if(p=='nahwu')h+=choose('Nahwu',[['dhamir','Isim Dhamir'],['jumlah','Mufrad, Mutsanna, Jamak']])+'<button>Coming Soon!</button>';
if(p=='sharaf')h+=choose('Sharaf',[['lughawi','Tashrif Lughawi'],['istilahi','Tashrif Istilahi']]);
if(p=='lanjutan')h+='<br><button>Coming soon</button>';
if(p=='join')h+=`${kids}<h2>Join Kelas Bahasa Arab!</h2><br><button id="tier">Pilih Tingkatan</button>`;
if(p=='worksheet')h+=`${kids}<h2>Download Worksheet</h2><br><a class="btn" target="_blank" rel="noopener" href="${LINK.worksheet}">Buka di lynk.id</a>`;
if(p=='hijaiyah')h+='<h2>Huruf Hijaiyah</h2><div dir="rtl">'+grid(HIJAIYAH.map(([a,n,l])=>card(a,l,'',n)).join(''))+'</div><h2>Harakat</h2>'+grid(HARAKAT.map(([a,l])=>card(a,l)).join(''));
if(p=='mufradat')h+=choose('Mufradat',Object.keys(MUFRADAT).map(k=>['mufradat/'+k,k]))+(s?grid(rows(MUFRADAT[s]).map(([e,a,l,i])=>card(a,`<i>${l}</i><br>${i}`,e)).join('')):'');
if(p=='fiil'){const k=Object.keys(INFO),n=k.indexOf(s);h+=choose("Fi'il",k.map(x=>['fiil/'+x,"Fi'il "+x]));if(n>=0)h+=`<div class="panel"><span class="ar">${INFO[s][0]}</span>${INFO[s][1]}</div>`+grid(FIIL.map(r=>card(r[n+2],r[1],r[0])).join(''))}
if(p=='dhamir'){h+=`<h2>Isim Dhamir</h2><div class="panel"><span class="ar">الضَّمِيرُ: اِسْمٌ يَدُلُّ عَلَى مُتَكَلِّمٍ أَوْ مُخَاطَبٍ أَوْ غَائِبٍ</span>Dhamir adalah kata ganti untuk pembicara, lawan bicara, atau orang yang dibicarakan.</div>`;
[['Ghaib (orang ketiga)',0,6],['Mukhatab (lawan bicara)',6,12],['Mutakallim (pembicara)',12,14]].forEach(([t,a,b])=>h+=`<h2>${t}</h2>`+grid(DHAMIR.slice(a,b).map(([x,l,i])=>card(x,`<i>${l}</i><br>${i}`)).join('')));
h+='<p><button id="m">Match the Card</button><button id="z">Quiz</button></p><div id="q" class="panel">Pilih permainan.</div>'}
if(p=='jumlah')h+='<h2>Mufrad, Mutsanna, Jamak</h2><div class="panel"><b>Mufrad</b>: satu (tunggal). <b>Mutsanna</b>: dua, umumnya berakhiran ـَانِ atau ـَيْنِ. <b>Jamak</b>: tiga atau lebih.</div>'+JUMLAH.map(([e,...w])=>grid(w.map((a,i)=>card(a,['Mufrad','Mutsanna','Jamak'][i],e.repeat(i+1))).join(''))).join('')+'<p><button id="z">Mulai Quiz</button></p><div id="q" class="panel">10 soal, 10 poin per soal.</div>';
if(p=='lughawi'){const w=s=>s.split(' '),m=w('كَتَبَ كَتَبَا كَتَبُوا كَتَبَتْ كَتَبَتَا كَتَبْنَ كَتَبْتَ كَتَبْتُمَا كَتَبْتُمْ كَتَبْتِ كَتَبْتُمَا كَتَبْتُنَّ كَتَبْتُ كَتَبْنَا'),d=w('يَكْتُبُ يَكْتُبَانِ يَكْتُبُونَ تَكْتُبُ تَكْتُبَانِ يَكْتُبْنَ تَكْتُبُ تَكْتُبَانِ تَكْتُبُونَ تَكْتُبِينَ تَكْتُبَانِ تَكْتُبْنَ أَكْتُبُ نَكْتُبُ'),a=w('اُكْتُبْ اُكْتُبَا اُكْتُبُوا اُكْتُبِي اُكْتُبَا اُكْتُبْنَ');
h+='<h2>Tashrif Lughawi</h2><p class="panel">Perubahan bentuk kata kerja mengikuti dhamir (pelakunya).</p>'+table(['الضمير','الماضي','المضارع','الأمر'],DHAMIR.map((x,i)=>[x[0],m[i],d[i],a[i-6]||'-']))}
if(p=='istilahi')h+='<h2>Tashrif Istilahi</h2><p class="panel">Perubahan satu kata dasar menjadi berbagai jenis kata dengan makna berbeda.</p>'+table(['ماضٍ','مضارع','مصدر','اسم فاعل','اسم مفعول','أمر','نهي','زمان/مكان'],['كَتَبَ,يَكْتُبُ,كِتَابَةً,كَاتِبٌ,مَكْتُوبٌ,اُكْتُبْ,لَا تَكْتُبْ,مَكْتَبٌ','فَتَحَ,يَفْتَحُ,فَتْحًا,فَاتِحٌ,مَفْتُوحٌ,اِفْتَحْ,لَا تَفْتَحْ,مَفْتَحٌ','نَصَرَ,يَنْصُرُ,نَصْرًا,نَاصِرٌ,مَنْصُورٌ,اُنْصُرْ,لَا تَنْصُرْ,مَنْصَرٌ'].map(r=>r.split(',')));
app.innerHTML=h;scrollTo(0,0);
const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
on('next',()=>modal('<h3>Mari mengenal Bahasa Arab bersama Lugha Eduplay</h3><a class="btn" href="#utama">ke Menu Utama</a>'));
const levels=()=>modal(`${['Pemula','Menengah','Lanjutan'].map(x=>nav(x.toLowerCase(),x)).join('<br>')}<button data-close>Tutup ✖</button>`);
on('levels',levels);if(p=='utama')levels();
on('tier',()=>modal(`<a class="btn" target="_blank" href="${LINK.pemula}">Pemula</a><br><a class="btn" target="_blank" href="${LINK.menengah}">Menengah</a><button data-close>Tutup</button>`));
on('m',match);on('z',()=>{delete $('#q').dataset.lock;quiz(p=='dhamir'?dhamirQuiz():jumlahQuiz())})}
addEventListener('click',e=>{const t=e.target.closest('[data-say]');if(t)say(t.dataset.say);if(e.target.closest('[data-close]'))pop.close()});

// backsound petualangan (dibuat langsung oleh browser)
let ac,timer,muted=false;
function startMusic(){if(timer||muted)return;ac=ac||new AudioContext();ac.resume();const tune=[392,523,659,523,587,698,784,0,659,784,880,784,698,587,523,0];let i=0;
timer=setInterval(()=>{const f=tune[i++%16];if(!f)return;const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.3);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.32)},260)}
function stopMusic(){clearInterval(timer);timer=null}
addEventListener('pointerdown',e=>{if(!$('#music').hidden&&e.target.id!='music')startMusic()});
$('#music').onclick=()=>{muted=!!timer;muted?stopMusic():startMusic()};
addEventListener('hashchange',render);render();
