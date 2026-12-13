/** Cảnh tương tác Bài 1. Gọi: renderLessonScene(phần_tử) */
function renderLessonScene(root){
root.innerHTML=`<div class="floor">
<section class="zone hall" data-z="fe"><h3>Sảnh: Frontend</h3>
<div class="menu"><b>THỰC ĐƠN</b><div id="dishes" style="display:grid;gap:6px"></div><button id="order">Gọi món</button></div>
<div class="set"><div class="man" data-man="guest"><span>Khách</span></div><div class="chair"></div><button class="table" data-info="Bàn ghế" aria-label="Bàn ăn"><div id="served"></div></button><div class="chair"></div></div></section>
<section class="zone pass" data-z="api"><h3>Cửa gọi món: API</h3>
<button class="ticket empty" data-info="Phiếu đơn hàng" id="ticket"></button><div class="man" data-man="waiter"><span>Phục vụ</span></div></section>
<section class="zone kit" data-z="be"><h3>Bếp: Backend</h3>
<div class="man" data-man="chef"><span>Đầu bếp</span></div>
<div class="stove"><div class="pot"><i></i></div><div class="pot"><i></i></div></div>
<button class="counter" data-info="Quầy bếp"><div id="ready"></div>Quầy bếp</button></section></div>
<div class="info"><div id="info" aria-live="polite"></div><div class="nav"><button id="prev">Quay lại</button><button id="next">Bước tiếp</button></div></div>`;
const $=id=>document.getElementById(id),D=[["🍜","Phở"],["🍚","Cơm tấm"],["🥖","Bánh mì"]];
const TIP={"Bàn ghế":"Thuộc Frontend: chỗ khách ngồi và nhìn thấy, như bố cục của trang web.","Phiếu đơn hàng":"Yêu cầu được gửi qua API: ghi rõ khách muốn gì.","Quầy bếp":"Thuộc Backend: nơi đặt món đã xử lý xong, chờ gửi ra."};
let d=0,i=-1;
const pix=ch=>{const c=document.createElement("canvas");c.width=c.height=18;const g=c.getContext("2d");g.font="15px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(ch,9,10);const m=new Image(44,44);m.src=c.toDataURL();m.alt="";return m};
const ART=["..hhhh..",".hhhhhh.",".ssssss.",".skssks.",".ssssss.","..cccc..",".cccccc.","sccccccs","..pppp..","..p..p..","..k..k.."];
const LOOK={guest:["#5d275d","#38b764"],waiter:["#333c57","#b13e53"],chef:["#f4f4f4","#3b5dc9"]};
for(const [k,[h,s]] of Object.entries(LOOK)){const c=document.createElement("canvas");c.width=8;c.height=11;const g=c.getContext("2d"),col={h,s:"#f2c097",k:"#1a1c2c",c:s,p:"#29366f"};ART.forEach((r,y)=>[...r].forEach((ch,x)=>{if(col[ch]){g.fillStyle=col[ch];g.fillRect(x,y,1,1)}}));const m=new Image(40,55);m.src=c.toDataURL();m.alt="";document.querySelector('[data-man="'+k+'"]').prepend(m)}
const STEP=[["fe",n=>"Bạn chọn "+n+" trên thực đơn và bấm nút Gọi món. Thực đơn và nút là Frontend."],["api",n=>"Phiếu “1 "+n+"” đi qua cửa gọi món. API mang yêu cầu vào bếp."],["be",()=>"Bếp đọc phiếu và nấu. Khách không nhìn thấy việc này: đó là Backend."],["api",n=>n+" đã xong. Kết quả đi ngược ra qua API."],["fe",n=>n+" lên bàn. Khách thấy kết quả trên Frontend."]];
function draw(){const [e,n]=D[d];
document.querySelectorAll(".zone").forEach(z=>z.classList.toggle("on",i>=0&&z.dataset.z===STEP[i][0]));
document.querySelector(".kit").classList.toggle("cooking",i===2);
$("ticket").classList.toggle("empty",i<1);$("ticket").textContent=i<1?"Chưa có phiếu":"PHIẾU 01: 1 "+n+(i>2?" (xong)":"");
$("ready").replaceChildren(...(i===3?[pix(e)]:[]));$("served").replaceChildren(...(i===4?[pix(e)]:[]));
[...$("dishes").children].forEach((b,j)=>b.setAttribute("aria-pressed",j===d));
$("info").textContent=i<0?"Chọn một món trong thực đơn rồi bấm Gọi món.":(i+1)+"/5. "+STEP[i][1](n);
$("prev").disabled=i<0;$("next").textContent=i<4?"Bước tiếp":"Xem lại từ đầu"}
D.forEach(([e,n],j)=>{const b=document.createElement("button");b.className="dish";b.textContent=e+" "+n;b.onclick=()=>{d=j;i=-1;draw()};$("dishes").append(b)});
$("order").onclick=()=>{i=0;draw()};
$("next").onclick=()=>{i=i<4?i+1:-1;draw()};$("prev").onclick=()=>{i--;draw()};
document.querySelectorAll("[data-info]").forEach(b=>b.onclick=()=>$("info").textContent=b.dataset.info+". "+TIP[b.dataset.info]);
draw();
}
