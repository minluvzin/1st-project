// Chương 2: cửa sổ PowerShell (bài 1-4) và trận đấu boss
(() => {
let PLAY, LESSON;
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e};
const btn=(text,fn)=>{const b=el('button',text);b.onclick=()=>fn(b);return b};
const C={k:'#1a1c2c',w:'#f4f4f4',s:'#ffcd75',r:'#b13e53',g:'#38b764',b:'#3b5dc9',n:'#5d275d'};
const sprite=g=>'<svg viewBox="0 0 8 9" aria-hidden="true">'+g.split(' ').map((r,y)=>[...r].map((c,x)=>C[c]?`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${C[c]}"/>`:'').join('')).join('')+'</svg>';
const ART={chef:'..wwww.. .wwwwww. ..wwww.. ..skks.. ..ssss.. .wwrrww. swwwwwws ..bbbb.. ..k..k..',
khach:'..kkkk.. .kkkkkk. .kssssk. ..skks.. ..ssss.. .gggggg. sggggggs ..kkkk.. ..k..k..',
noi:'..w..w.. ...w..w. ..w..w.. ........ kkkkkkkk .rrrrrr. .rrrrrr. .rrrrrr. ..kkkk..',
rong:'n......n nn....nn .nnnnnn. .nsnnsn. .nnnnnn. nnwwwwnn n.nnnn.n ..n..n.. .nn..nn.'};
function frame(root,intro,foe,total){
  root.replaceChildren();
  const stage=el('div','','stage'),hud=el('div','','hud'),step=el('span'),life=el('span'),say=el('p',intro,'say'),box=el('div','','box');
  const hero=el('div','','who hero'),enemy=el('div','','who foe');hero.innerHTML=sprite(ART.chef);enemy.innerHTML=sprite(ART[foe]);
  hud.append(step,life);stage.append(hud,hero,enemy);say.setAttribute('aria-live','polite');root.append(stage,say,box);
  let done=0,hp=3;
  const draw=()=>{step.textContent='Tiến trình '+'■'.repeat(done)+'□'.repeat(total-done);life.textContent='❤️'.repeat(hp)};draw();
  const fx=(ok,icon='⭐')=>{
    if(ok)done=Math.min(total,done+1);else hp--;
    const shot=el('span',ok?icon:'❓','shot');shot.style.bottom='56px';stage.append(shot);
    const [x,y]=ok?['22%','74%']:['74%','16%'],target=ok?enemy:hero;
    shot.animate([{left:x},{left:y}],{duration:400,fill:'forwards'}).onfinish=()=>{
      shot.remove();draw();
      target.animate([0,-10,10,-8,8,0].map(v=>({transform:`translateX(${v}px)`})),{duration:350});
      const pop=el('span',ok?'Chuẩn!':'-1 ❤️','pop');pop.style[ok?'right':'left']='8%';pop.style.bottom='104px';stage.append(pop);
      pop.animate([{opacity:1},{opacity:0,transform:'translateY(-30px)'}],800).onfinish=()=>pop.remove();
      if(done===total){enemy.animate([{transform:'none'},{transform:foe==='rong'?'rotate(90deg) translateY(20px)':'translateY(-24px)'}],{duration:500,iterations:foe==='rong'?1:4,fill:foe==='rong'?'forwards':'none'});say.textContent='🏆 Qua màn! '+say.textContent}
      if(hp===0){box.replaceChildren(btn('💔 Hết mạng. Chơi lại',()=>PLAY()))}
    };
  };
  return{say,box,fx};
}
function chat(root,[hello,turns,end],cmd){
  root.replaceChildren();
  const phone=el('div','','ps'),top=el('div','','top'),log=el('div','','log'),reply=el('div','','reply');
  log.setAttribute('aria-live','polite');top.append(el('span','>_ Windows PowerShell'),el('span','─ □ ✕'));phone.append(top,log,reply);root.append(phone);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const down=()=>log.scrollTop=log.scrollHeight;
  const type=(text,then,cls='')=>{const m=el('p',calm?text:'','msg '+cls);log.append(m);let n=0;
    if(calm){down();return then&&then()}
    const t=setInterval(()=>{if(!m.isConnected)return clearInterval(t);m.textContent=text.slice(0,++n);down();
      if(n>=text.length){clearInterval(t);then&&then()}},18)};
  const ask=i=>{
    if(i===turns.length)return type('# HOÀN THÀNH: '+end,()=>{reply.replaceChildren(btn('Chơi lại',()=>PLAY()))});
    const [q,opts,right,why]=turns[i];
    const show=()=>{reply.replaceChildren(...opts.map((o,j)=>btn(`[${j+1}] ${cmd} "${o}"`,()=>{reply.replaceChildren();log.append(el('p',`PS C:\\bep> ${cmd} "${o}"`,'msg me'));down();
      if(j===right)type('OK: đã nhận.',()=>ask(i+1),'ok');else type('LỖI: '+why,show,'err')})));down()};
    type('AI hỏi: '+q,show)};
  type('# '+hello,()=>ask(0));
}
function boss(root,onWin){
  const {say,box,fx}=frame(root,LESSON.intro||'Boss Mơ Hồ chặn cửa. Làm app ghi chi tiêu để hạ nó.','rong',4);
  const R=LESSON.rounds||[['Bạn giao việc thế nào?','Trang có ô số tiền, nút Thêm, hiện tổng','Làm app chi tiêu thật xịn'],['AI hỏi: mỗi khoản chi lưu gì?','Ngày, số tiền, nhóm','Gì cũng được'],['Làm việc nào trước?','Thêm được một khoản chi','Vẽ biểu đồ nhiều màu'],['Kế hoạch có “cài thêm đăng nhập”. Bạn làm gì?','Gạch bỏ, chưa ai yêu cầu','Duyệt luôn cho nhanh']];
  let i=0;
  const next=()=>{box.replaceChildren();
    if(i===4){onWin();say.textContent=LESSON.win||'💥 Boss gục! Bạn đã biết giao việc cho AI.';box.append(btn('Đấu lại',()=>boss(root,onWin)));return}
    const [q,good,bad]=R[i];box.append(el('b',q));
    (i%2?[bad,good]:[good,bad]).forEach(o=>box.append(btn(o,()=>{if(o===good){i++;say.textContent='Trúng đòn!';next();fx(true,'🔥')}else{say.textContent='Boss phản công! Nó thích câu mơ hồ.';fx(false)}})))};
  next();
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest(".c2-copy");
  if (!b) return;
  try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); b.textContent = "Đã chép"; }
  catch { b.textContent = "Hãy bôi đen rồi chép tay"; }
});
window.renderC2 = (lesson, root, onWin) => {
  LESSON = lesson;
  PLAY = lesson.type === "boss" ? () => boss(root, onWin) : () => chat(root, C2_CHAT[lesson.game], lesson.cmd);
  PLAY();
};
})();
