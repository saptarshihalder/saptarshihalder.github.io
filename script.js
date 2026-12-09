const quotes = [
  ["Tears, idle tears, I know not what they mean.", "Alfred Tennyson"],
  ["After great pain, a formal feeling comes.", "Emily Dickinson"],
  ["I'm nobody! Who are you?", "Emily Dickinson"],
  ["Better by far you should forget and smile than that you should remember and be sad.", "Christina Rossetti"],
  ["For the world's more full of weeping than you can understand.", "W. B. Yeats"],
  ["The lone and level sands stretch far away.", "Percy Bysshe Shelley"],
  ["Here lies one whose name was writ in water.", "John Keats"],
  ["Parting is all we know of heaven, and all we need of hell.", "Emily Dickinson"],
  ["Do not take pride in your past if your past would be ashamed of who you have become.", ""],
  ["Death is the mother of beauty.", "Wallace Stevens"],
  ["Nothing gold can stay.", "Robert Frost"],
  ["I have been one acquainted with the night.", "Robert Frost"],
  ["Do not go gentle into that good night.", "Dylan Thomas"],
  ["April is the cruellest month.", "T. S. Eliot"],
  ["I have measured out my life with coffee spoons.", "T. S. Eliot"],
  ["This is the way the world ends, not with a bang but a whimper.", "T. S. Eliot"],
  ["The art of losing isn't hard to master.", "Elizabeth Bishop"],
  ["Because I could not stop for Death, he kindly stopped for me.", "Emily Dickinson"],
  ["One need not be a chamber to be haunted.", "Emily Dickinson"],
  ["My candle burns at both ends; it will not last the night.", "Edna St. Vincent Millay"],
  ["I am not resigned to the shutting away of loving hearts in the hard ground.", "Edna St. Vincent Millay"],
  ["The moving finger writes; and, having writ, moves on.", "Omar Khayyam"],
  ["Where are the songs of Spring? Ay, where are they?", "John Keats"],
  ["Our sweetest songs are those that tell of saddest thought.", "Percy Bysshe Shelley"],
  ["I fall upon the thorns of life! I bleed!", "Percy Bysshe Shelley"],
  ["Look on my works, ye Mighty, and despair!", "Percy Bysshe Shelley"],
  ["We are such stuff as dreams are made on, and our little life is rounded with a sleep.", "William Shakespeare"],
  ["Life's but a walking shadow.", "William Shakespeare"],
  ["Golden lads and girls all must, as chimney-sweepers, come to dust.", "William Shakespeare"],
  ["The rest is silence.", "William Shakespeare"],
  ["So we beat on, boats against the current, borne back ceaselessly into the past.", "F. Scott Fitzgerald"],
  ["There is no greater sorrow than to recall happiness in times of misery.", "Dante Alighieri"],
  ["In the middle of the journey of our life I found myself within a dark wood.", "Dante Alighieri"],
  ["Of all sad words of tongue or pen, the saddest are these: it might have been.", "John Greenleaf Whittier"],
  ["Into each life some rain must fall.", "Henry Wadsworth Longfellow"],
  ["Where ignorant armies clash by night.", "Matthew Arnold"],
  ["Break, break, break, on thy cold gray stones, O Sea!", "Alfred Tennyson"],
  ["'Tis better to have loved and lost than never to have loved at all.", "Alfred Tennyson"],
  ["Quoth the Raven, 'Nevermore.'", "Edgar Allan Poe"],
  ["All that we see or seem is but a dream within a dream.", "Edgar Allan Poe"],
  ["The world is too much with us.", "William Wordsworth"],
  ["Though nothing can bring back the hour of splendour in the grass.", "William Wordsworth"],
  ["Remember me when I am gone away, gone far away into the silent land.", "Christina Rossetti"],
  ["Things fall apart; the centre cannot hold.", "W. B. Yeats"],
  ["Stop all the clocks, cut off the telephone.", "W. H. Auden"],
  ["He was my North, my South, my East and West.", "W. H. Auden"],
  ["They are not long, the weeping and the laughter.", "Ernest Dowson"],
  ["I have forgot much, Cynara! gone with the wind.", "Ernest Dowson"],
  ["Each man kills the thing he loves.", "Oscar Wilde"],
  ["We are all in the gutter, but some of us are looking at the stars.", "Oscar Wilde"],
  ["The wind breathes lonely, longing to be seen. Sometimes, the soul has days like these.", "Angie Weiland-Crosby"],
  ["Dying is an art, like everything else.", "Sylvia Plath"],
  ["Is there no way out of the mind?", "Sylvia Plath"],
  ["Love knows not its own depth until the hour of separation.", "Kahlil Gibran"],
  ["The deeper that sorrow carves into your being, the more joy you can contain.", "Kahlil Gibran"],
  ["Never send to know for whom the bell tolls; it tolls for thee.", "John Donne"],
  ["Death, be not proud.", "John Donne"],
  ["Unable are the Loved to die, for Love is Immortality.", "Emily Dickinson"],
  ["Full fathom five thy father lies.", "William Shakespeare"],
];

const home = "/home/";
const stay = 7500;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const svg = "http://www.w3.org/2000/svg";
const steps = document.querySelectorAll(".steps i");
const leafColors = ["#7e3226", "#8f3a2b", "#a2462f", "#6c2a22"];
const start = performance.now();
let leaving = false;

let last = -1;
try { last = Number(localStorage.getItem("quote") ?? -1); } catch {}
let pick = Math.floor(Math.random() * (last >= 0 ? quotes.length - 1 : quotes.length));
if (last >= 0 && pick >= last) pick += 1;
try { localStorage.setItem("quote", pick); } catch {}
const [line, author] = quotes[pick];
const caption = document.querySelector("figcaption");
document.querySelector("blockquote p").textContent = line;
caption.textContent = author;
caption.hidden = !author;

const random = (low, high) => low + Math.random() * (high - low);

function make(tag, attributes, parent) {
  const node = document.createElementNS(svg, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}

const spots = [];
const leaves = document.querySelector(".leaves");
for (const branch of document.querySelectorAll(".branch")) {
  const length = branch.getTotalLength();
  const count = Math.round(length / 9);
  for (let i = 0; i < count; i++) {
    const point = branch.getPointAtLength(random(length * 0.35, length));
    const x = point.x + random(-3, 3);
    const y = point.y + random(-3, 3);
    spots.push([x, y]);
    make("use", {
      href: "#leaf",
      fill: leafColors[i % leafColors.length],
      transform: `translate(${x} ${y}) rotate(${random(0, 360)}) scale(${random(0.8, 1.25)})`,
    }, leaves);
  }
}

const ridge = document.querySelector(".ridge");
const grass = document.querySelector(".grass");
const ridgeLength = ridge.getTotalLength();
for (let i = 0; i < 46; i++) {
  const { x, y } = ridge.getPointAtLength(random(0, ridgeLength));
  const tall = random(4, 11);
  const lean = random(-4, 5);
  const blade = make("path", {
    d: `M${x} ${y + 1}Q${x + lean * 0.3} ${y - tall * 0.6} ${x + lean} ${y - tall}`,
    "stroke-width": random(0.5, 0.9),
  }, grass);
  blade.style.animationDelay = `${random(-4, 0)}s`;
  blade.style.animationDuration = `${random(3.2, 5)}s`;
}

const stars = document.querySelector(".stars");
for (let i = 0; i < 22; i++) {
  const star = make("circle", {
    cx: random(150, 355),
    cy: random(8, 150),
    r: random(0.3, 0.8),
    fill: "#e8dcc4",
    opacity: 0.3,
  }, stars);
  star.style.animationDelay = `${random(-4, 0)}s`;
  star.style.animationDuration = `${random(3, 6)}s`;
}

const falling = document.querySelector(".falling");
function drop() {
  if (leaving) return;
  const [x, y] = spots[Math.floor(Math.random() * spots.length)];
  const holder = make("g", { transform: `translate(${x} ${y})` }, falling);
  const leaf = make("use", { href: "#leaf", fill: leafColors[Math.floor(random(0, 4))] }, holder);
  const ground = random(196, 218) - y;
  const drift = random(18, 60);
  const spin = random(-540, 540);
  const frames = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    frames.push({
      transform: `translate(${drift * t + Math.sin(t * Math.PI * 3) * 6}px, ${ground * t}px) rotate(${spin * t}deg)`,
      opacity: t < 0.1 ? t * 10 : t > 0.85 ? (1 - t) / 0.15 : 1,
    });
  }
  leaf.animate(frames, { duration: random(4200, 6500), easing: "linear" }).onfinish = () => holder.remove();
  setTimeout(drop, random(500, 1100));
}

function go() {
  if (leaving) return;
  leaving = true;
  document.body.classList.add("leaving");
  setTimeout(() => location.replace(home), still ? 0 : 800);
}

function frame(time) {
  const elapsed = time - start;
  const step = Math.min(Math.floor(elapsed / (stay / steps.length)), steps.length - 1);
  steps.forEach((light, index) => light.classList.toggle("lit", index === step));
  if (elapsed >= stay) go();
  else requestAnimationFrame(frame);
}

for (const eventName of ["click", "keydown"]) {
  document.addEventListener(eventName, go);
}

if (still) {
  steps[0].classList.add("lit");
  setTimeout(go, stay);
} else {
  setTimeout(drop, 600);
  requestAnimationFrame(frame);
}
