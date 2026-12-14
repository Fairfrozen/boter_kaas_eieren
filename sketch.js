// het bord heeft 9 vakjes
// 0 = leeg, 1 = speler 1 (blauw), 2 = speler 2 (rood)
let bord = [0, 0, 0, 0, 0, 0, 0, 0, 0];

// wie is er aan de beurt, speler 1 begint
let beurt = 1;

// 0 = nog geen winnaar, 1 of 2 = die speler heeft gewonnen, 3 = gelijkspel
let winnaar = 0;

// waar het bord staat en hoe groot een vakje is
let bordX = 45;
let bordY = 100;
let vakGrootte = 120;

let klikGeluid;

function setup() {
  createCanvas(450, 520);

  // het geluid dat je hoort als je een vakje kiest
  klikGeluid = createAudio('klik.wav');

  // knop om opnieuw te beginnen
  let knop = createButton('Opnieuw spelen');
  knop.mousePressed(opnieuw);
}

function draw() {
  // de achtergrond krijgt de kleur van de speler die aan de beurt is
  if (winnaar == 3) {
    background(200);
  } else if (beurt == 1) {
    background(170, 205, 255);
  } else {
    background(255, 180, 180);
  }

  tekenTekst();
  tekenBord();
}

function tekenTekst() {
  fill(40);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(26);

  // bovenaan staat wie er aan de beurt is of wie er gewonnen heeft
  if (winnaar == 1) {
    text('Speler 1 (blauw) heeft gewonnen!', width / 2, 50);
  } else if (winnaar == 2) {
    text('Speler 2 (rood) heeft gewonnen!', width / 2, 50);
  } else if (winnaar == 3) {
    text('Gelijkspel!', width / 2, 50);
  } else if (beurt == 1) {
    text('Speler 1 (blauw) is aan de beurt', width / 2, 50);
  } else {
    text('Speler 2 (rood) is aan de beurt', width / 2, 50);
  }

  textSize(16);
  text('Druk op R om opnieuw te beginnen', width / 2, 490);
}

function tekenBord() {
  // loop door alle rijen en kolommen
  for (let rij = 0; rij < 3; rij++) {
    for (let kolom = 0; kolom < 3; kolom++) {
      let nummer = rij * 3 + kolom;
      let x = bordX + kolom * vakGrootte;
      let y = bordY + rij * vakGrootte;

      // kies de kleur van het vakje
      if (bord[nummer] == 1) {
        fill(30, 100, 230);
      } else if (bord[nummer] == 2) {
        fill(220, 40, 40);
      } else {
        fill(255);

        // hover: een leeg vakje krijgt een lichte kleur als de muis erop staat
        if (winnaar == 0 && muisOpVakje(x, y)) {
          if (beurt == 1) {
            fill(200, 225, 255);
          } else {
            fill(255, 210, 210);
          }
        }
      }

      stroke(40);
      strokeWeight(3);
      rect(x, y, vakGrootte, vakGrootte, 10);
    }
  }
}

// kijkt of de muis op het vakje staat dat begint op x en y
function muisOpVakje(x, y) {
  if (mouseX > x && mouseX < x + vakGrootte && mouseY > y && mouseY < y + vakGrootte) {
    return true;
  }
  return false;
}

function mousePressed() {
  // als het spel al klaar is kun je niks meer plaatsen
  if (winnaar != 0) {
    return;
  }

  for (let rij = 0; rij < 3; rij++) {
    for (let kolom = 0; kolom < 3; kolom++) {
      let nummer = rij * 3 + kolom;
      let x = bordX + kolom * vakGrootte;
      let y = bordY + rij * vakGrootte;

      // alleen als er op dit vakje is geklikt en het nog leeg is
      if (muisOpVakje(x, y) && bord[nummer] == 0) {
        bord[nummer] = beurt;
        klikGeluid.play();

        checkWinnaar();

        // als het spel nog niet klaar is, is de andere speler aan de beurt
        if (winnaar == 0) {
          if (beurt == 1) {
            beurt = 2;
          } else {
            beurt = 1;
          }
        }

        return;
      }
    }
  }
}

function checkWinnaar() {
  // de drie rijen
  checkDrie(0, 1, 2);
  checkDrie(3, 4, 5);
  checkDrie(6, 7, 8);

  // de drie kolommen
  checkDrie(0, 3, 6);
  checkDrie(1, 4, 7);
  checkDrie(2, 5, 8);

  // de twee diagonalen
  checkDrie(0, 4, 8);
  checkDrie(2, 4, 6);

  // als niemand gewonnen heeft en alles vol is, is het gelijkspel
  if (winnaar == 0) {
    let vol = true;
    for (let i = 0; i < 9; i++) {
      if (bord[i] == 0) {
        vol = false;
      }
    }
    if (vol) {
      winnaar = 3;
    }
  }
}

// kijkt of drie vakjes van dezelfde speler zijn
function checkDrie(a, b, c) {
  if (bord[a] != 0 && bord[a] == bord[b] && bord[b] == bord[c]) {
    winnaar = bord[a];
  }
}

// zet alles terug naar het begin
function opnieuw() {
  for (let i = 0; i < 9; i++) {
    bord[i] = 0;
  }
  beurt = 1;
  winnaar = 0;
}

function keyPressed() {
  if (key == 'r' || key == 'R') {
    opnieuw();
  }
}
