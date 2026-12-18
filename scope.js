// Draw on a low-resolution pixel grid, including the sloping cabinet faces.
(() => {
  const scope = document.querySelector(".scope");
  const ctx = scope.querySelector("canvas").getContext("2d");
  if (!ctx) return;
  const ink = "#0a1015", shade = "#303843", steel = "#64727d";
  const silver = "#a7b3b6", light = "#dce4d9", lime = "#9cff86";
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
  // Rubber feet, cast shadow and top and side vents.
  for (let y = 0; y < 26; y++) {
    box(6+y*2, 124-y, 139, 18, "#050809");
  }
  for (let y = 0; y < 26; y++) {
    box(13+y*2, 43-y, 130, 2, y === 25 ? light : "#829097");
    box(142+y*2, 43-y, 2, 89, y%10 === 0 ? "#414c58" : shade);
  }
  for (let x=0; x<27; x++) {
    line([30+3*x,36,48+3*x,27],shade);
    line([30+3*x,37,48+3*x,28],silver);
  }
  for (let x=0; x<11; x++) {
    box(154+3*x,59-1.5*x,2,34,ink);
    box(156+3*x,59-1.5*x,1,34,"#4a5562");
  }
  line([144,44,192,20,192,106,144,130],steel,2);
  line([145,46,190,23],silver);
  line([145,119,189,97],ink);
  for (const x of [23,119]) {
    box(x,132,17,6,shade);
    box(x+1,135,14,3,steel);
  }
  // Front bezel.
  box(11,44,134,89,ink);
  box(13,42,130,90,steel);
  box(13,43,130,85,silver);
  box(14,42,128,2,light);
  box(13,45,2,82,light);
  box(17,47,122,78,shade);
  box(18,48,120,76,"#bbc5bd");
  box(19,49,76,62,ink);
  box(21,51,72,58,shade);
  box(22,52,70,55,"#46515b");
  box(24,54,66,51,ink);
  box(26,56,62,47,"#09271f");
  box(19,112,76,11,steel);
  for (let i=0;i<7;i++) {
    box(22+i*10,115,8,6,shade);
    box(22+i*10,114,7,5,i===0?lime:i===6?"#ffad63":silver);
    box(22+i*10,114,7,1,light);
  }
  function dial(x,y,r) {
    for (let a=0;a<15;a++) {
      const angle=2.4+a*0.33;
      box(x+Math.cos(angle)*(r+2),y+Math.sin(angle)*(r+2),1,2,shade);
    }
    for (const [offset,radius,c] of [[2,r+1,steel],[0,r,ink],[-1,r-1,shade],[-2,r-2,steel]]) {
      for (let j=-radius;j<=radius;j++) {
        const w=Math.round(Math.sqrt(radius*radius-j*j));
        box(x-w,y+j+offset,2*w+1,1,c);
      }
    }
    line([x,y-2,x+3,y-r],light,2);
  }
  box(97,49,40,8,shade);
  for (let i=0;i<9;i++) box(100+4*i,51,2,4,i<6?lime:steel);
  dial(107,70,7); dial(127,70,7);
  box(98,82,38,1,steel);
  dial(107,94,6); dial(127,94,6);
  for (const x of [100,120]) {
    box(x,105,14,3,shade);
    box(x+1,105,12,2,x===100?"#ffc164":"#7ee5da");
    box(x+1,111,12,10,steel);
    box(x+3,110,8,12,shade);
    box(x+4,113,6,6,ink);
  }
  // Probe lead.
  const cable = [105,115,105,137,109,141,166,141,171,146,171,151,166,156,73,156,65,151];
  line(cable,ink,5);
  line(cable,steel,3);
  line(cable,shade);
  box(103,114,8,10,ink);
  box(104,115,5,8,steel);
  line([31,143,69,152],ink,6);
  line([31,143,69,152],steel,3);
  line([31,143,65,151],silver);
  line([19,143,31,146],light,2);
  box(33,140,4,12,shade);
  box(37,141,3,11,lime);
  for (const [x,y,s] of [[18,19,3],[158,8,2],[189,138,3],[7,103,1],[96,8,1]]) {
    box(x-s,y,2*s+1,1,lime);
    box(x,y-s,1,2*s+1,lime);
  }

  const waves = [
    ["Sine", Math.sin],
    ["Square", a => Math.sign(Math.sin(a))],
    ["Triangle", a => 2*Math.asin(Math.sin(a))/Math.PI]
  ];
  let active = 0;
  function trace() {
    const [name, wave] = waves[active];
    box(27,57,60,45,"#0b3025");
    for (let x=29;x<87;x+=7) box(x,57,1,45,"#17513a");
    for (let y=59;y<102;y+=7) box(27,y,60,1,"#17513a");
    box(27,80,60,1,"#357655");
    box(57,57,1,45,"#357655");
    const path = [];
    for (let x=0;x<57;x++) path.push(28+x,Math.round(79-15*wave(x*Math.PI/14+0.2)));
    line(path,"#248b4a",3);
    line(path,lime,2);
    for (let x=0;x<3;x++) box(106+6*x,84,4,2,x===active?"#20884a":steel);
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
