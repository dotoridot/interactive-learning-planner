
"use strict";

function drawExposure(canvas, velocity, denominator) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const rectangle = (color,x,y,w,h) => {ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  const scenery = ctx.createLinearGradient(0,0,0,height);
  scenery.addColorStop(0,"#d6e2e0");
  scenery.addColorStop(.59,"#f1ede0");
  scenery.addColorStop(1,"#878782");
  rectangle(scenery,0,0,width,height);
  rectangle("#b8bfb1",0,139,width,81);
  rectangle("#c9c5b7",0,167,width,75);
  for (let x=0; x<width; x+=58) {
    rectangle("#b0afa3",x,165,1,60);
    rectangle("#ddd8c9",x+1,169,1,55);
  }
  rectangle("#9fa79a",0,222,width,17);
  rectangle("#d5d1c4",0,238,width,19);
  const road = ctx.createLinearGradient(0,237,0,height);
  road.addColorStop(0,"#9e9e97");
  road.addColorStop(1,"#777b78");
  rectangle(road,0,257,width,height-257);
  rectangle("#ebebdb",0,260,width,2);
  rectangle("#5a605c",0,358,width,2);
  for(let x=0;x<width;x+=134) rectangle("#c3c2af",x,346,63,4);

  function oval(x,y,rx,ry,color) {
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
  }
  function foliage(x,y,r) {
    for(let i=0;i<15;i++){
      const angle=i*2.39996;
      const radius=r*(.29+.7*Math.sqrt(i/15));
      oval(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,r*.37,r*.23,
        ["#737d68","#859177","#98a184","#a9ad91","#677362"][i%5]);
    }
  }
  rectangle("#696358",104,58,16,177);rectangle("#857c68",120,65,5,165);
  rectangle("#665f54",670,36,21,195);rectangle("#92836c",691,89,6,143);
  foliage(106,61,115);foliage(673,43,139);
  oval(586,240,97,7,"#939488");
  rectangle("#414741",510,194,7,48);
  rectangle("#414741",636,194,7,48);
  rectangle("#645d4c",505,177,143,11);
  rectangle("#857a61",505,189,143,9);
  rectangle("#564f41",499,210,156,9);
  rectangle("#83775d",500,208,154,3);

  let seed = 367;
  for (let i=0;i<6400;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const x=seed%width,y=(seed>>>13)%height;
    rectangle(i%3 ? "#2e2c2a0e" : "#ffffff23",x,y,1+(i%7===0),1);
  }

  const rider = document.createElement("canvas");
  rider.width=300;
  rider.height=218;
  const brush = rider.getContext("2d");
  function path(data,color,stroke=0) {
    const outline=new Path2D(data);
    if (stroke) {
      brush.strokeStyle=color;
      brush.lineWidth=stroke;
      brush.lineCap=brush.lineJoin="round";
      brush.stroke(outline);
    } else {
      brush.fillStyle=color;
      brush.fill(outline);
    }
  }
  for (const x of [76,217]) {
    brush.beginPath();
    brush.arc(x,166,40,0,Math.PI*2);
    brush.lineWidth=5;brush.strokeStyle="#222725";brush.stroke();
    brush.lineWidth=1;brush.strokeStyle="#c5c7ba";brush.stroke();
    for(let spoke=0;spoke<12;spoke++){
      const angle=spoke*Math.PI/6;
      path("M"+x+" 166L"+(x+37*Math.cos(angle))+" "+(166+37*Math.sin(angle)),"#4d524b",.82);
    }
  }
  path("M76 166L122 119L149 165L76 166M122 119L199 116L149 165M199 116L217 166M122 119L116 105M199 116L195 93L211 94M140 165L150 171","#283533",5);
  path("M109 104L126 104","#242725",7);
  path("M133 96 Q165 102 175 123 L150 147 L145 164","#3d4544",15);
  path("M125 98L140 126L169 145L159 162","#293632",17);
  path("M141 162L155 161M155 165L173 166","#272b27",8);
  path("M119 101 Q110 84 133 61 Q147 48 167 58 L184 81 L155 105Z","#797a4c");
  path("M132 68 Q152 50 172 63 L188 86 L197 91","#92935e",13);
  path("M187 84L201 94L210 93","#9f7d60",7);
  path("M181 49Q199 49 200 64L190 72L177 66L170 59Z","#bd9474");
  path("M168 58Q169 39 188 38Q201 39 205 48L200 54L172 61Z","#323c39");
  path("M176 48L187 44L197 47","#b8bba5",2);

  // Integrate uniformly spaced samples over a single exposure. Only the rider layer moves.
  const integrated = document.createElement("canvas");
  integrated.width=width;
  integrated.height=height;
  const exposure=integrated.getContext("2d");
  const distance=velocity/denominator;
  const samples=Math.max(1, Math.ceil(distance));
  exposure.globalCompositeOperation="lighter";
  exposure.globalAlpha=1/samples;
  for(let i=0;i<samples;i++){
    const offset=distance*((i+.5)/samples-.5);
    exposure.drawImage(rider,258+offset,121,300,218);
  }
  ctx.drawImage(integrated,0,0);
}
