/* ==========================================================
   YOUR CONTENT: edit only between the backticks ( ` ).
   Line breaks are kept exactly as you type them.
   Do not use a backtick, a backslash or ${ inside your text.
   ========================================================== */
const LETTER_TEXT = `
Dear Maya,
I think you are someone who lighten people’s days just by your presence. Even with the little conversations we’ve had, I know you are such a hardworking and kind person who cares truly about those around you. I hope you are enjoying your time in this weird but somehow magical bubble called AC and finding what you are looking for.

This is a little letter of appreciation to you. Never forget how amazing you are and how much people appreciate having you in AC and out! Thank you for being Maya :)

Now, like it’s almost Christmas I thought why not have a little fun. 

Do you want to know who I am?`;

const FINAL_MESSAGE = `
Come to Dorm

\\[
\\frac{x^2-9}{x-3}=12
\\]

At

\\[
\\frac{x^2-25}{x-5}=15
\\]

PM
`;

/* Typing speed: milliseconds per character (higher = slower) */
const TYPE_DELAY_MS = 42;

/* ========================================================== */

const experience = document.getElementById("experience");
const openLetterButton = document.getElementById("openLetter");
const paperWrap = document.getElementById("paperWrap");
const letterStage = document.getElementById("letterStage");
const letterPaper = document.getElementById("letterPaper");
const letterScroll = document.getElementById("letterScroll");
const letterCopy = document.getElementById("letterCopy");
const responses = document.getElementById("responses");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const revealStage = document.getElementById("revealStage");
const revealPaper = document.getElementById("revealPaper");
const Copy = document.getElementById("finalCopy");

/* initial -> unfolding -> writing -> response -> reveal */
let state = "initial";
let typingTimer = null;
let followText = true;

function setState(next) {
  state = next;
  experience.dataset.state = next;
}

/* ---------- Unfolding ---------- */


function openLetter() {
  if (state !== "initial") return;

  const folded = openLetterButton.getBoundingClientRect();
  setState("unfolding");

  const paperWidth = paperWrap.offsetWidth;
  const paperHeight = paperWrap.offsetHeight;

  paperWrap.style.setProperty("--from-x", folded.width / paperWidth);
  paperWrap.style.setProperty("--from-y", folded.height / (paperHeight / 3));
  paperWrap.style.setProperty("--dx", `${(paperWidth - folded.width) / 2}px`);
  paperWrap.style.setProperty("--dy", `${(paperHeight - folded.height) / 2}px`);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const animations = paperWrap.getAnimations({ subtree: true });

      if (animations.length === 0) {
        startWriting();
        return;
      }

      Promise.all(
        animations.map(animation => animation.finished.catch(() => {}))
      ).then(startWriting);
    });
  });
}

openLetterButton.addEventListener("click", openLetter);

   

  // Match the first frame of the unfolding sheet to the folded letter.
  const paperWidth = paperWrap.offsetWidth;
  const paperHeight = paperWrap.offsetHeight;
  paperWrap.style.setProperty("--from-x", folded.width / paperWidth);
  paperWrap.style.setProperty("--from-y", folded.height / (paperHeight / 3));
  paperWrap.style.setProperty("--dx", `${(paperWidth - folded.width) / 2}px`);
  paperWrap.style.setProperty("--dy", `${(paperHeight - folded.height) / 2}px`);

  // Wait for the real end of the paper animations, not a guessed timeout.

openLetterButton.addEventListener("click", () => {
  if (state !== "initial") return;

  const folded = openLetterButton.getBoundingClientRect();
  setState("unfolding");

  const paperWidth = paperWrap.offsetWidth;
  const paperHeight = paperWrap.offsetHeight;

  paperWrap.style.setProperty("--from-x", folded.width / paperWidth);
  paperWrap.style.setProperty("--from-y", folded.height / (paperHeight / 3));
  paperWrap.style.setProperty("--dx", `${(paperWidth - folded.width) / 2}px`);
  paperWrap.style.setProperty("--dy", `${(paperHeight - folded.height) / 2}px`);

  // Wait until the browser has applied the unfolding state.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const animations = paperWrap.getAnimations({ subtree: true });

      if (animations.length === 0) {
        startWriting();
        return;
      }

      Promise.all(
        animations.map(animation =>
          animation.finished.catch(() => {})
        )
      ).then(() => {
        startWriting();
      });
    });
  });
});


/* ---------- Writing ---------- */

function splitCharacters(text) {
  // Keeps emoji and accented characters whole.
  if (window.Intl && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter().segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

function startWriting() {
  if (state !== "unfolding") return;
  setState("writing");
  letterPaper.hidden = false;
  letterScroll.focus({ preventScroll: true });

  const characters = splitCharacters(LETTER_TEXT);
  const textNode = document.createTextNode("");
  letterCopy.replaceChildren(textNode);
  let index = 0;

  function writeNextCharacter() {
    if (index >= characters.length) {
      showResponses();
      return;
    }
    textNode.appendData(characters[index]);
    index += 1;
    if (followText) letterScroll.scrollTop = letterScroll.scrollHeight;
    typingTimer = window.setTimeout(writeNextCharacter, TYPE_DELAY_MS);
  }

  writeNextCharacter();
}

// If the reader scrolls up to re-read, stop following until they return.
letterScroll.addEventListener("scroll", () => {
  const distance = letterScroll.scrollHeight - letterScroll.scrollTop - letterScroll.clientHeight;
  followText = distance < 24;
});

function showResponses() {
  setState("response");
  responses.hidden = false;
  if (followText) letterScroll.scrollTop = letterScroll.scrollHeight;
}

/* ---------- The No button ---------- */

const EDGE = 16;         // minimum gap from the screen edge
const CLEARANCE = 48;    // minimum gap from the Yes button
const NEAR = 24;         // mouse distance that triggers a jump

function viewport() {
  const view = window.visualViewport;
  return view
    ? { left: view.offsetLeft, top: view.offsetTop, width: view.width, height: view.height }
    : { left: 0, top: 0, width: document.documentElement.clientWidth, height: window.innerHeight };
}

// Distance from a point to a rectangle (0 when inside it).
function distanceToRect(x, y, rect) {
  const dx = Math.max(rect.left - x, 0, x - rect.right);
  const dy = Math.max(rect.top - y, 0, y - rect.bottom);
  return Math.hypot(dx, dy);
}

function moveNoButton(pointer) {
  if (state !== "response") return;

  const from = noButton.getBoundingClientRect();
  const yes = yesButton.getBoundingClientRect();
  const view = viewport();
  const width = noButton.offsetWidth;
  const height = noButton.offsetHeight;
  const rangeX = Math.max(0, view.width - width - EDGE * 2);
  const rangeY = Math.max(0, view.height - height - EDGE * 2);
  const origin = pointer || { x: from.left + width / 2, y: from.top + height / 2 };
  const wanted = Math.min(180, Math.min(view.width, view.height) * 0.4);

  let best = null;
  for (let i = 0; i < 80; i += 1) {
    const x = view.left + EDGE + Math.random() * rangeX;
    const y = view.top + EDGE + Math.random() * rangeY;
    const rect = { left: x, top: y, right: x + width, bottom: y + height };
    const clearOfYes =
      rect.right + CLEARANCE < yes.left || rect.left - CLEARANCE > yes.right ||
      rect.bottom + CLEARANCE < yes.top || rect.top - CLEARANCE > yes.bottom;
    if (!clearOfYes) continue;

    const distance = distanceToRect(origin.x, origin.y, rect);
    if (!best || distance > best.distance) best = { x, y, distance };
    if (distance >= wanted) break;
  }
  if (!best) return;

  // Move it out of the paper so it can travel across the whole screen.
  if (!noButton.classList.contains("is-loose")) {
    const hadFocus = document.activeElement === noButton;
    noButton.style.left = `${from.left}px`;
    noButton.style.top = `${from.top}px`;
    noButton.classList.add("is-loose");
    experience.appendChild(noButton);
    if (hadFocus) noButton.focus({ preventScroll: true });
    noButton.getBoundingClientRect(); // apply the start position before moving
  }

  noButton.style.left = `${best.x}px`;
  noButton.style.top = `${best.y}px`;
}

// Desktop: jump when the mouse comes close.
document.addEventListener("pointermove", (event) => {
  if (state !== "response" || event.pointerType !== "mouse") return;
  if (yesButton.contains(event.target)) return;
  if (distanceToRect(event.clientX, event.clientY, noButton.getBoundingClientRect()) <= NEAR) {
    moveNoButton({ x: event.clientX, y: event.clientY });
  }
});

// Touch: move the No button when tapped.
noButton.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch") return;

  event.preventDefault();
  moveNoButton({
    x: event.clientX,
    y: event.clientY
  });
});

// Keyboard, pen or anything else that still manages to activate it.
noButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});

// Keep a moved button on screen after rotation or resizing.
function keepNoButtonVisible() {
  if (!noButton.classList.contains("is-loose") || state !== "response") return;
  const view = viewport();
  const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
  noButton.style.left = `${clamp(parseFloat(noButton.style.left),
    view.left + EDGE, view.left + view.width - noButton.offsetWidth - EDGE)}px`;
  noButton.style.top = `${clamp(parseFloat(noButton.style.top),
    view.top + EDGE, view.top + view.height - noButton.offsetHeight - EDGE)}px`;

  const a = noButton.getBoundingClientRect();
  const b = yesButton.getBoundingClientRect();
  const targetX = parseFloat(noButton.style.left);
  const targetY = parseFloat(noButton.style.top);
  if (targetX < b.right && targetX + a.width > b.left && targetY < b.bottom && targetY + a.height > b.top) {
    moveNoButton();
  }
}

window.addEventListener("resize", keepNoButtonVisible);
if (window.visualViewport) window.visualViewport.addEventListener("resize", keepNoButtonVisible);

/* ---------- Final reveal ---------- */

yesButton.addEventListener("click", () => {
  if (state !== "response") return;
  setState("reveal");
  window.clearTimeout(typingTimer);
  noButton.remove();
  letterStage.hidden = true;
 finalCopy.textContent = FINAL_MESSAGE;

if (window.MathJax && window.MathJax.typesetPromise) {
  window.MathJax.typesetPromise([finalCopy]);
}
  revealStage.hidden = false;
  window.scrollTo(0, 0);
  revealPaper.focus({ preventScroll: true });
});
