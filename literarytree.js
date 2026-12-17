let show = { 2:false,3:false,4:false,5:false,6:false,7:false,8:false,9:false,10:false,11:false,12:false };

let titles = {
  1:"The Bell Jar",
  2:"Zipper Mouth",
  3:"My Year of Rest and Relaxation",
  4:"Chelsea Girls",
  5:"Kathy Acker's Don Quixote",
  6:"Paradise Rot",
  7:"Death in Her Hands",
  8:"Slow Days, Fast Company",
  9:"Walking Through Clear Water",
  10:"Bad Behavior",
  11:"The Argonauts",
  12:"Geek Love"
};

let styles = {
  1:  { cover:[132,47,66],  spine:[90,30,45],   font:"Georgia" },
  2:  { cover:[38,70,83],   spine:[22,48,60],   font:"Helvetica" },
  3:  { cover:[181,131,62], spine:[130,92,40],  font:"Courier New" },
  4:  { cover:[74,93,35],   spine:[50,65,22],   font:"Palatino" },
  5:  { cover:[120,60,120], spine:[85,40,85],   font:"Didot" },
  6:  { cover:[196,86,58],  spine:[140,58,38],  font:"Futura" },
  7:  { cover:[54,89,120],  spine:[35,62,85],   font:"Baskerville" },
  8:  { cover:[170,140,60], spine:[120,98,40],  font:"Menlo" },
  9:  { cover:[90,120,90],  spine:[60,85,60],   font:"Times New Roman" },
  10: { cover:[150,50,90],  spine:[105,32,62],  font:"Avenir" },
  11: { cover:[60,110,140], spine:[40,80,105],  font:"Charter" },
  12: { cover:[140,90,50],  spine:[100,62,32],  font:"Optima" }
};

let pos = {
  1:[700,600],
  2:[400,450], 3:[1000,450],
  4:[170,270], 5:[560,280], 6:[840,280], 7:[1230,270],
  8:[80,90], 9:[440,90], 10:[700,120], 11:[960,90], 12:[1320,90]
};

function setup() {
  let canvas = createCanvas(1400, 750);
  canvas.parent("literary-tree");
  textFont("Georgia");
}

function draw() {
  background(239, 230, 211);

  // Ground line
  stroke(132, 47, 66);
  strokeWeight(3);
  line(500, 680, 900, 680);

  // Branches
  strokeWeight(6);
  if (show[2]) line(700,600,400,450);
  if (show[3]) line(700,600,1000,450);
  if (show[4]) line(400,450,170,270);
  if (show[5]) line(400,450,560,280);
  if (show[6]) line(1000,450,840,280);
  if (show[7]) line(1000,450,1230,270);
  if (show[8]) line(170,270,80,90);
  if (show[9]) line(560,280,440,90);
  if (show[10]) line(560,280,700,120);
  if (show[11]) line(840,280,960,90);
  if (show[12]) line(1230,270,1320,90);

  // Books
  book(1, pos[1]);
  if (show[2])  book(2, pos[2]);
  if (show[3])  book(3, pos[3]);
  if (show[4])  book(4, pos[4]);
  if (show[5])  book(5, pos[5]);
  if (show[6])  book(6, pos[6]);
  if (show[7])  book(7, pos[7]);
  if (show[8])  book(8, pos[8]);
  if (show[9])  book(9, pos[9]);
  if (show[10]) book(10, pos[10]);
  if (show[11]) book(11, pos[11]);
  if (show[12]) book(12, pos[12]);

  noStroke();
  fill(68, 59, 50);
  textAlign(CENTER);
  textSize(18);
  text("CLICK A BOOK TO DISCOVER ANOTHER", 700, 725);
}

function book(n, p) {
  let x = p[0], y = p[1];
  let s = styles[n];
  let w = 110;
  let h = 155;

  // Shadow
  noStroke();
  fill(0, 30);
  rectMode(CENTER);
  rect(x + 5, y + 6, w, h);

  // Cover
  fill(s.cover[0], s.cover[1], s.cover[2]);
  stroke(40, 30, 20);
  strokeWeight(2);
  rectMode(CENTER);
  rect(x, y, w, h);

  // Spine
  noStroke();
  fill(s.spine[0], s.spine[1], s.spine[2]);
  rect(x - w/2 + 10, y, 20, h);

  // Page edge
  fill(247, 241, 230);
  rect(x + w/2 - 5, y, 8, h - 8);

  // Title — wrap and shrink to fit
  fill(247, 241, 230);
  textAlign(CENTER, CENTER);
  textFont(s.font);
  drawTitle(titles[n], x + 2, y, w - 36, h - 30);

  // Outline
  noFill();
  stroke(40, 30, 20);
  strokeWeight(2);
  rect(x, y, w, h);
}

function drawTitle(str, cx, cy, maxW, maxH) {
  if (!str) return;

  // Try sizes from big to small
  for (let size = 13; size >= 7; size--) {
    textSize(size);
    let lines = wrapText(str, maxW);
    let lineH = size * 1.15;
    let totalH = lines.length * lineH;

    if (totalH <= maxH) {
      let startY = cy - ((lines.length - 1) * lineH) / 2;
      for (let i = 0; i < lines.length; i++) {
        text(lines[i], cx, startY + i * lineH);
      }
      return;
    }
  }

  // Fallback: smallest size, still wrap
  textSize(7);
  let lines = wrapText(str, maxW);
  let lineH = 7 * 1.15;
  let startY = cy - ((lines.length - 1) * lineH) / 2;
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], cx, startY + i * lineH);
  }
}

function wrapText(str, maxW) {
  let words = str.split(" ");
  let lines = [];
  let line = "";

  for (let w of words) {
    let test = line ? line + " " + w : w;
    if (textWidth(test) <= maxW) {
      line = test;
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function mousePressed() {
  if (dist(mouseX, mouseY, 700, 600) < 75) { show[2] = true; show[3] = true; }
  if (show[2] && dist(mouseX, mouseY, 400, 450) < 75) { show[4] = true; show[5] = true; }
  if (show[3] && dist(mouseX, mouseY, 1000, 450) < 75) { show[6] = true; show[7] = true; }
  if (show[4] && dist(mouseX, mouseY, 170, 270) < 75) { show[8] = true; }
  if (show[5] && dist(mouseX, mouseY, 560, 280) < 75) { show[9] = true; show[10] = true; }
  if (show[6] && dist(mouseX, mouseY, 840, 280) < 75) { show[11] = true; }
  if (show[7] && dist(mouseX, mouseY, 1230, 270) < 75) { show[12] = true; }
}