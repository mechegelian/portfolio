(() => {
  const scope = document.querySelector(".scope");
  const ctx = scope.querySelector("canvas").getContext("2d");
  if (!ctx) return;
  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function line(points, color, width = 1) {
    for (let i = 2; i < points.length; i += 2) {
      const x = points[i-2], y = points[i-1];
      const dx = points[i]-x, dy = points[i+1]-y;
      const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
      for (let j = 0; j <= steps; j++) {
        box(x+dx*j/steps, y+dy*j/steps, width, width, color);
      }
    }
  }
  const waves = [
    ["Sine", Math.sin],
    ["Square", a => Math.sign(Math.sin(a))],
    ["Triangle", a => 2*Math.asin(Math.sin(a))/Math.PI]
  ];
  let active = 0;
  function trace() {
    const [name, wave] = waves[active];
    // Ten divisions across, six high. Keep each pixel on the canvas grid.
    box(0,0,160,112,"#081713");
    box(3,3,154,106,"#0a241d");
    box(6,6,148,100,"#0b3025");
    for (let x=10;x<=150;x+=14) box(x,8,1,97,"#15503b");
    for (let y=14;y<=98;y+=14) box(6,y,148,1,"#15503b");
    box(6,56,148,1,"#39765a");
    box(80,6,1,100,"#39765a");
    for (let x=10;x<=150;x+=7) box(x,55,1,3,"#529271");
    const path = [];
    for (let x=0;x<=140;x++) {
      path.push(9+x,55-Math.round(30*wave(x*Math.PI/35)));
    }
    for (const [size,color] of [[9,"#66ff8809"],[5,"#389557"],[3,"#a3fc87"]]) {
      const offset = (size-3)/2;
      line(path.map(n => n-offset),color,size);
    }
    scope.querySelector("span").textContent = name + " wave";
    scope.title = "Switch to " + waves[(active+1)%waves.length][0].toLowerCase() + " wave";
  }
  scope.addEventListener("click", () => {
    active = (active+1) % waves.length;
    trace();
  });
  trace();
  scope.hidden = false;
})();
