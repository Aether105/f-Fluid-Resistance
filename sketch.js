let movers = [];
let liquid;

function setup() {
  pos = createCanvas(640, 240);
  pos.center();
  reset();
  // Creates a liquid object.
  liquid = new Liquid(0, height / 2, width, height / 2, 0.1);
}

function draw() {
  background(230, 230, 230);

  // Draws the liquid.
  liquid.show();

  for (let i = 0; i < movers.length; i++) {
    // Is the Mover in the liquid?
    if (liquid.contains(movers[i])) {
      // Calculates the drag force.
      let dragForce = liquid.calculateDrag(movers[i]);
      // Applies the drag force to Mover.
      movers[i].applyForce(dragForce);
    }

    // Gravity is scaled by mass here.
    let gravity = createVector(0, 0.1 * movers[i].mass);
    // Applies gravity.
    movers[i].applyForce(gravity);

    // Updates and displays.
    movers[i].update();
    movers[i].show();
    movers[i].checkEdges();
  }
}

function mousePressed() {
  reset();
}

// Restarts all the Mover objects randomly.
function reset() {
  for (let i = 0; i < 9; i++) {
    movers[i] = new Mover(40 + i * 70, 0, random(0.5, 3));
  }
}
