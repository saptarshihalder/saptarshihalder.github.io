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
  ["Mother died today. Or maybe yesterday, I can't be sure.", "Albert Camus"],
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
const canvas = document.querySelector("canvas");
const pen = canvas.getContext("2d", { willReadFrequently: true });
const steps = document.querySelectorAll(".steps i");
const start = performance.now();
let leaving = false;
let lastFrame = -1;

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

function reach([x, y], angle, length) {
  return [x + Math.sin(angle) * length, y + Math.cos(angle) * length];
}

function stroke(points, width, color) {
  pen.strokeStyle = color;
  pen.lineWidth = width;
  pen.lineCap = "round";
  pen.lineJoin = "round";
  pen.beginPath();
  pen.moveTo(...points[0]);
  for (const point of points.slice(1)) pen.lineTo(...point);
  pen.stroke();
}

function dot([x, y], radius, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
  pen.fill();
}

function leg(hip, phase, color) {
  const thigh = Math.sin(phase) * 0.42;
  const bend = (1 + Math.sin(phase - 1.2)) * 0.38;
  const knee = reach(hip, thigh, 8);
  const ankle = reach(knee, thigh - bend, 8);
  stroke([hip, knee, ankle, [ankle[0] + 2.5, ankle[1]]], 3, color);
}

function arm(shoulder, phase, color) {
  const elbow = reach(shoulder, 0.25 - Math.sin(phase) * 0.22, 5);
  stroke([shoulder, elbow, reach(elbow, 0.05 - Math.sin(phase) * 0.18, 5)], 2.4, color);
}

function draw(cycle) {
  const phase = cycle * Math.PI * 2;
  const hip = [18, 30 - Math.max(0, Math.cos(phase * 2)) * 0.8];
  const shoulder = [hip[0] + 4.5, hip[1] - 10.5];
  const far = "#4a4c50";
  const near = "#5f6166";

  pen.clearRect(0, 0, canvas.width, canvas.height);
  leg(hip, phase + Math.PI, far);
  arm(shoulder, phase, far);
  stroke([hip, [hip[0] + 0.5, hip[1] - 6], shoulder], 6, near);
  dot([hip[0] + 2, hip[1] - 9], 4, near);
  dot([shoulder[0] + 3, shoulder[1] + 1.5], 3.2, near);
  leg(hip, phase, near);
  arm(shoulder, phase + Math.PI, near);

  const image = pen.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = image.data;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 110) {
      pixels[i + 3] = 0;
      continue;
    }
    pixels.set(pixels[i] > 84 ? [95, 97, 102] : [74, 76, 80], i);
    pixels[i + 3] = 255;
  }
  pen.putImageData(image, 0, 0);
}

function go() {
  if (leaving) return;
  leaving = true;
  document.body.classList.add("leaving");
  setTimeout(() => location.replace(home), still ? 0 : 600);
}

function frame(time) {
  const elapsed = time - start;
  const step = Math.min(Math.floor(elapsed / (stay / steps.length)), steps.length - 1);
  steps.forEach((light, index) => light.classList.toggle("lit", index === step));

  const tick = Math.floor(elapsed / 83);
  if (tick !== lastFrame) {
    lastFrame = tick;
    draw((elapsed / 1900) % 1);
  }

  if (elapsed >= stay) go();
  else requestAnimationFrame(frame);
}

for (const eventName of ["click", "keydown"]) {
  document.addEventListener(eventName, go);
}

if (still) {
  draw(0.15);
  steps[0].classList.add("lit");
  setTimeout(go, stay);
} else {
  requestAnimationFrame(frame);
}
