document.addEventListener('DOMContentLoaded', () => {
  const category = document.body.dataset.category || 'الكل';

  // ---------- filter videos for this page ----------
  const list = category === 'الكل' ? videos : videos.filter(v => v.tag === category);

  // ---------- highlight active chip ----------
  document.querySelectorAll('.chip').forEach(chip => {
    if (chip.textContent.trim() === category) chip.classList.add('active');
  });

  // ---------- render grid ----------
  const grid = document.getElementById('videoGrid');
  const countLabel = document.getElementById('videoCount');
  if (countLabel) countLabel.textContent = list.length + ' فيديو';

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">لسه مفيش فيديوهات في التصنيف ده. ضيف عنصر جديد في data.js بنفس هذا التصنيف.</div>`;
    return;
  }

  list.forEach(v => {
    const card = document.createElement('div');
    card.className = 'video-card reveal';
    card.innerHTML = `
      <div class="thumb">
        <img src="${v.image}" alt="${v.title}"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="thumb-placeholder" style="display:none">
          <span class="ph-icon">🖼️</span>
          <span class="ph-text">حط صورتك هنا</span>
          <code>${v.image}</code>
        </div>
        <div class="duration">${v.duration}</div>
        <div class="play-overlay"><div class="circle">▶</div></div>
      </div>
      <div class="card-info">
        <h3>${v.title}</h3>
        <div class="card-meta"><span>${v.views} مشاهدة</span><span>${v.duration}</span></div>
        <span class="tag-pill">${v.tag}</span>
      </div>
    `;
    // if the image itself is missing, browsers fire onerror on load attempt automatically
    card.addEventListener('click', () => openModal(v));
    grid.appendChild(card);
  });
});

// ---------- modal ----------
function openModal(v){
  const overlay = document.getElementById('modalOverlay');
  const modalVideo = document.getElementById('modalVideo');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  modalTitle.textContent = v.title;
  modalDesc.textContent = v.desc;
  modalVideo.querySelector('source').src = v.video;
  modalVideo.load();
  overlay.classList.add('open');
  modalVideo.play().catch(()=>{});
}
function closeModal(){
  const overlay = document.getElementById('modalOverlay');
  const modalVideo = document.getElementById('modalVideo');
  overlay.classList.remove('open');
  modalVideo.pause();
}
document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('modalClose');
  const overlay = document.getElementById('modalOverlay');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ---------- background stars ----------
  const starsContainer = document.getElementById('stars');
  if (starsContainer){
    for(let i=0;i<60;i++){
      const s = document.createElement('span');
      s.style.top = Math.random()*100+'%';
      s.style.left = Math.random()*100+'%';
      s.style.animationDelay = (Math.random()*3.5)+'s';
      starsContainer.appendChild(s);
    }
  }

  // ---------- falling petals ----------
  const petalsContainer = document.getElementById('petals');
  if (petalsContainer){
    const petalEmojis = ['🌸','✿','❀'];
    for(let i=0;i<18;i++){
      const p = document.createElement('div');
      p.className = 'petal';
      p.textContent = petalEmojis[Math.floor(Math.random()*petalEmojis.length)];
      p.style.left = Math.random()*100+'%';
      p.style.fontSize = (12+Math.random()*14)+'px';
      p.style.animationDuration = (8+Math.random()*10)+'s';
      p.style.animationDelay = (Math.random()*10)+'s';
      petalsContainer.appendChild(p);
    }
  }

  // ---------- scroll reveal ----------
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }, 50);
});
