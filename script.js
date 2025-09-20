const setBtn = document.getElementById('setBtn');
const timersContainer = document.getElementById('timers');
const noTimersMsg = document.getElementById('noTimers');

function formatTime(sec) {
  let h = Math.floor(sec / 3600);
  let m = Math.floor((sec % 3600) / 60);
  let s = sec % 60;
  return `${String(h).padStart(2,'0')} : ${String(m).padStart(2,'0')} : ${String(s).padStart(2,'0')}`;
}

function playBeep() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.value = 880;
    g.gain.value = 0.1;
    o.connect(g); g.connect(ac.destination);
    o.start();
    setTimeout(()=>{ o.stop(); ac.close(); }, 600);
  } catch(e) { console.warn('Audio not supported'); }
}

function createTimer(totalSeconds) {
  if(noTimersMsg) noTimersMsg.remove();

  const timerDiv = document.createElement('div');
  timerDiv.className = 'timer';

  const timeSpan = document.createElement('span');
  timeSpan.textContent = formatTime(totalSeconds);

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';

  timerDiv.appendChild(timeSpan);
  timerDiv.appendChild(delBtn);
  timersContainer.appendChild(timerDiv);

  let remaining = totalSeconds;
  const interval = setInterval(() => {
    remaining--;
    timeSpan.textContent = formatTime(remaining);
    if (remaining <= 0) {
      clearInterval(interval);
      timerDiv.classList.add('ended');
      timerDiv.innerHTML = `<div>Timer Is Up !</div>`;
      const stopBtn = document.createElement('button');
      stopBtn.textContent = 'Stop';
      timerDiv.appendChild(stopBtn);
      playBeep();
      stopBtn.addEventListener('click', ()=> timerDiv.remove());
    }
  }, 1000);

  delBtn.addEventListener('click', ()=>{
    clearInterval(interval);
    timerDiv.remove();
  });
}

setBtn.addEventListener('click', ()=>{
  const h = parseInt(document.getElementById('hours').value) || 0;
  const m = parseInt(document.getElementById('minutes').value) || 0;
  const s = parseInt(document.getElementById('seconds').value) || 0;
  const total = h*3600 + m*60 + s;
  if(total > 0) createTimer(total);
});
