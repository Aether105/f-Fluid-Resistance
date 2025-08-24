class Mover {
  constructor(x, y, m) {
    this.mass = m;
    this.radius = m * 8;
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
  }
  // Newton's 2nd law: F = M * A
  // or A = F / M
  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    this.acceleration.add(f);
  }

  update() {
    // Velocity changes according to acceleration.
    this.velocity.add(this.acceleration);
    // The Position changes by velocity.
    this.position.add(this.velocity);
    // Acceleration must be cleared each frame.
    this.acceleration.mult(0);
  }

  show() {
    stroke(0);
    strokeWeight(2);
    fill(127, 127);
    circle(this.position.x, this.position.y, this.radius * 2);
  }

  // Checks for bouncing off the bottom of the window.
  checkEdges() {
    if (this.position.y > height - this.radius) {
      this.velocity.y *= -0.9; // A little dampening when hitting the bottom.
      this.position.y = height - this.radius;
    }
  }
}