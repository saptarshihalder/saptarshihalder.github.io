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
  ["Quoth the Raven, 'Nevermore.'", "Edgar Allan Poe"],
  ["All that we see or seem is but a dream within a dream.", "Edgar Allan Poe"],
  ["The world is too much with us.", "William Wordsworth"],
  ["Though nothing can bring back the hour of splendour in the grass.", "William Wordsworth"],
  ["Remember me when I am gone away, gone far away into the silent land.", "Christina Rossetti"],
  ["Things fall apart; the centre cannot hold.", "W. B. Yeats"],
  ["Stop all the clocks, cut off the telephone.", "W. H. Auden"],
  ["They are not long, the weeping and the laughter.", "Ernest Dowson"],
  ["We are all in the gutter, but some of us are looking at the stars.", "Oscar Wilde"],
  ["The wind breathes lonely, longing to be seen. Sometimes, the soul has days like these.", "Angie Weiland-Crosby"],
  ["Dying is an art, like everything else.", "Sylvia Plath"],
  ["Is there no way out of the mind?", "Sylvia Plath"],
  ["The deeper that sorrow carves into your being, the more joy you can contain.", "Kahlil Gibran"],
  ["Never send to know for whom the bell tolls; it tolls for thee.", "John Donne"],
  ["Death, be not proud.", "John Donne"],
  ["Full fathom five thy father lies.", "William Shakespeare"],
  ["I am: yet what I am none cares or knows.", "John Clare"],
  ["The sedge has withered from the lake, and no birds sing.", "John Keats"],
  ["I have been half in love with easeful Death.", "John Keats"],
  ["My heart aches, and a drowsy numbness pains my sense.", "John Keats"],
  ["Joy, whose hand is ever at his lips bidding adieu.", "John Keats"],
  ["We look before and after, and pine for what is not.", "Percy Bysshe Shelley"],
  ["Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day.", "William Shakespeare"],
  ["When sorrows come, they come not single spies, but in battalions.", "William Shakespeare"],
  ["Give sorrow words. The grief that does not speak whispers the o'er-fraught heart, and bids it break.", "William Shakespeare"],
  ["I wasted time, and now doth time waste me.", "William Shakespeare"],
  ["Bare ruined choirs, where late the sweet birds sang.", "William Shakespeare"],
  ["Grief fills the room up of my absent child.", "William Shakespeare"],
  ["There is a pain so utter it swallows substance up.", "Emily Dickinson"],
  ["The heart asks pleasure first, and then, excuse from pain.", "Emily Dickinson"],
  ["I measure every grief I meet.", "Emily Dickinson"],
  ["My life closed twice before its close.", "Emily Dickinson"],
  ["I felt a funeral in my brain.", "Emily Dickinson"],
  ["Time does not bring relief; you all have lied who told me time would ease me of my pain.", "Edna St. Vincent Millay"],
  ["Too long a sacrifice can make a stone of the heart.", "W. B. Yeats"],
  ["And miles to go before I sleep.", "Robert Frost"],
  ["I will show you fear in a handful of dust.", "T. S. Eliot"],
  ["I had not thought death had undone so many.", "T. S. Eliot"],
  ["I have heard the mermaids singing, each to each. I do not think that they will sing to me.", "T. S. Eliot"],
  ["I was much further out than you thought, and not waving but drowning.", "Stevie Smith"],
  ["The first day after a death, the new absence is always the same.", "Philip Larkin"],
  ["The mass of men lead lives of quiet desperation.", "Henry David Thoreau"],
  ["Full many a flower is born to blush unseen.", "Thomas Gray"],
  ["The paths of glory lead but to the grave.", "Thomas Gray"],
  ["With rue my heart is laden for golden friends I had.", "A. E. Housman"],
  ["That is the land of lost content, I see it shining plain.", "A. E. Housman"],
  ["It is the blight man was born for, it is Margaret you mourn for.", "Gerard Manley Hopkins"],
  ["I wake and feel the fell of dark, not day.", "Gerard Manley Hopkins"],
  ["But O for the touch of a vanished hand, and the sound of a voice that is still!", "Alfred Tennyson"],
  ["So sad, so fresh, the days that are no more.", "Alfred Tennyson"],
  ["From childhood's hour I have not been as others were.", "Edgar Allan Poe"],
  ["Even the weariest river winds somewhere safe to sea.", "Algernon Charles Swinburne"],
  ["We mortal millions live alone.", "Matthew Arnold"],
  ["Oftentimes we call a man cold when he is only sad.", "Henry Wadsworth Longfellow"],
  ["Laugh, and the world laughs with you; weep, and you weep alone.", "Ella Wheeler Wilcox"],
  ["No one ever told me that grief felt so like fear.", "C. S. Lewis"],
  ["The leaves fall early this autumn, in wind.", "Ezra Pound"],
  ["Where are the snows of yesteryear?", "François Villon"],
  ["Tears from the depth of some divine despair rise in the heart, and gather to the eyes.", "Alfred Tennyson"],
  ["The curfew tolls the knell of parting day.", "Thomas Gray"],
  ["Its melancholy, long, withdrawing roar.", "Matthew Arnold"],
  ["No worst, there is none.", "Gerard Manley Hopkins"],
  ["Pain has an element of blank.", "Emily Dickinson"],
  ["Out, out, brief candle!", "William Shakespeare"],
  ["The day is cold, and dark, and dreary; it rains, and the wind is never weary.", "Henry Wadsworth Longfellow"],
  ["Into my heart an air that kills from yon far country blows.", "A. E. Housman"],
  ["How weary, stale, flat, and unprofitable seem to me all the uses of this world!", "William Shakespeare"],
  ["I am the self-consumer of my woes.", "John Clare"],
  ["And my soul from out that shadow that lies floating on the floor shall be lifted nevermore.", "Edgar Allan Poe"],
  ["Where youth grows pale, and spectre-thin, and dies.", "John Keats"],
  ["The bustle in a house the morning after death is solemnest of industries enacted upon earth.", "Emily Dickinson"],
  ["Out of the day and night a joy has taken flight.", "Percy Bysshe Shelley"],
];

const home = "/home/";
const stay = 8500;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.querySelector(".scene");
const view = canvas.getContext("2d");
const leafColors = ["#8c4636", "#7a382d", "#985440", "#6f342b", "#a4553c"];
const start = performance.now();
let leaving = false;

let last = -1;
try { last = Number(localStorage.getItem("quote") ?? -1); } catch {}
if (!(last >= 0 && last < quotes.length)) last = -1;
let pick = Math.floor(Math.random() * (last >= 0 ? quotes.length - 1 : quotes.length));
if (last >= 0 && pick >= last) pick += 1;
try { localStorage.setItem("quote", pick); } catch {}
const [line, author] = quotes[pick];
const caption = document.querySelector("figcaption");
document.querySelector("blockquote p").textContent = line;
caption.textContent = author;
caption.hidden = !author;

const random = (low, high) => low + Math.random() * (high - low);

function seeded(seed) {
  return (low, high) => {
    seed = (seed * 16807) % 2147483647;
    return low + (seed / 2147483647) * (high - low);
  };
}

let width, height, shore, size, tree, swing;
let land, mirror, mist;
let leaves = [];
let ripples = [];
let drops = [];

function layer(w, h, ratio) {
  const sheet = document.createElement("canvas");
  sheet.width = Math.ceil(w * ratio);
  sheet.height = Math.ceil(h * ratio);
  const pen = sheet.getContext("2d");
  pen.scale(ratio, ratio);
  return [sheet, pen];
}

function glow(pen, x, y, rx, ry, color, strength) {
  pen.save();
  pen.translate(x, y);
  pen.scale(1, ry / rx);
  const fill = pen.createRadialGradient(0, 0, 0, 0, 0, rx);
  fill.addColorStop(0, `rgba(${color}, ${strength})`);
  fill.addColorStop(0.35, `rgba(${color}, ${strength * 0.5})`);
  fill.addColorStop(0.7, `rgba(${color}, ${strength * 0.12})`);
  fill.addColorStop(1, `rgba(${color}, 0)`);
  pen.fillStyle = fill;
  pen.fillRect(-rx, -rx, rx * 2, rx * 2);
  pen.restore();
}

function paintSky(pen) {
  const sky = pen.createLinearGradient(0, 0, 0, shore);
  sky.addColorStop(0, "#090c12");
  sky.addColorStop(0.45, "#151b24");
  sky.addColorStop(0.8, "#29323d");
  sky.addColorStop(1, "#3a444f");
  pen.fillStyle = sky;
  pen.fillRect(0, 0, width, shore);

  const x = Math.min(swing.x + size * 0.36, width * 0.8);
  const y = shore - size * 0.78;
  glow(pen, x, y, size * 0.85, size * 0.7, "150, 166, 184", 0.34);
  glow(pen, x, y, size * 0.1, size * 0.1, "214, 222, 230", 0.75);

  const rand = seeded(91);
  for (let i = 0; i < 16; i++) {
    const span = size * rand(0.4, 1);
    glow(pen, rand(0, width), shore * rand(0, 0.62), span, span * rand(0.1, 0.22), i % 3 ? "10, 13, 19" : "96, 110, 126", i % 3 ? 0.5 : 0.12);
  }
}

function paintHills(pen) {
  const hills = [
    { lift: 0.25, rough: 0.075, color: "#2e3843", haze: 0.24 },
    { lift: 0.15, rough: 0.055, color: "#232b35", haze: 0.2 },
    { lift: 0.06, rough: 0.03, color: "#181e26", haze: 0.14 },
  ];
  hills.forEach(({ lift, rough, color, haze }, index) => {
    const phase = index * 2.3 + 0.8;
    pen.beginPath();
    pen.moveTo(0, shore);
    for (let x = 0; x <= width + 4; x += 4) {
      const t = (x - width / 2) / size;
      const wave = Math.sin(t * 1.5 + phase) + Math.sin(t * 3.7 + phase * 2) * 0.4 + Math.sin(t * 11 + phase) * 0.07;
      pen.lineTo(x, shore - size * (lift + wave * rough));
    }
    pen.lineTo(width, shore);
    pen.fillStyle = color;
    pen.fill();
    for (let x = 0; x < width + size; x += size * 0.7) {
      glow(pen, x + index * 60, shore - size * 0.02, size * 0.75, size * 0.13, "134, 149, 165", haze);
    }
  });
}

function paintTree(pen) {
  const rand = seeded(4177);
  const tips = [];
  pen.strokeStyle = pen.fillStyle = "#06080b";
  pen.lineCap = "round";

  function grow(x, y, angle, length, thick) {
    if (thick < 0.0009 || length < 0.015) return;
    const parts = 9;
    for (let i = 0; i < parts; i++) {
      const droop = thick < 0.006 ? 0.07 : 0;
      angle += rand(-0.17, 0.17) + Math.cos(angle) * droop;
      const nx = x + Math.cos(angle) * length / parts;
      const ny = y + Math.sin(angle) * length / parts;
      pen.lineWidth = Math.max(size * thick * (1 - i / parts * 0.82), 0.45);
      pen.beginPath();
      pen.moveTo(x, y);
      pen.lineTo(nx, ny);
      pen.stroke();
      x = nx;
      y = ny;
      if (i > 1 && rand(0, 1) < 0.62) {
        const side = rand(0, 1) < 0.5 ? -1 : 1;
        grow(x, y, angle + side * rand(0.4, 0.95), length * rand(0.38, 0.62), thick * (1 - i / parts * 0.82) * 0.52);
      }
    }
  }

  const at = (x, y) => [tree.x + x * size, tree.y - y * size];
  pen.beginPath();
  pen.moveTo(...at(-0.075, -0.02));
  pen.bezierCurveTo(...at(-0.025, 0.05), ...at(-0.05, 0.22), ...at(-0.02, 0.4));
  pen.bezierCurveTo(...at(0, 0.5), ...at(0.01, 0.55), ...at(0.03, 0.62));
  pen.lineTo(...at(0.05, 0.61));
  pen.bezierCurveTo(...at(0.03, 0.52), ...at(0.035, 0.48), ...at(0.03, 0.4));
  pen.bezierCurveTo(...at(0.01, 0.22), ...at(0.025, 0.07), ...at(0.09, -0.02));
  pen.fill();

  const limb = [[0, 0.44], [0.14, 0.62], [0.3, 0.63], [0.66, 0.57]];
  const curve = (t, axis) => {
    const u = 1 - t;
    return u * u * u * limb[0][axis] + 3 * u * u * t * limb[1][axis] + 3 * u * t * t * limb[2][axis] + t * t * t * limb[3][axis];
  };
  for (let i = 0; i < 60; i++) {
    const t = i / 60;
    pen.lineWidth = size * (0.036 * (1 - t) + 0.005);
    pen.beginPath();
    pen.moveTo(...at(curve(t, 0), curve(t, 1)));
    pen.lineTo(...at(curve(t + 1 / 60, 0), curve(t + 1 / 60, 1)));
    pen.stroke();
    if (i > 14 && i % 6 === 0) {
      grow(...at(curve(t, 0), curve(t, 1)), rand(-1.5, -0.5), rand(0.12, 0.24) * size, 0.013 * (1 - t) + 0.004);
    }
    if (i > 20 && i % 9 === 0) {
      const drop = rand(0.02, 0.045);
      const [x, y] = at(curve(t, 0), curve(t, 1));
      pen.lineWidth = 0.7;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.quadraticCurveTo(x + size * 0.008, y + size * drop * 0.6, x + size * 0.004, y + size * drop);
      pen.stroke();
      tips.push([x + size * 0.004, y + size * drop]);
    }
  }
  tips.push(at(0.66, 0.57));

  grow(...at(0.035, 0.6), -1.25, 0.36 * size, 0.024);
  grow(...at(0.02, 0.56), -1.95, 0.34 * size, 0.02);
  grow(...at(-0.01, 0.46), -2.55, 0.34 * size, 0.017);
  grow(...at(-0.02, 0.36), -2.8, 0.2 * size, 0.009);
  return tips;
}

function paintBank(pen) {
  const rand = seeded(733);
  const reach = tree.x + size * 0.92;
  const top = (x) => {
    const t = Math.min(Math.max((reach - x) / (size * 0.95), 0), 1);
    return shore - size * 0.04 * t * t * (3 - 2 * t) - Math.sin(x / size * 9) * size * 0.003 * t;
  };
  pen.fillStyle = pen.strokeStyle = "#06080b";
  pen.beginPath();
  pen.moveTo(0, shore);
  for (let x = 0; x <= reach; x += 3) pen.lineTo(x, top(x));
  pen.lineTo(reach, shore);
  pen.fill();
  const blades = Math.round(reach / size * 190);
  for (let i = 0; i < blades; i++) {
    const x = rand(0, reach - size * 0.06);
    const tall = size * rand(0.008, 0.034);
    const lean = size * rand(-0.006, 0.02);
    pen.lineWidth = rand(0.4, 1);
    pen.beginPath();
    pen.moveTo(x, top(x) + 1);
    pen.quadraticCurveTo(x, top(x) - tall * 0.7, x + lean, top(x) - tall);
    pen.stroke();
  }
}

function build() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  width = innerWidth;
  height = innerHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  view.setTransform(ratio, 0, 0, ratio, 0, 0);

  shore = Math.round(height * (height < 480 ? 0.58 : 0.64));
  size = Math.min(shore * 0.9, width * 1.1);
  tree = { x: Math.max(width / 2 - size * 0.42, width * 0.17), y: shore - size * 0.035 };
  swing = { x: tree.x + size * 0.42, y: tree.y - size * 0.603, rope: size * 0.47, seat: size * 0.088 };

  let pen;
  [land, pen] = layer(width, shore, ratio);
  paintSky(pen);
  paintHills(pen);
  const tips = paintTree(pen);
  paintBank(pen);

  [mirror, pen] = layer(width, shore, ratio);
  pen.translate(0, shore);
  pen.scale(1, -1);
  pen.drawImage(land, 0, 0, width, shore);

  [mist, pen] = layer(width, size * 0.5, 0.5);
  const rand = seeded(57);
  for (let i = 0; i < 9; i++) {
    const x = rand(0, width);
    const y = size * rand(0.2, 0.34);
    const rx = size * rand(0.3, 0.6);
    for (const shift of [-width, 0, width]) glow(pen, x + shift, y, rx, size * rand(0.05, 0.13), "146, 160, 176", 0.13);
  }

  const kept = leaves;
  leaves = leafColors.map((color, index) => {
    const [x, y] = tips[index % tips.length];
    return {
      x, y, color,
      leave: 900 + index * 1000,
      time: random(2700, 3300),
      drift: size * random(0.06, 0.2),
      spin: random(-5, 5),
      tilt: random(0.9, 1.7),
      land: shore + size * random(0.03, 0.1),
      ...(kept[index] && { landed: kept[index].landed }),
    };
  });
  ripples = [];
  drops = Array.from({ length: Math.round(Math.min(width * height / 5200, 260)) }, () => {
    const near = Math.random() ** 2;
    return {
      x: random(-0.1, 1.1) * width,
      y: random(-0.1, 1) * height,
      long: 9 + near * 26,
      speed: 0.55 + near * 0.75,
      alpha: 0.07 + near * 0.13,
    };
  });
}

function drawSwing(sway) {
  const { x, y, rope, seat } = swing;
  view.save();
  view.translate(x, y);
  view.rotate(sway);
  view.strokeStyle = view.fillStyle = "#06080b";
  view.lineWidth = Math.max(size * 0.0026, 0.9);
  view.beginPath();
  view.moveTo(-seat * 0.42, -size * 0.004);
  view.lineTo(-seat * 0.46, rope);
  view.moveTo(seat * 0.42, size * 0.006);
  view.lineTo(seat * 0.46, rope + size * 0.009);
  view.stroke();
  view.translate(0, rope + size * 0.0045);
  view.rotate(0.1);
  view.fillRect(-seat * 0.62, 0, seat * 1.24, Math.max(size * 0.011, 2));
  view.restore();
}

function drawLeaf(x, y, angle, color, squash = 1) {
  const length = Math.max(size * 0.017, 6);
  view.save();
  view.translate(x, y);
  view.scale(1, squash);
  view.rotate(angle);
  view.fillStyle = color;
  view.beginPath();
  view.moveTo(0, 0);
  view.quadraticCurveTo(length * 0.4, -length * 0.42, length, 0);
  view.quadraticCurveTo(length * 0.4, length * 0.42, 0, 0);
  view.fill();
  view.restore();
}

function drawLeaves(elapsed) {
  for (const leaf of leaves) {
    const t = still ? 0 : Math.min((elapsed - leaf.leave) / leaf.time, 1);
    if (t <= 0) {
      drawLeaf(leaf.x, leaf.y, leaf.tilt + Math.sin(elapsed / 420 + leaf.x) * 0.14, leaf.color);
      continue;
    }
    const x = leaf.x + leaf.drift * t + Math.sin(t * 9) * size * 0.022;
    const y = leaf.y + (leaf.land - leaf.y) * (t * 0.75 + t * t * 0.25);
    if (t < 1) {
      drawLeaf(x, y, leaf.tilt + leaf.spin * t, leaf.color, 0.55 + Math.abs(Math.cos(t * 11)) * 0.45);
      continue;
    }
    if (!leaf.landed) {
      leaf.landed = elapsed;
      ripples.push({ x, y, born: elapsed, reach: size * 0.09, life: 3200, alpha: 0.42 });
      ripples.push({ x, y, born: elapsed + 380, reach: size * 0.06, life: 2800, alpha: 0.3 });
    }
    const afloat = elapsed - leaf.landed;
    drawLeaf(x + afloat * 0.0022, y + Math.sin(afloat / 700) * 0.7, leaf.tilt + leaf.spin, leaf.color, 0.34);
  }
}

function drawWater(elapsed, sway) {
  const depth = height - shore;
  view.fillStyle = "#0a0d12";
  view.fillRect(0, shore, width, depth);
  const scale = mirror.height / shore;
  const stretch = 0.86;
  let y = 0;
  while (y < depth) {
    const thick = 1.5 + y / depth * 3;
    const from = Math.min(y / stretch, shore - thick);
    const bend = (Math.sin(y * 0.22 - elapsed / 620) + Math.sin(y * 0.071 + elapsed / 1100) * 1.4) * (0.35 + y / depth * 2.6);
    view.drawImage(mirror, 0, from * scale, mirror.width, thick / stretch * scale, bend - 8, shore + y, width + 16, thick + 0.6);
    y += thick;
  }

  view.save();
  view.beginPath();
  view.rect(0, shore, width, depth);
  view.clip();
  view.globalAlpha = 0.6;
  view.translate(Math.sin(elapsed / 800) * 1.5, shore * (1 + stretch));
  view.scale(1, -stretch);
  drawSwing(sway);
  view.restore();

  const shade = view.createLinearGradient(0, shore, 0, height);
  shade.addColorStop(0, "rgba(9, 12, 17, .28)");
  shade.addColorStop(0.5, "rgba(8, 10, 15, .66)");
  shade.addColorStop(1, "rgba(6, 8, 12, .94)");
  view.fillStyle = shade;
  view.fillRect(0, shore, width, depth);
}

function drawRipples(elapsed) {
  const depth = height - shore;
  if (!still && Math.random() < Math.min(width / 1400, 0.7)) {
    const near = Math.random();
    ripples.push({
      x: random(0, width),
      y: shore + 3 + near * depth,
      born: elapsed,
      reach: 5 + near * 24,
      life: random(900, 1600),
      alpha: 0.2,
    });
  }
  view.lineWidth = 0.8;
  ripples = ripples.filter((ring) => elapsed - ring.born < ring.life);
  for (const ring of ripples) {
    const t = (elapsed - ring.born) / ring.life;
    if (t < 0) continue;
    const reach = ring.reach * (1 - (1 - t) ** 2);
    view.strokeStyle = `rgba(178, 192, 206, ${ring.alpha * (1 - t)})`;
    view.beginPath();
    view.ellipse(ring.x, ring.y, reach, reach * 0.24, 0, 0, Math.PI * 2);
    view.stroke();
  }
}

function drawRain(delta) {
  const slant = 0.09;
  view.lineWidth = 0.8;
  for (const drop of drops) {
    drop.y += drop.speed * delta;
    drop.x -= drop.speed * delta * slant;
    if (drop.y > height) {
      drop.y = random(-80, -10);
      drop.x = random(0, 1.1) * width;
    }
    view.strokeStyle = `rgba(176, 190, 205, ${drop.alpha})`;
    view.beginPath();
    view.moveTo(drop.x, drop.y);
    view.lineTo(drop.x + drop.long * slant, drop.y - drop.long);
    view.stroke();
  }
}

function draw(elapsed, delta) {
  const sway = Math.sin(elapsed / 1050) * 0.055 + Math.sin(elapsed / 2700) * 0.02;
  view.drawImage(land, 0, 0, width, shore);
  drawSwing(sway);
  drawWater(elapsed, sway);
  const slide = (elapsed * 0.009) % width;
  view.drawImage(mist, slide, shore - size * 0.3, width, size * 0.5);
  view.drawImage(mist, slide - width, shore - size * 0.3, width, size * 0.5);
  drawRipples(elapsed);
  drawLeaves(elapsed);
  drawRain(delta);
}

function go() {
  if (leaving) return;
  leaving = true;
  document.body.classList.add("leaving");
  setTimeout(() => location.replace(home), still ? 0 : 1200);
}

let before = start;
function frame(time) {
  const elapsed = Math.max(time - start, 0);
  draw(elapsed, Math.min(Math.max(time - before, 0), 50));
  before = time;
  if (elapsed >= stay) go();
  requestAnimationFrame(frame);
}

for (const eventName of ["click", "keydown"]) {
  document.addEventListener(eventName, go);
}

addEventListener("resize", () => {
  build();
  if (still) draw(0, 0);
});

build();
if (still) {
  draw(0, 0);
  setTimeout(go, stay);
} else {
  requestAnimationFrame(frame);
}
