// 縦・横に流れるドラム。抽選とピックアップのコンテンツ（draw.html・drum-pickup.html）が共通で使う部品。
// 受け持つのは、コマの並び・回転・シャッフル・描画だけ。誰を当てるかは呼び出す側が決め、spin() に渡す。
// 状態は make() が返す 1 つのオブジェクトにまとまっている。丸ごと入れ替えれば、別の抽選に切り替わる。
//
// createDrum の引数
//   at   … 当たりの枠の中心 x・y、コマの基準の幅 w、画像の高さの上限 ih（後から書き換えてよい）
//   set  … 今の設定。dir（'slide' 横 / 'roll' 縦）・lanes（本数）・line / roll（横 / 縦で並べる人数）・ratio・ratioW・ratioH
//   rnd  … 0 以上 1 未満の乱数、snd … 音を鳴らす合図（'tick'）、font … 文字の大きさの後ろに付ける書体
//   W    … 舞台の幅、wrap … true なら、長い名前をコマの中で折り返す（なければ 1 行に縮める）
//   even … true なら、縦の帯を当たりの枠の上下で同じ長さにする（なければ、上は画面の端まで続く）
// コマにする人は {name, col, pic}。pic は画像がないときは空、あるときは {src, full}
window.createDrum=({at,set,rnd,snd,font,W=1200,wrap=false,even=false})=>{
  const LH=150;   // 縦に流れるドラムの、中央から下端までの長さ
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const slide=()=>set.dir==='slide',lineN=()=>+(slide()?set.line:set.roll);

  /* ---- 寸法 ---- */
  // コマ（中央の 1 つ）の大きさ。比率は「自動」なら文字だけで 250:80、画像があると 2:1。使う人が決めたときは、高さの上限に収まる大きさにする
  const ratio=()=>{const v=set.ratio,a=v==='auto'?0:v==='free'?set.ratioW/set.ratioH:+v;return a>0&&isFinite(a)?Math.max(.4,Math.min(5,a)):0};
  function cell(){
    const a=ratio(),n=lineN();
    if(!slide()){let h=2*LH/n,w=h*(a||2.1);if(w>214){w=214;h=w/a}const e=a?1:.93;return{w,h,bw:w*e,bh:h*e,font:Math.min(34,h*.43,w/5),pad:w*.08,ph:h}}   // 縦: 画面の高さに n 人が並ぶ大きさ
    const k=n>3?W/1.5/n/at.w:1,pic=at.ih>66;let w=at.w*k,h=a?w/a:(pic?125:80)*k;
    if(!a)return{w,h,bw:(at.w-20)*k,bh:at.ih*1.14*k,font:34*k,pad:40*k,ph:78*k};
    const top=130;if(h>top){h=top;w=h*a}return{w,h,bw:w,bh:h,font:Math.min(34,h*.43,w/5),pad:w*.08,ph:h}}
  const aspect=b=>b.pic?b.pic.src.width/b.pic.src.height:ratio()||at.w/78;   // 文字だけの人はコマの比率
  const fit=(b,bw,bh)=>{const a=aspect(b),w=Math.min(bw,bh*a);return{w,h:w/a}};
  // 帯の本数は 1・3・5 本。1 本の帯が折り返す形で、隣どうしは逆向きに流れる。当たりの枠は真ん中の帯にある
  // k は真ん中の帯の片側に並ぶ本数（0〜2）、j はそのうち真ん中から何本目か
  const side=k=>{const q=cell(),v=slide()?q.h:q.w;return k?Math.min(1,(((slide()?149:340)-v/2)/k-9)/v):1},   // 外側の帯の縮尺（画面に収める）
    across=()=>slide()?W/1.5/cell().w:2*LH/cell().h,   // 真ん中の帯で、画面に入るコマの数
    shift=(k,j)=>Math.ceil(across()*(1+1/side(k))/2-.01)+(j-1)*Math.ceil(across()/side(k)-.01),   // 真ん中の帯とのコマのずれ
    laneK=d=>{let k=(+set.lanes-1)/2;while(k>0&&d.list.length<2*shift(k,k)+Math.ceil(across()/side(k)-.01))k--;return k};   // 同じ人が 2 か所に出ない人数がいるときだけ並べる
  const inSight=d=>slide()&&(laneK(d)>0||across()>7.5);   // 並ぶコマが多く、入れ替えが画面に見えてしまうとき
  const zoom=H=>slide()?1.5:H/2/LH,camY=()=>at.y-(slide()?20:0);   // ドラムを映すときの、カメラの倍率（H は舞台の高さ）と中心

  /* ---- 状態 ---- */
  // st: idle（止まっている）/ mix・once（シャッフル中）/ spin（回転中）。pick: 当たって帯から抜けた人
  const make=list=>({list:shuffle([...list]),pos:0,st:'idle',pick:null});
  // 当たった人の抜けた所を詰める
  function drop(d){if(d.pick){const i=d.list.indexOf(d.pick);d.list.splice(i,1);d.pick=null;d.pos=i}}
  // k 番目の人が当たる位置まで回す。rush は、続けて素早く回すとき
  function spin(d,k,rush){
    const n=d.list.length,from=((d.pos%n)+n)%n,fast=Math.max(4,Math.min(8,Math.round(across()))),far=slide()?rush?n>fast+1?fast:3:n>9&&n<20?8:14:rush?7:22;let to=k;while(to<from+far)to+=n;
    // 横に流すときは、人数が多くても流れる量を増やさない（速すぎてちらつくため）。当たる人のコマを、画面の外の止まる位置へ入れ替えておく
    d.swap=null;if(slide()&&n>(rush?fast+1:19)){to=Math.round(from)+far+(rush?0:Math.floor(rnd()*Math.min(5,n-18)));const g=((k-from)%n+n)%n;d.swap={k,at:!rush&&!inSight(d)&&(g<4.5||g>n-4.5)?from+8:-1}}
    Object.assign(d,{from,to,t:0,ease:slide()?2.4:3.2,dur:rush?.42:n===1?.9:(slide()?2.3:1.9)+rnd()*.5,st:'spin'})}
  // コマを並べ替える。誰が当たるかは並びと関係なく同じ確率で決まる。quiet は、動きを見せずに並べ替えるとき
  function mix(d,quiet){drop(d);shuffle(d.list);if(!quiet)Object.assign(d,{st:'mix',t:0})}
  // 次を回す前に、1 回だけ入れ替えを見せる
  const mixOnce=d=>{Object.assign(d,{st:'once',t:0,nx:.35})};
  // 見えているコマを every 秒ごとに別のコマと入れ替える。入れ替わったコマは左右から差し込まれる
  function riffle(d,dt,now,every,speed,sound,len=.22){
    d.pos+=dt*speed;d.nx=(d.nx||0)-dt;if(d.nx>0)return;d.nx=every;const a=d.list,n=a.length,K=laneK(d),m=(K?shift(K,K):0)+Math.floor(across()/2+.01),i=((Math.round(d.pos)+Math.floor(rnd()*(2*m+1))-m)%n+n)%n,j=(i+1+Math.floor(rnd()*(n-1)))%n,v=rnd()<.5?-1:1;
    [a[i],a[j]]=[a[j],a[i]];a[i].in={t:now,d:v,len};a[j].in={t:now,d:-v,len};if(sound)snd('tick')}
  // 自動シャッフル: 次に回すのを待っている間、on を渡し続ける。回す操作が来たらその場で回り始められる
  function idle(d,dt,now,on){
    if(!on){if(d.auto){d.auto=false;if(d.st==='idle')d.pos=Math.round(d.pos)}return}
    drop(d);d.auto=true;riffle(d,dt,now,.55,.5,false,.75)}
  // 帯の本数の変化を進める。jump は、動きを見せずに変えるとき
  function lanes(d,dt,jump){const ro=laneK(d),q=dt/.45;d.ro=d.ro==null||jump?ro:d.ro+Math.max(-q,Math.min(q,ro-d.ro))}
  // 時間を dt 秒進める。now は描画に渡すのと同じ時計。止まった瞬間だけ、当たった人を返す
  function step(d,dt,now){
    if(d.st==='once'){d.t+=dt;riffle(d,dt,now,9,.5,false,.75);if(d.t>=1.25){d.st='idle';d.pos=Math.round(d.pos)}return null}
    if(d.st==='mix'){d.t+=dt;riffle(d,dt,now,.055,7,true);if(d.t>=.6){d.st='idle';d.pos=Math.round(d.pos)}return null}
    if(d.st!=='spin')return null;
    d.t+=dt/d.dur;const t=Math.min(1,d.t),o=Math.round(d.pos);d.pos=d.from+(d.to-d.from)*(1-(1-t)**d.ease);
    if(d.swap&&(d.pos>=d.swap.at||t===1)){const a=d.list,i=d.swap.k,j=d.to%a.length;[a[i],a[j]]=[a[j],a[i]];if(inSight(d)&&i!==j){a[i].in={t:now,d:1,len:.3};a[j].in={t:now,d:-1,len:.3}}d.swap=null}
    if(Math.round(d.pos)!==o)snd('tick');
    if(t<1)return null;
    d.st='idle';d.pos=d.to;return d.pick=d.list[d.to%d.list.length]}

  /* ---- 描画 ---- */
  // 横の帯。画面の端から端まで続く。off は真ん中の帯とのコマのずれ、sc は縮尺、dim は外側の帯の濃さ
  function row(cx,d,C,now,yc,dir,off,sc,dim){
    const{x}=at,q0=cell(),SW=q0.w*sc,h=q0.h*sc,t=yc-h/2,m=cx.getTransform(),l=-m.e/m.a,w=cx.canvas.width/m.a,n=d.list.length,c=d.pos+off,p=dir*(l-x)/SW,q=dir*(l+w-x)/SW;
    cx.save();cx.globalAlpha=1;cx.beginPath();cx.rect(l,t,w,h);cx.fillStyle='#0b0f16';cx.fill();cx.clip();
    if(n)for(let i=Math.floor(c+Math.min(p,q));i<=Math.ceil(c+Math.max(p,q));i++){const b=d.list[((i%n)+n)%n],v=dir*(i-c)*SW;if(b===d.pick)continue;
      const u=b.in?Math.min(1,Math.max(0,(now-b.in.t)/b.in.len)):1,X=x+v,Y=yc+(u<1?b.in.d*h*(1-u)**2:0);   // 入れ替わるコマは上下から差し込まれる
      cx.globalAlpha=dim||1-.4*Math.min(1,Math.abs(v)/SW);cx.fillStyle=b.col;cx.fillRect(X-SW/2,Y-h/2,SW,h);cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(X+SW/2-2,Y-h/2,2,h);
      face(cx,b,X,Y,q0,sc,SW)}
    cx.globalAlpha=1;const g=cx.createLinearGradient(0,t,0,t+h);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.2,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');cx.fillStyle=g;cx.fillRect(l,t,w,h);cx.restore();
    cx.fillStyle=C.frame;cx.fillRect(l,t-4,w,4);cx.fillRect(l,t+h,w,4)}
  // 縦の帯。画面の上端（even なら中央の LH 上）から、中央の LH 下まで続く
  function col(cx,d,C,now,xc,dir,off,sc,dim){
    const{y}=at,q0=cell(),w=q0.w*sc,h=q0.h*sc,l=xc-w/2,m=cx.getTransform(),bot=y+LH,t=even?y-LH:Math.min(y-LH,-m.f/m.d),n=d.list.length,c=d.pos+off,p=dir*(t-y)/h,q=dir*(bot-y)/h;
    cx.save();cx.globalAlpha=1;cx.beginPath();cx.rect(l,t,w,bot-t);cx.fillStyle='#0b0f16';cx.fill();cx.clip();
    if(n)for(let i=Math.floor(c+Math.min(p,q));i<=Math.ceil(c+Math.max(p,q));i++){const b=d.list[((i%n)+n)%n],v=dir*(i-c)*h;if(b===d.pick)continue;
      const u=b.in?Math.min(1,Math.max(0,(now-b.in.t)/b.in.len)):1,X=xc+(u<1?b.in.d*w*(1-u)**2:0),Y=y+v;   // 入れ替わるコマは左右から差し込まれる
      cx.globalAlpha=dim||1-.4*Math.min(1,Math.abs(v)/h);cx.fillStyle=b.col;cx.fillRect(X-w/2,Y-h/2,w,h);cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(X-w/2,Y+h/2-2,w,2);
      face(cx,b,X,Y,q0,sc,w)}
    cx.globalAlpha=1;const g=cx.createLinearGradient(l,0,l+w,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.12,'rgba(0,0,0,0)');g.addColorStop(.88,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');cx.fillStyle=g;cx.fillRect(l,t,w,bot-t);cx.restore();
    cx.fillStyle=C.frame;cx.fillRect(l-4,t,4,bot-t);cx.fillRect(l+w,t,4,bot-t);cx.fillRect(l-4,bot,w+8,4);if(even)cx.fillRect(l-4,t-4,w+8,4)}
  // 名前を幅 w・高さ h に収める折り返し。{lines, size, wide}（wide は 100px で書いたときの一番長い行の幅）を返す
  // 語の切れ目で分け、行の長さをそろえる。行を増やすのは、文字がはっきり大きくなるときだけ
  const LINE=1.18,memo=new Map(),seg=g=>window.Intl?.Segmenter?new Intl.Segmenter('ja',{granularity:g}):{segment:t=>[...t].map(segment=>({segment}))},words=seg('word'),chars=seg('grapheme');
  function layout(cx,text,w,h,max){
    const id=[text,w.toFixed(1),h.toFixed(1),max.toFixed(1)].join('|');if(memo.has(id))return memo.get(id);
    cx.save();cx.font='bold 100'+font;const len=t=>cx.measureText(t).width,one=len(text)||1;let best={lines:[text],size:Math.min(max,100*w/one,h/LINE),wide:one};
    if(best.size<max){
      const big=200*w/max,us=[];let open='';   // 1 語で big より長いものは、語の途中でも分ける
      for(const{segment:t}of words.segment(text))for(const u of len(t)>big?[...chars.segment(t)].map(q=>q.segment):[t]){
        if(/^[（「『【〈《(\[{]$/.test(u)){open+=u;continue}
        if(us.length&&!open&&/^[\s、。，．・：；！？!?,.:;)\]}」』】〉》）ーぁぃぅぇぉっゃゅょァィゥェォッャュョ々〜…]+$/.test(u))us[us.length-1]+=u;else{us.push(open+u);open=''}}   // 行の頭に置けない文字は、前に付ける
      if(open)us.push(open);
      const pack=lim=>{const a=[];let c='';for(const u of us){if(c&&len((c+u).trim())>lim){a.push(c.trim());c=u}else c+=u}a.push(c.trim());return a.filter(Boolean)};
      for(let n=2;n<=Math.min(5,us.length);n++){
        let lo=0,hi=one;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(pack(m).length<=n)hi=m;else lo=m}   // n 行に収まる、一番短い幅
        const lines=pack(hi),wide=Math.max(...lines.map(len))||1,size=Math.min(max,100*w/wide,h/lines.length/LINE);if(size>best.size*1.08)best={lines,size,wide}}}
    cx.restore();if(memo.size>4000)memo.clear();memo.set(id,best);return best}
  const write=(cx,{lines},size,x,y,max)=>{cx.font='bold '+size+font;lines.forEach((t,i)=>cx.fillText(t,x,y+(i-(lines.length-1)/2)*size*LINE,max))};
  const label=(cx,b,q=cell(),sc=1)=>layout(cx,b.name,(q.w-q.pad)*sc,q.h*.94*sc,q.font*sc);   // コマに書く名前の折り返し
  // コマの中身。画像は縦横比を変えずに収め、なければ名前を書く
  function face(cx,b,X,Y,q0,sc,w){
    if(b.pic){const f=fit(b,q0.bw*sc,q0.bh*sc);cx.drawImage(b.pic.full,X-f.w/2,Y-f.h/2,f.w,f.h)}
    else{cx.save();cx.fillStyle='#fff';cx.font='bold '+q0.font*sc+font;cx.shadowColor='rgba(0,0,0,.6)';cx.shadowBlur=4;if(wrap){const t=label(cx,b,q0,sc);write(cx,t,t.size,X,Y)}else cx.fillText(b.name,X,Y,w-q0.pad*sc);cx.restore()}}
  // 帯と当たりの枠を描く。C は配色（frame: 帯の縁、gold: 当たりの枠）。文字は中央ぞろえにしてから呼ぶ
  function draw(cx,d,C,now){
    const{x,y}=at,{w,h}=cell(),hz=slide(),v=hz?h:w,o=d.ro??laneK(d),E=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},e1=E(o),e2=E(o-1),mid=(a,b)=>a+(b-a)*e2;
    // 本数が変わるときは、外側の帯が内側の帯の後ろから出入りする
    if(e1>0){const sc=e2>0?mid(side(1),side(2)):side(1),D=j=>j?v/2+9*j+v*sc*(j-.5):0;
      for(const j of[2,1]){const e=j===2?e2:e1;if(e<=0)continue;const p=D(j-1)+(D(j)-D(j-1))*e,off=e2>0?mid(j===1?shift(1,1):shift(2,2),shift(2,j)):shift(1,1),dir=j===1?1:-1,dim=j===1?.55:.4;
        for(const s of[-1,1])hz?row(cx,d,C,now,y+s*p,dir,-s*off,sc,dim):col(cx,d,C,now,x+s*p,-dir,-s*off,sc,dim)}}
    hz?row(cx,d,C,now,y,-1,0,1,0):col(cx,d,C,now,x,1,0,1,0);
    cx.lineWidth=5;cx.strokeStyle=C.gold;cx.beginPath();cx.roundRect(x-w/2-(hz?0:2),y-h/2-(hz?2:0),w+(hz?0:4),h+(hz?4:0),6);cx.stroke();
    const q=Math.max(.65,hz?w/at.w:w/214)*(1-e1);if(q>.05){cx.fillStyle=C.gold;for(const s of[-1,1]){cx.beginPath();if(hz){const v=y+s*(h/2-3);cx.moveTo(x,v);cx.lineTo(x-13*q,v+s*22*q);cx.lineTo(x+13*q,v+s*22*q)}else{const v=x+s*(w/2-3);cx.moveTo(v,y);cx.lineTo(v+s*22*q,y-13*q);cx.lineTo(v+s*22*q,y+13*q)}cx.fill()}}}

  return{slide,cell,ratio,aspect,fit,zoom,camY,make,drop,spin,mix,mixOnce,idle,lanes,step,draw,layout,label,write,LINE};
};
