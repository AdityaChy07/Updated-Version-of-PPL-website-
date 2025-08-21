/* ===== Tabs ===== */
function openTab(evt, tabName){
  document.querySelectorAll('.tabcontent').forEach(s=>s.classList.remove('show'));
  document.getElementById(tabName).classList.add('show');

  document.querySelectorAll('.tablink').forEach(b=>b.classList.remove('active'));
  if(evt && evt.currentTarget){ evt.currentTarget.classList.add('active'); }
  // scroll to top for better mobile UX
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
// default visible is #home (already has .show)

/* ===== Countdown (edit date/time as needed) =====
   Use your local time (Asia/Kolkata). Example: Oct 21, 2025 10:00:00
*/
const auctionStart = new Date("2025-10-21T10:00:00+05:30").getTime();
const timerEl = document.getElementById("timer");

function tick(){
  const now = Date.now();
  const diff = auctionStart - now;
  if(diff <= 0){ timerEl.textContent = "🎉 Auction Started!"; return; }

  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((diff % (1000*60*60)) / (1000*60));
  const s = Math.floor((diff % (1000*60)) / 1000);
  timerEl.textContent = `${pad(d)}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
  requestAnimationFrame(()=>{}); // keep UI smooth
}
function pad(n){ return String(n).padStart(2,'0'); }
setInterval(tick, 1000); tick();

/* ===== Live Scores (local admin controls) ===== */
function updateScores(){
  const s1 = document.getElementById("inputScore1").value.trim();
  const s2 = document.getElementById("inputScore2").value.trim();
  if(s1) document.getElementById("score1").textContent = s1;
  if(s2) document.getElementById("score2").textContent = s2;
  document.getElementById("inputScore1").value = "";
  document.getElementById("inputScore2").value = "";
}
window.updateScores = updateScores; // make available to inline onclick

/* ===== Photos: lightbox + keyboard close ===== */
const lb = document.getElementById('lb');
document.querySelectorAll('#photoGrid img').forEach(img=>{
  img.addEventListener('click',()=>{
    lb.querySelector('img').src = img.src;
    lb.classList.add('show');
    lb.focus();
  });
});
lb.addEventListener('click', ()=> lb.classList.remove('show'));
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') lb.classList.remove('show'); });

/* ===== Instagram button ===== */
document.getElementById("instaBtn").addEventListener("click", ()=>{
  // TODO: replace with your real Instagram invite link
  window.open("https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=z0khsgk", "_blank");
});
