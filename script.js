'use strict';

const duration = 25 * 60 * 1000;
const display = document.getElementById('display');
const statusText = document.getElementById('status');
const toggle = document.getElementById('toggle');
const reset = document.getElementById('reset');

let remaining = duration;
let deadline = 0;
let interval = null;

function render() {
  const total = Math.ceil(remaining / 1000);
  display.textContent = String(Math.floor(total / 60)).padStart(2, '0') + ':' +
    String(total % 60).padStart(2, '0');
}

function stop() {
  clearInterval(interval);
  interval = null;
}

function setToggle(running, label) {
  toggle.textContent = running ? 'Ⅱ' : '▶';
  toggle.setAttribute('aria-label', label);
}

function tick() {
  remaining = Math.max(0, deadline - Date.now());
  render();
  if (remaining === 0) {
    stop();
    setToggle(false, 'Start new focus timer');
    statusText.textContent = 'Session complete!';
  }
}

toggle.addEventListener('click', () => {
  if (interval !== null) {
    tick();
    if (remaining === 0) return;
    stop();
    setToggle(false, 'Resume focus timer');
    statusText.textContent = 'Paused.';
    return;
  }
  if (remaining === 0) remaining = duration;
  deadline = Date.now() + remaining;
  setToggle(true, 'Pause focus timer');
  statusText.textContent = 'Keep going.';
  tick();
  interval = setInterval(tick, 250);
});

reset.addEventListener('click', () => {
  stop();
  remaining = duration;
  render();
  setToggle(false, 'Start focus timer');
  statusText.textContent = 'Ready when you are.';
});
