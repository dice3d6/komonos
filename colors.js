// 背景色と文字色の組の一覧。配色を選べるコンテンツ（draw.html・drum-pickup.html・clock-timer.html）が共通で使う。名前は [日本語, 英語]。
// 1 件足すと、すべてのコンテンツで選べる。id は時計とタイマーの記憶とファイルに残るので、後から変えない
// 線・枠・警告などほかの色は、使う側がこの 2 色から決める
window.KOMONOS_COLORS=(()=>{
const GROUPS=[
  {name:['暗い','Dark'],colors:{
    standard:{name:['標準','Default'],bg:'#141a24',fg:'#e9e4d6'},
    black:{name:['黒','Black'],bg:'#000000',fg:'#ffffff'},
    ink:{name:['墨','Ink'],bg:'#1c1c1e',fg:'#e6e1d8'},
    night:{name:['夜空','Night'],bg:'#0b1437',fg:'#dce6ff'},
    deepsea:{name:['深海','Deep sea'],bg:'#04303d',fg:'#d8f3f5'},
    chalk:{name:['黒板','Chalk'],bg:'#1f4a38',fg:'#f3f5e8'},
    forest:{name:['森','Forest'],bg:'#16301f',fg:'#e9f2d8'},
    wine:{name:['ワイン','Wine'],bg:'#3d0f1c',fg:'#fbe6e2'},
    choco:{name:['チョコ','Choco'],bg:'#33211a',fg:'#f6e7d3'},
    violet:{name:['紫紺','Violet'],bg:'#2a1646',fg:'#efe4ff'},
    neon:{name:['ネオン','Neon'],bg:'#0a0a14',fg:'#4df3ff'},
    cyber:{name:['サイバー','Cyber'],bg:'#120822',fg:'#ff8ae2'},
    terminal:{name:['端末','Terminal'],bg:'#06120a',fg:'#7dff9a'},
    navy:{name:['紺','Navy'],bg:'#111a2b',fg:'#ffffff'},
    green:{name:['盤の緑','Table'],bg:'#1b5a39',fg:'#ffffff'},
    sunset:{name:['夕焼け','Sunset'],bg:'#2b1645',fg:'#fff4e0'},
    contrast:{name:['黒と黄','Hi-vis'],bg:'#000000',fg:'#ffe600'}}},
  {name:['明るい','Light'],colors:{
    white:{name:['白','White'],bg:'#ffffff',fg:'#222222'},
    cream:{name:['クリーム','Cream'],bg:'#f6efdd',fg:'#4a3520'},
    washi:{name:['和紙','Washi'],bg:'#efe8d8',fg:'#2b2b2b'},
    sakura:{name:['桜','Sakura'],bg:'#fbe4ea',fg:'#5c2338'},
    sky:{name:['青空','Sky'],bg:'#cfe8f7',fg:'#12385a'},
    mint:{name:['ミント','Mint'],bg:'#d9f3e6',fg:'#114634'},
    lemon:{name:['レモン','Lemon'],bg:'#fff6bf',fg:'#4a3b00'},
    lavender:{name:['ラベンダー','Lavender'],bg:'#e9e2f8',fg:'#38245f'},
    peach:{name:['ピーチ','Peach'],bg:'#ffe3d3',fg:'#5e2a16'},
    gray:{name:['グレー','Gray'],bg:'#e3e5e9',fg:'#23272f'},
    news:{name:['新聞','News'],bg:'#f1f0ea',fg:'#111111'},
    paper:{name:['紙','Paper'],bg:'#f6efe0',fg:'#3b2f24'}}},
  {name:['あざやか','Vivid'],colors:{
    red:{name:['レッド','Red'],bg:'#8f1018',fg:'#fff4e6'},
    blue:{name:['ブルー','Blue'],bg:'#0d3fa8',fg:'#ffffff'},
    vividgreen:{name:['グリーン','Green'],bg:'#0b5a34',fg:'#ffffff'},
    purple:{name:['パープル','Purple'],bg:'#5a1f96',fg:'#ffffff'},
    orange:{name:['オレンジ','Orange'],bg:'#ffb347',fg:'#3a1c00'},
    yellow:{name:['イエロー','Yellow'],bg:'#ffd91a',fg:'#241c00'},
    pink:{name:['ピンク','Pink'],bg:'#ffb0cf',fg:'#4a0a28'},
    teal:{name:['ターコイズ','Teal'],bg:'#4fd6cf',fg:'#04302f'},
    lime:{name:['ライム','Lime'],bg:'#c4ec4a',fg:'#22330a'},
    key:{name:['緑の背景','Chroma'],bg:'#00b140',fg:'#ffffff'}}}];
const ALL=Object.assign({},...GROUPS.map(g=>g.colors));
// 見本のボタンを box に並べる。選ぶと pick(背景色, 文字色) を呼ぶ。今の色を渡すと、その見本に印を付ける関数を返す
function chips(box,lang,pick){
  const all=[];
  for(const g of GROUPS){const h=document.createElement('div');h.className='chipHead';h.textContent=g.name[lang];box.append(h);
    for(const{name,bg,fg}of Object.values(g.colors)){const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=b.title=name[lang];b.style.background=bg;b.style.color=fg;b.onclick=()=>pick(bg,fg);b.dataset.c=bg+fg;box.append(b);all.push(b)}}
  return(bg,fg)=>{for(const b of all)b.setAttribute('aria-pressed',b.dataset.c===(bg+fg).toLowerCase())}}
return{GROUPS,ALL,chips}})();
