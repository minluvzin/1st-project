/** Trận đấu boss chương 1. Gọi: renderBoss(phần_tử). Thắng thì lưu "boss-1". */
function renderBoss(root) {
root.insertAdjacentHTML("beforeend", `<div class="boss-battle"><div class="arena" id="arena">Máu boss: <span id="hp">100</span>/100<div class="hp"><i id="bar"></i></div><div class="field"><canvas id="hero"></canvas><span id="shot"></span><span id="dmg">-20</span><canvas id="boss" aria-label="Con Bug"></canvas></div><p id="say" aria-live="polite">Con Bug: “Muốn qua chương 1? Tự dựng một trang web đi!”</p></div><div class="mission" id="mission"></div></div>`);
const $=id=>root.querySelector("#"+id);
function paint(id,rows,col){const c=$(id);c.width=rows[0].length;c.height=rows.length;const g=c.getContext("2d");rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(col[k]){g.fillStyle=col[k];g.fillRect(x,y,1,1)}}))}
paint("hero",["..hhhh..",".hhhhhh.",".ssssss.",".skssks.",".ssssss.","..cccc..",".cccccc.","sccccccs","..pppp..","..p..p..","..k..k.."],{h:"#5d275d",s:"#f2c097",k:"#000",c:"#38b764",p:"#3b5dc9"});
paint("boss",["..k........k..","...k......k...","....kkkkkk....","...krrrrrrk...","k.krwkrrkwrk.k",".kkrrrrrrrrkk.","..krkwkwkwrk..","kkkrrkkkkrrkkk","..krrrrrrrrk..",".k.kkrrrrkk.k.","k....kkkk....k","k............k"],{k:"#ef7d57",r:"#b13e53",w:"#fff"});
const M=[["Lập căn cứ","Mở PowerShell ở ngoài thư mục khoá học, tạo thư mục mới rồi đi vào đó.","mkdir trang-cua-toi\ncd trang-cua-toi"],
["Rèn vũ khí","Tạo file trang web. Notepad hỏi có tạo file mới không thì chọn Yes.","notepad index.html"],
["Triệu hồi trang web","Dán đoạn này vào Notepad, sửa thành tên bạn, bấm Ctrl+S.",'<meta charset="UTF-8">\n<h1>Xin chào, tôi là ...</h1>\n<button>Liên hệ</button>'],
["Mở cổng","Chạy máy chủ rồi mở http://localhost:3005. Bạn phải thấy tên mình.","npx serve . -l 3005"],
["Đòn kết liễu","Đổi một dòng chữ, lưu, tải lại trang. Thấy thay đổi rồi thì tắt máy chủ.","Ctrl+C"]];
let n=0,busy=false;
function draw(){const m=$("mission");m.replaceChildren();if(n>=M.length)return;const [t,d,c]=M[n];
const add=(tag,x)=>{const e=document.createElement(tag);e.textContent=x;m.append(e);return e};
add("p","Nhiệm vụ "+(n+1)+"/5: "+t).style.fontWeight="700";add("p",d);add("pre",c);const b=add("button","⚔ Tôi làm xong, tấn công!");b.className="btn";b.onclick=()=>attack(b)}
function attack(b){if(busy)return;busy=true;b.disabled=true;const a=$("arena");a.classList.add("fire");
setTimeout(()=>{n++;a.classList.remove("fire");a.classList.add("hit");const hp=100-n*20;$("bar").style.width=hp+"%";$("hp").textContent=hp;
$("say").textContent=["","Con Bug: “Ơ, biết tạo thư mục rồi à?”","Con Bug: “Có file thì đã sao!”","Con Bug: “Đừng bật máy chủ…”","Con Bug: “Chỉ còn một chút máu…”","Bạn đã hạ con Bug. Chương 1 hoàn thành!"][n];
setTimeout(()=>{a.classList.remove("hit");busy=false;if(n===5)win();draw()},800)},500)}
function win(){$("boss").classList.add("dead");const f=document.querySelector(".field");for(let i=0;i<18;i++){const s=document.createElement("span");s.className="star";s.style.cssText="left:"+(i*5.5)+"%;animation-delay:"+(i%6)/5+"s;background:"+["#ffcd75","#73eff7","#38b764"][i%3];f.append(s)}
try{let a=[];try{a=JSON.parse(localStorage.getItem("vibecode_progress"))||[]}catch{}if(!a.includes("boss-1"))a.push("boss-1");localStorage.setItem("vibecode_progress",JSON.stringify(a))}catch{$("say").textContent+=" (Trình duyệt chặn lưu nên tiến độ chưa được ghi.)"}}
$("boss").onclick=()=>{if(n<5)$("say").textContent="Con Bug: “Bấm vào ta không ăn thua, làm nhiệm vụ đi!”"};
draw();
}
