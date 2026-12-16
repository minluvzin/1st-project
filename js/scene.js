/** renderRestaurantScene(phần_tử_chứa). Cần nạp data/scene.js trước. */
function renderRestaurantScene(root){
root.classList.add("rs");
root.innerHTML=`<div class="stories" id="stories"></div>
<div class="info">
<div id="info" aria-live="polite">Chọn một câu chuyện, rồi bấm Bước tiếp.</div>
<div class="nav"><button id="prev">Quay lại</button><button id="next">Bước tiếp</button></div>
</div>
<div id="stage">
<div class="box home"><span>🏠 Nhà chủ quán (nơi chuẩn bị)</span><div class="box "><span>Bàn làm việc</span><i data-k="grill"></i><i data-k="plan"></i><i data-k="anti"></i></div><div class="box "><i data-k="local"></i><i data-k="branch"></i><i data-k="merge"></i></div><div class="box "><i data-k="repo"></i><div class="box "><span>Ngăn thư mục</span><i data-k="folder"></i><i data-k="prd"></i><i data-k="readme"></i><i data-k="claude"></i><i data-k="md"></i><i data-k="list"></i><i data-k="ignore"></i></div></div><i data-k="env"></i></div>
<div class="box street"><span>🛣️ Ngoài phố</span><i data-k="git"></i><i data-k="lib"></i><i data-k="deploy"></i><i data-k="native"></i></div>
<div class="box "><span>🍜 Nhà hàng</span><div class="box kitchen"><i data-k="be"></i><i data-k="skill"></i><i data-k="term"></i><i data-k="mcp"></i><i data-k="comp"></i><div class="box "><i data-k="db"></i><i data-k="crud"></i></div></div><i data-k="api"></i><div class="box hall"><span>Sảnh khách = Frontend</span><i data-k="fe"></i><i data-k="resp"></i><i data-k="bug"></i></div></div>
</div>
`;
const $=id=>root.querySelector("#"+id),stage=$("stage");
const O=SCENE_O,A=SCENE_A,S=SCENE_S;
const objs={},actors={};
let s=0,i=-1;
const make=(cls,icon,name)=>{const e=document.createElement("button");e.className=cls;const b=document.createElement("b");b.textContent=icon;e.append(b,name);stage.append(e);return e};
const say=(title,...lines)=>{
  const t=document.createElement("strong");t.textContent=title;
  $("info").replaceChildren(t,...lines.map(l=>{const p=document.createElement("p");p.textContent=l;return p}));
};
const light=id=>{
  stage.querySelectorAll(".box.on").forEach(x=>x.classList.remove("on"));
  Object.entries(objs).forEach(([k,e])=>e.classList.toggle("on",k===id));
  if(id&&objs[id].classList.contains("head"))objs[id].parentElement.classList.add("on");
};
for(const [k,[icon,name,text]] of Object.entries(O)){
  const slot=stage.querySelector(`[data-k="${k}"]`);
  objs[k]=make("obj",icon,name);
  if(["repo","db","be"].includes(k))objs[k].classList.add("head");
  slot.replaceWith(objs[k]);
  objs[k].onclick=()=>{light(k);say(name,text)};
}
for(const [k,[icon,name,,text]] of Object.entries(A)){
  actors[k]=make("actor",icon,name);
  actors[k].onclick=()=>say(name,text);
}
const spot={};
const place=(k,id)=>{
  spot[k]=id;
  const used={},o=stage.getBoundingClientRect();
  for(const j in spot){
    const n=used[spot[j]]=(used[spot[j]]??-1)+1;
    const t=objs[spot[j]].getBoundingClientRect();
    actors[j].style.left=t.right-o.left-n*54-4+"px";actors[j].style.top=t.top-o.top-6+"px";
  }
};
new ResizeObserver(()=>{for(const k in spot)place(k,spot[k])}).observe(stage);
function draw(){
  const steps=S[s][1];
  for(const k in A)place(k,A[k][2]);
  steps.slice(0,i+1).forEach(([,,moves])=>{for(const k in moves)place(k,moves[k])});
  const step=steps[i];
  light(step&&step[0]);
  if(step)objs[step[0]].scrollIntoView({block:"center",behavior:"smooth"});
  if(step)say(`${i+1}/${steps.length}: ${O[step[0]][1]}`,step[1],O[step[0]][2]);
  else say(S[s][0],"Bấm Bước tiếp để bắt đầu.");
  $("prev").disabled=i<0;
  $("next").textContent=i<steps.length-1?"Bước tiếp":"Câu chuyện sau";
}
function pick(n){s=n;i=-1;[...$("stories").children].forEach((b,j)=>b.setAttribute("aria-pressed",j===n));draw()}
S.forEach(([name],n)=>{const b=document.createElement("button");b.textContent=`${n+1}. ${name}`;b.onclick=()=>pick(n);$("stories").append(b)});
$("next").onclick=()=>{if(i<S[s][1].length-1){i++;draw()}else pick((s+1)%S.length)};
$("prev").onclick=()=>{i--;draw()};
pick(0);

const ART=["..hhhh..",".hhhhhh.",".ssssss.",".skssks.",".ssssss.","..cccc..",".cccccc.","sccccccs","..pppp..","..p..p..","..k..k.."];
const LOOK={guest:["#5d275d","#38b764"],waiter:["#333c57","#b13e53"],robot:["#94b0c2","#f4f4f4"],owner:["#ef7d57","#3b5dc9"]};
for(const [k,[hair,shirt]] of Object.entries(LOOK)){
  const c=document.createElement("canvas");c.width=8;c.height=11;const g=c.getContext("2d");
  const col={h:hair,s:k==="robot"?"#73eff7":"#f2c097",k:"#1a1c2c",c:shirt,p:"#29366f"};
  ART.forEach((row,y)=>[...row].forEach((ch,x)=>{if(col[ch]){g.fillStyle=col[ch];g.fillRect(x,y,1,1)}}));
  const img=new Image();img.src=c.toDataURL();img.alt="";actors[k].firstElementChild.replaceChildren(img);
}
const pix=ch=>{
  const c=document.createElement("canvas");c.width=c.height=18;const g=c.getContext("2d");
  g.font="15px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(ch,9,10);
  const img=new Image();img.src=c.toDataURL();img.alt="";return img;
};
for(const k in objs){const b=objs[k].firstElementChild;b.replaceChildren(pix(b.textContent))}
for(const [sel,ch] of [[".street","🚚"],[".kitchen","💨"]]){
  const d=document.createElement("div");d.className="fx";d.setAttribute("aria-hidden","true");d.append(pix(ch));stage.querySelector(sel).append(d);
}
document.fonts.ready.then(()=>{for(const k in spot)place(k,spot[k])});
}
