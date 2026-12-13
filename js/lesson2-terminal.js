/** PowerShell và trình duyệt mô phỏng cho Bài 2. Gọi: renderTerminal(phần_tử) */
function renderTerminal(root) {
root.className = "terminal-demo";
root.innerHTML = `<div class="win"><b>Windows PowerShell</b><div id="term" aria-live="polite"></div></div>
<div class="win"><b id="addr">Trình duyệt: http://localhost:3000</b><div id="web" aria-live="polite"></div></div>
<div class="cmds" id="cmds"></div>`;
const $ = (selector) => root.querySelector(selector);
const el = (tag, text, className) => { const e = document.createElement(tag); e.textContent = text; if (className) e.className = className; return e; };
const P="PS C:\\Repo> ",Q2="PS C:\\Repo\\1st project> ";
const C=[['1. Đi vào thư mục dự án','cd "1st project"'],['2. Bật máy chủ','npx serve . -l 3000'],['3. Tắt máy chủ (Ctrl+C)','Ctrl+C']];
const T=[P,P+C[0][1]+"\n"+Q2,P+C[0][1]+"\n"+Q2+C[1][1]+"\nServing! http://localhost:3000",P+C[0][1]+"\n"+Q2+C[1][1]+"\nServing! http://localhost:3000\n^C\n"+Q2];
const W=["❌ Không vào được trang web. Máy chủ chưa bật.","❌ Vẫn chưa vào được. Bạn mới chỉ vào đúng thư mục.","✅ Khóa học Vibecode Thực Dụng đã hiện ra!","❌ Tải lại trang: không vào được nữa vì máy chủ đã tắt."];
let n=0;function draw(){$("#term").textContent=T[n];$("#web").textContent=W[n];$("#cmds").replaceChildren();
C.forEach(([label],i)=>{const b=el("button",label,i===n?"next":"");b.disabled=i!==n;b.onclick=()=>{n++;draw()};$("#cmds").append(b)});
if(n===3){const b=el("button","↻ Làm lại");b.onclick=()=>{n=0;draw()};$("#cmds").append(b)}}
draw();
}
