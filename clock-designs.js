// 時計とタイマー（clock-timer.html）の見た目の登録表。名前は [日本語, 英語]。
// 1 件足すと、操作パネル・入力の確認・記憶・セーブは clock-timer.html が fields から自動で作る。
//
// fields の型（init は初めの値）
//   color  '#rrggbb' / range {min,max,step} / check / text {max: 文字数}
//   select {options:[[値,名前],...]}   open:true なら、知らない値も捨てずに残す
//   image  画像の id。ないときは null
window.CLOCK_DESIGNS=(()=>{
const color=(name,init)=>({type:'color',name,init}),range=(name,min,max,init,step=1)=>({type:'range',name,min,max,init,step}),check=(name,init)=>({type:'check',name,init}),select=(name,options,init=options[0][0])=>({type:'select',name,options,init});
const svg=(tag,o,...kids)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in o)e.setAttribute(k,o[k]);e.append(...kids);return e};
const box=(cls,text='')=>{const e=document.createElement('span');e.className=cls;e.textContent=text;return e};

// ---- 配色。背景色と文字色は、共通の一覧（colors.js）から取る。ここでは時計だけで使う色を足す ----
// sub: 添える文字と進み具合 / warn・danger: 残り 1 分・10 秒 / bg2 があれば bg からのグラデーション
// glow: 光る縁 / edge: 濃い縁 / key: OBS で背景を抜くための配色（半透明を使わず、背景の画像も出さない）
// MORE にない配色の sub・warn・danger は、背景との明るさの比が 4 以上になるものを候補から選ぶ
const MORE={
  navy:{sub:'#ffffff',warn:'#ffb000',danger:'#ff4d4d'},
  black:{sub:'#bdbdbd',warn:'#ffb000',danger:'#ff5c5c'},
  white:{sub:'#4d5f55',warn:'#a85b00',danger:'#c81e1e'},
  green:{sub:'#cfe6d6',warn:'#ffd84d',danger:'#ffb3a8'},
  sunset:{bg2:'#8c2f3f',sub:'#ffcf9e',warn:'#ffd84d',danger:'#ffa69e'},
  sakura:{sub:'#8f4a63',warn:'#9a5200',danger:'#c0162c'},
  paper:{sub:'#6b5a48',warn:'#985000',danger:'#b81d1d'},
  neon:{sub:'#ff7ad9',warn:'#ffe14d',danger:'#ff5c7a',glow:true},
  contrast:{sub:'#ffffff',warn:'#ffa640',danger:'#ff7a7a'},
  key:{name:['緑の背景（OBS で抜く）','Green screen (for OBS)'],sub:'#ffffff',warn:'#ffd23f',danger:'#ff8a8a',edge:true,key:true}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const q=rgb(b);return'#'+rgb(a).map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const c=rgb(h).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},ratio=(a,b)=>{const x=lum(a)+.05,y=lum(b)+.05;return Math.max(x,y)/Math.min(x,y)};
const auto=({bg,fg})=>{const pick=(...c)=>c.find(x=>ratio(x,bg)>=4)||c.reduce((m,x)=>ratio(x,bg)>ratio(m,bg)?x:m);
  return{sub:pick(mix(fg,bg,.25),fg),warn:pick('#ffb000','#ffd84d','#985000','#6e3800','#4a2500'),danger:pick('#ff5c5c','#ffa69e','#ffc9c2','#c0162c','#8a0f1c','#5e0812')}};
const THEMES=Object.fromEntries(Object.entries(KOMONOS_COLORS.ALL).map(([id,t])=>[id,{...t,...MORE[id]||auto(t)}]));
// 自分の配色で直せる項目
const THEME_FIELDS={bg:color(['背景','Background'],'#111a2b'),grad:check(['背景を 2 色にする','Two-color background'],false),bg2:color(['背景の 2 色目','Second color'],'#8c2f3f'),
  fg:color(['数字','Digits'],'#ffffff'),sub:color(['添える文字','Other text'],'#ffffff'),warn:color(['残り 1 分','1 min left'],'#ffb000'),danger:color(['残り 10 秒','10 s left'],'#ff4d4d'),
  glow:check(['光る縁','Glow'],false),edge:check(['濃い縁','Outline'],false)};

// ---- 数字の形。cell(1 文字, 設定) が 1 文字ぶんの要素を返す。cell がなければ、普通の文字で出す ----
// tall: 文字の大きさに対する高さ。大きさ合わせに使う / font: 文字の部品でも選べる書体 / even: 数字を同じ幅の箱（.dg）に入れる
const isDigit=c=>c>='0'&&c<='9',even=c=>box(isDigit(c)?'dg':'',c);
const SEG=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'],BAR={a:'8,2 48,2 41,10 15,10',b:'50,4 50,47 42,42 42,12',c:'50,53 50,96 42,88 42,58',d:'8,98 48,98 41,90 15,90',e:'6,53 6,96 14,88 14,58',f:'6,4 6,47 14,42 14,12',g:'9,50 15,46 41,46 47,50 41,54 15,54'};
const NUMS={
  plain:{name:['標準','Standard'],tall:1.05,font:"system-ui,'Segoe UI','Hiragino Sans',Meiryo,sans-serif"},
  round:{name:['丸ゴシック','Rounded'],tall:1.05,even:true,cell:even,font:"ui-rounded,'Hiragino Maru Gothic ProN','Arial Rounded MT Bold','BIZ UDPGothic',system-ui,sans-serif"},
  serif:{name:['明朝','Serif'],tall:1.05,even:true,cell:even,font:"'Hiragino Mincho ProN','Yu Mincho','BIZ UDPMincho',Georgia,serif"},
  card:{name:['カード','Cards'],tall:1.3,even:true,fields:{line:check(['真ん中の線','Center line'],true),corner:range(['角の丸み','Corners'],0,40,10)},
    cell(c,v){const e=even(c);if(isDigit(c)){e.classList.add('card');e.classList.toggle('line',v.line);e.style.borderRadius=v.corner/100+'em'}return e}},
  seg:{name:['7 セグ','7-segment'],tall:1.3,fields:{ghost:check(['消えた棒も出す','Show unlit bars'],true)},
    cell(c,v){
      if(c===':')return svg('svg',{class:'sg',viewBox:'0 0 24 100'},...[32,68].map(y=>svg('circle',{cx:12,cy:y,r:6})));
      if(!isDigit(c))return box('',c);
      return svg('svg',{class:'sg',viewBox:'-3 0 62 100'},...Object.keys(BAR).filter(k=>v.ghost||SEG[c].includes(k)).map(k=>svg('polygon',{points:BAR[k],...(SEG[c].includes(k)?{}:{class:'off'})})))}}};

// ---- 進み具合。make(設定) が要素を作り、set(要素, 0〜1) が割合を反映する ----
// inner: 数字を中に入れる形のとき、直径に対して使ってよい [幅, 高さ] / flat: 横長の領域で代わりに使うもの
const PROGS={
  none:{name:['なし','None']},
  ring:{name:['輪','Ring'],inner:[.76,.62],flat:'belt',fields:{width:range(['太さ','Width'],1,12,4)},
    make(v){const o={cx:50,cy:50,r:50-v.width/2,fill:'none','stroke-width':v.width,pathLength:100};return svg('svg',{class:'ring',viewBox:'0 0 100 100'},svg('circle',{...o,class:'rest'}),svg('circle',{...o,class:'on',transform:'rotate(-90 50 50)'}))},
    set(e,k){const c=e.lastChild;c.setAttribute('stroke-dasharray',k*100+' 200');c.style.visibility=k>0?'':'hidden'}},
  belt:{name:['帯','Bar'],fields:{width:range(['太さ','Width'],1,12,3),side:select(['場所','Place'],[['bottom',['下','Bottom']],['top',['上','Top']]])},
    make(v){const e=box('belt');e.append(box('on'));e.style.height=v.width+'%';e.style[v.side]=0;return e},
    set(e,k){e.firstChild.style.width=k*100+'%'}}};

// ---- 部品。timer（数字のまとまり）は必ず 1 つで、組み立ては clock-timer.html が受け持つ。ほかは make(設定, 道具) が要素を作る ----
// 道具: image(id) は画像のデータ、clock(what) は今の時刻の文字。tick があれば、その文字を毎回直す
const ROLE=select(['色','Color'],[['fg',['数字と同じ','Same as digits']],['sub',['添える文字と同じ','Same as other text']],['warn',['残り 1 分の色','1 min color']],['danger',['残り 10 秒の色','10 s color']]],'sub');
const names=t=>Object.entries(t).map(([k,v])=>[k,v.name]),FONT=select(['書体','Font'],names(NUMS).filter(([k])=>NUMS[k].font)),words=(v,text)=>{const e=box('',text);e.style.color=`var(--${v.color})`;e.style.fontFamily=NUMS[v.font].font;return e};
const PARTS={
  timer:{name:['数字のまとまり','Digits'],only:true,size:[25,100,80],fields:{num:{...select(['数字','Digits'],names(NUMS)),open:true},prog:{...select(['進み具合','Progress'],names(PROGS)),open:true},text:{type:'text',name:['上の文字','Text above'],max:60,init:''},date:check(['日付','Date'],true),now:check(['今の時刻を添える','Current time below'],true)}},
  image:{name:['画像','Image'],size:[2,100,20],fields:{image:{type:'image',name:['画像','Image'],init:null},alpha:range(['濃さ','Opacity'],5,100,100),corner:range(['角の丸み','Corners'],0,50,0)},
    make(v,t){const e=new Image();e.src=t.image(v.image)||'';e.hidden=!t.image(v.image);e.alt='';e.draggable=false;e.style.opacity=v.alpha/100;e.style.borderRadius=v.corner+'%';return e}},
  text:{name:['文字','Text'],size:[2,60,10],fields:{text:{type:'text',name:['文字','Text'],max:120,init:''},font:FONT,color:ROLE},make:v=>words(v,v.text)},
  clock:{name:['時刻','Clock'],size:[2,60,10],fields:{what:select(['出すもの','Show'],[['time',['時刻','Time']],['date',['日付','Date']],['both',['日付と時刻','Date and time']]]),font:FONT,color:ROLE},make:(v,t)=>words(v,t.clock(v.what)),tick:(v,t)=>t.clock(v.what)}};
const BACK_FIELDS={image:{type:'image',name:['画像','Image'],init:null},fit:select(['敷き方','Fit'],[['cover',['いっぱいに敷く','Fill the area']],['contain',['全体を見せる','Show the whole image']]]),veil:range(['配色の色を重ねる濃さ','Tint with the background color'],0,90,65)};

// ---- タイルの色の組。タイルは番号だけを持つので、並びと数を変えない ----
const PALETTES={
  dark:{name:['暗い','Dark'],colors:['#1c2b45','#1d5c3c','#7a2436','#57308a','#7a4a12','#3a4248']},
  light:{name:['明るい','Light'],colors:['#cfdcf5','#cdebd6','#f8d0d4','#e2d3f5','#f7dfba','#dde1e4']}};
const COLOR_NAMES=[['紺','Navy'],['緑','Green'],['赤','Red'],['紫','Purple'],['茶','Brown'],['灰','Gray']];
return{THEMES,THEME_FIELDS,NUMS,PROGS,PARTS,BACK_FIELDS,PALETTES,COLOR_NAMES};
})();
