document.addEventListener('DOMContentLoaded', () => {
  /* ---------------- Animated Bubbles ---------------- */
  (function generateBubbles(){
    const container = document.querySelector('.bubbles');
    if(!container) return;
    const colors = ['#ffd6e0','#b8a2ff','#9be7ff','#ffd79a','#ffb3c6'];
    for(let i=0;i<18;i++){
      const el = document.createElement('div');
      el.className = 'bubble';
      const size = 24 + Math.random()*90;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = (Math.random()*100) + '%';
      el.style.top = (80 + Math.random()*40) + '%';
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = (10 + Math.random()*16) + 's';
      el.style.opacity = (0.06 + Math.random()*0.12).toString();
      el.style.transform = `translateY(0)`;
      container.appendChild(el);
    }
  })();

  /* ---------------- Fade-in cards (IntersectionObserver) ---------------- */
  const cards = document.querySelectorAll('.card-main');
  if(cards.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting) en.target.classList.add('show');
      });
    }, {threshold: 0.18});
    cards.forEach(c => io.observe(c));
  }

  /* ---------------- Mobile Nav Toggle ---------------- */
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if(menuBtn && nav){
    menuBtn.addEventListener('click', ()=>{
      nav.classList.toggle('show');
      menuBtn.innerHTML = nav.classList.contains('show') ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
    // close nav on link click
    nav.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=>{
        nav.classList.remove('show');
        menuBtn.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }

  /* -------------------------- Tic Tac Toe -------------------------- */
  (function ticTacToe(){
    const tttButtons = Array.from(document.querySelectorAll('#tic-grid button'));
    const tttStatus = document.getElementById('ttt-status');
    const tttReset = document.getElementById('ttt-reset');
    if(!tttButtons.length || !tttStatus) return;

    let board = Array(9).fill(null);
    let player = 'X';
    let active = true;
    const combos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

    function render(){
      tttButtons.forEach((b,i)=> b.textContent = board[i] || '');
    }
    function checkWin(){
      for(const [a,b,c] of combos){
        if(board[a] && board[a] === board[b] && board[a] === board[c]) return true;
      }
      return false;
    }
    tttButtons.forEach((btn, i)=>{
      btn.addEventListener('click', ()=>{
        if(!active || board[i]) return;
        board[i] = player;
        render();
        if(checkWin()){
          tttStatus.textContent = `${player} Wins! 🎉`;
          active = false;
        } else if(board.every(x=>x)){
          tttStatus.textContent = 'Draw!';
          active = false;
        } else {
          player = player === 'X' ? 'O' : 'X';
          tttStatus.textContent = `${player}'s Turn`;
        }
      });
    });
    if(tttReset){
      tttReset.addEventListener('click', ()=>{
        board = Array(9).fill(null);
        player = 'X';
        active = true;
        tttStatus.textContent = "X's Turn";
        render();
      });
    }
    render();
  })();



  /* ----------------------- Quiz ----------------------- */
  (function quizModule(){
    const quizData = [
      {q:"What does HTML stand for?", opts:["Hyper Text Markup Language","Home Tool Markup","Hyperlinks Module"], ans:0},
      {q:"Which property sets text color in CSS?", opts:["font-color","color","text-style"], ans:1},
      {q:"React is primarily used for?", opts:["Mobile Apps","User Interfaces","Databases"], ans:1},
      {q:"Which tag creates a link in HTML?", opts:["<a>","<link>","<href>"], ans:0}
    ];
    const qQuestion = document.getElementById('quiz-question');
    const qOptions = document.getElementById('quiz-options');
    const qStatus = document.getElementById('quiz-status');
    const qReset = document.getElementById('quiz-reset');
    if(!qQuestion || !qOptions) return;

    let qi = 0, correct = 0;

    function loadQuiz(){
      const item = quizData[qi];
      qQuestion.textContent = item.q;
      qOptions.innerHTML = '';
      item.opts.forEach((opt,i)=>{
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-dark';
        btn.textContent = opt;
        btn.addEventListener('click', ()=> checkAns(i));
        qOptions.appendChild(btn);
      });
      qStatus.textContent = '';
    }
    function checkAns(i){
      if(i === quizData[qi].ans){ correct++; qStatus.textContent = '✅ Correct'; }
      else qStatus.textContent = '❌ Wrong';
      qi++;
      if(qi >= quizData.length){
        qStatus.textContent = `Final Score: ${correct}/${quizData.length}`;
        setTimeout(()=>{ qi=0;correct=0; loadQuiz(); }, 1600);
      } else {
        setTimeout(loadQuiz, 700);
      }
    }
    if(qReset) qReset.addEventListener('click', ()=>{ qi=0; correct=0; loadQuiz(); });
    loadQuiz();
  })();

  /* -------------------- Memory Match -------------------- */
  (function memoryMatch(){
    const memoryGrid = document.getElementById('memory-grid');
    const memoryStatus = document.getElementById('memory-status');
    const memoryReset = document.getElementById('memory-reset');
    if(!memoryGrid) return;

    const values = ['🍎','🍎','🌸','🌸','🎵','🎵','💜','💜'];
    let shuffled = [], flips = [], matched = 0;

    function initMemory(){
      shuffled = values.slice().sort(()=>Math.random()-0.5);
      memoryGrid.innerHTML = '';
      flips = [];
      matched = 0;
      shuffled.forEach((val,i)=>{
        const d = document.createElement('div');
        d.className = 'memory-card';
        d.dataset.value = val;
        d.dataset.index = i;
        d.addEventListener('click', ()=> flipCard(d));
        memoryGrid.appendChild(d);
      });
      if(memoryStatus) memoryStatus.textContent = 'Find pairs!';
    }

    function flipCard(card){
      if(card.classList.contains('flipped') || flips.length === 2) return;
      card.classList.add('flipped');
      card.textContent = card.dataset.value;
      flips.push(card);
      if(flips.length === 2) setTimeout(checkMatch, 650);
    }

    function checkMatch(){
      const [a,b] = flips;
      if(!a || !b) { flips=[]; return; }
      if(a.dataset.value === b.dataset.value){
        matched++;
        a.style.pointerEvents = 'none';
        b.style.pointerEvents = 'none';
        if(memoryStatus) memoryStatus.textContent = `Matched ${matched}!`;
        if(matched === values.length/2){
          if(memoryStatus) memoryStatus.textContent = '🎉 All Matched! Great memory!';
        }
      } else {
        a.classList.remove('flipped'); a.textContent = '';
        b.classList.remove('flipped'); b.textContent = '';
      }
      flips = [];
    }

    if(memoryReset) memoryReset.addEventListener('click', initMemory);
    initMemory();
  })();

  /* ------------- small safety: ensure observer for static cards (if JS loaded late) ------------- */
  setTimeout(() => {
    document.querySelectorAll('.card-main').forEach(el => {
      if(!el.classList.contains('show')) {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight) el.classList.add('show');
      }
    });
  }, 700);

}); // DOMContentLoaded end
