const loaders = {
  spinner: {
    title: "Spinner", description: "Classic, works everywhere",
    markup: `<div class="spinner"></div>`,
    css: `.spinner {
  width: 40px; height: 40px;
  border: 3px solid var(--loader-track);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  pulse: {
    title: "Pulse ring", description: "Soft expanding signal",
    markup: `<div class="pulse-ring"></div>`,
    css: `.pulse-ring {
  width: 40px; height: 40px;
  border: 3px solid var(--accent);
  border-radius: 50%;
  animation: pulse-ring 1.2s ease-out infinite;
}
@keyframes pulse-ring {
  0% { transform: scale(.35); opacity: 1; }
  100% { transform: scale(2.1); opacity: 0; }
}`
  },
  bouncing: {
    title: "Bouncing dots", description: "Calm and friendly",
    markup: `<div class="dots">
  <div class="dot"></div>
  <div class="dot"></div>
  <div class="dot"></div>
</div>`,
    css: `.dots { display: flex; gap: 7px; align-items: center; }
.dot {
  width: 12px; height: 12px;
  border-radius: 50%;
  background: var(--accent);
  animation: bounce 1.2s ease-in-out infinite;
}
.dot:nth-child(2) { animation-delay: .2s; }
.dot:nth-child(3) { animation-delay: .4s; }
@keyframes bounce {
  0%,60%,100% { transform: translateY(0); opacity: .45; }
  30% { transform: translateY(-13px); opacity: 1; }
}`
  },
  sliding: {
    title: "Sliding bar", description: "Indeterminate progress",
    markup: `<div class="slide-track"><div class="slide-bar"></div></div>`,
    css: `.slide-track {
  width: 150px; height: 4px;
  overflow: hidden; border-radius: 8px;
  background: var(--loader-track);
}
.slide-bar {
  width: 40%; height: 100%;
  background: var(--accent);
  animation: slide 1.4s ease-in-out infinite;
}
@keyframes slide {
  0% { transform: translateX(-110%); }
  50% { transform: translateX(150%); }
  100% { transform: translateX(375%); }
}`
  },
  skeleton: {
    title: "Skeleton", description: "Content placeholder",
    markup: `<div class="skeleton-wrap">
  <div class="skel skel-a"></div>
  <div class="skel skel-b"></div>
  <div class="skel skel-c"></div>
</div>`,
    css: `.skeleton-wrap {
  display: flex; flex-direction: column; gap: 9px;
}
.skel { height: 11px; border-radius: 4px; animation: shimmer 1.4s ease-in-out infinite; }
.skel-a { width: 100%; background: var(--skel-a-bg); }
.skel-b { width: 75%; background: var(--loader-track); }
.skel-c { width: 85%; background: var(--loader-track); }
@keyframes shimmer {
  0%,100% { opacity: .4; }
  50% { opacity: .95; }
}`
  },
  dual: {
    title: "Dual ring", description: "Two-color depth",
    markup: `<div class="dual-ring"></div>`,
    css: `.dual-ring {
  width: 40px; height: 40px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: var(--accent);
  border-bottom-color: var(--accent2);
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  ripple: {
    title: "Ripple", description: "Map / location UIs",
    markup: `<div class="ripple-wrap">
  <span></span><span></span>
</div>`,
    css: `.ripple-wrap { position: relative; width: 44px; height: 44px; }
.ripple-wrap span {
  position: absolute; top: 50%; left: 50%;
  width: 100%; height: 100%;
  border: 3px solid var(--accent);
  border-radius: 50%;
  transform: translate(-50%,-50%);
  animation: ripple 1.5s ease-out infinite;
}
.ripple-wrap span:nth-child(2) { animation-delay: .5s; }
@keyframes ripple {
  0% { transform: translate(-50%,-50%) scale(.25); opacity: 1; }
  100% { transform: translate(-50%,-50%) scale(1.5); opacity: 0; }
}`
  },
  typing: {
    title: "Typing", description: "Chat interfaces",
    markup: `<div class="typing">
  <span></span><span></span><span></span>
</div>`,
    css: `.typing { display: flex; gap: 5px; align-items: flex-end; }
.typing span {
  width: 9px; height: 9px;
  background: var(--accent); border-radius: 50%;
  animation: type-bounce 1s ease-in-out infinite;
}
.typing span:nth-child(2) { animation-delay: .15s; }
.typing span:nth-child(3) { animation-delay: .30s; }
@keyframes type-bounce {
  0%,60%,100% { transform: translateY(0); opacity: .55; }
  30% { transform: translateY(-9px); opacity: 1; }
}`
  },
  orbit: {
    title: "Orbit", description: "Small and precise",
    markup: `<div class="orbit">
  <div class="orbit-center"></div>
  <div class="orbit-ball"></div>
</div>`,
    css: `.orbit { width: 40px; height: 40px; position: relative; }
.orbit-center {
  position: absolute; top: 50%; left: 50%;
  width: 11px; height: 11px;
  background: var(--accent); border-radius: 50%;
  transform: translate(-50%,-50%);
}
.orbit-ball {
  position: absolute; top: 0; left: 50%;
  width: 9px; height: 9px; margin-left: -4.5px;
  background: var(--accent2); border-radius: 50%;
  transform-origin: 50% 20px;
  animation: spin 1s linear infinite;
}`
  },
  audio: {
    title: "Audio bars", description: "Voice / media",
    markup: `<div class="fade-bars">
  <div class="fb"></div><div class="fb"></div>
  <div class="fb"></div><div class="fb"></div>
  <div class="fb"></div>
</div>`,
    css: `.fade-bars { display: flex; gap: 4px; align-items: center; height: 44px; }
.fb { width: 6px; border-radius: 2px; background: var(--accent); animation: fb-anim .9s ease-in-out infinite; }
.fb:nth-child(1) { height: 60%; animation-delay: 0s; }
.fb:nth-child(2) { height: 90%; animation-delay: .1s; }
.fb:nth-child(3) { height: 70%; animation-delay: .2s; }
.fb:nth-child(4) { height: 100%; animation-delay: .3s; }
.fb:nth-child(5) { height: 60%; animation-delay: .4s; }
@keyframes fb-anim {
  0%,100% { opacity: .3; transform: scaleY(.6); }
  50% { opacity: 1; transform: scaleY(1); }
}`
  },
  flip: {
    title: "Flip square", description: "Bold branded loaders",
    markup: `<div class="flip-sq"></div>`,
    css: `.flip-sq {
  width: 32px; height: 32px;
  background: var(--accent); border-radius: 4px;
  animation: flip3d 1.2s ease-in-out infinite;
}
@keyframes flip3d {
  0%,100% { transform: perspective(120px) rotateY(0deg); }
  50% { transform: perspective(120px) rotateY(180deg); }
}`
  },
  chase: {
    title: "Chase dots", description: "Dynamic and modern",
    markup: `<div class="chase">
  <div class="chase-dot"></div>
  <div class="chase-dot"></div>
  <div class="chase-dot"></div>
  <div class="chase-dot"></div>
</div>`,
    css: `.chase { width: 40px; height: 40px; position: relative; }
.chase-dot {
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--accent); position: absolute;
  animation: chase-fade 2.5s ease-in-out infinite;
}
.chase-dot:nth-child(1) { top: 0; left: 50%; margin-left: -4.5px; }
.chase-dot:nth-child(2) { top: 15px; right: 0; animation-delay: .2s; }
.chase-dot:nth-child(3) { bottom: 0; left: 50%; margin-left: -4.5px; animation-delay: .4s; }
.chase-dot:nth-child(4) { top: 15px; left: 0; animation-delay: .6s; }
@keyframes chase-fade {
  0%,100% { opacity: .2; transform: scale(.8); }
  50% { opacity: 1; transform: scale(1.1); }
}`
  }
};

const tabs = [...document.querySelectorAll(".tab")];
const preview = document.querySelector("#preview");
const title = document.querySelector("#loaderTitle");
const description = document.querySelector("#loaderDescription");
const codeOutput = document.querySelector("#codeOutput");
const copyButton = document.querySelector("#copyButton");
const copyStatus = document.querySelector("#copyStatus");
let selected = "spinner";

function renderLoader(name) {
  const loader = loaders[name];
  if (!loader) return;
  selected = name;
  tabs.forEach(tab => {
    const active = tab.dataset.loader === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  title.textContent = loader.title;
  description.textContent = loader.description;
  preview.innerHTML = loader.markup;
  codeOutput.textContent = `${loader.markup}\n\n/* CSS */\n${loader.css}`;
  copyStatus.textContent = "";
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => renderLoader(tab.dataset.loader));
});

copyButton.addEventListener("click", async () => {
  const text = codeOutput.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = `${loaders[selected].title} code copied`;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    copyStatus.textContent = ok ? "Code copied" : "Clipboard unavailable";
  }
});

renderLoader("spinner");
