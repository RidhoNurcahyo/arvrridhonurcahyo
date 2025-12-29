let capture;
let planksModel, grassModel;
let planksTex, grassTex;
let tapSFX, bgm;

let activeModel = null;
let placedObjects = [];

let canvas;
let audioUnlocked = false;

function preload() {
  planksModel = loadModel('planks.obj', true);
  grassModel  = loadModel('grass.obj', true);

  planksTex = loadImage('planks.png');
  grassTex  = loadImage('grass.png');

  tapSFX = loadSound('tap1.mp3');
  bgm    = loadSound('bgm1.mp3');
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight, WEBGL);

  // 🔥 INI KUNCI TAP TO PLACE
  canvas.mousePressed(onCanvasTap);
  canvas.touchStarted(onCanvasTap);

  capture = createCapture(VIDEO);
  capture.size(windowWidth, windowHeight);
  capture.hide();

  // UI
  let btnPlanks = createButton('Planks');
  btnPlanks.position(20, 20);
  btnPlanks.mousePressed(() => activeModel = { m: planksModel, t: planksTex });

  let btnGrass = createButton('Grass');
  btnGrass.position(20, 60);
  btnGrass.mousePressed(() => activeModel = { m: grassModel, t: grassTex });

  let btnMusic = createButton('Music');
  btnMusic.position(20, 100);
  btnMusic.mousePressed(toggleMusic);
}

function draw() {
  background(0);

  push();
  translate(-width/2, -height/2);
  image(capture, 0, 0, width, height);
  pop();

  ambientLight(120);
  directionalLight(255, 255, 255, 0, 1, -1);

  for (let o of placedObjects) {
    push();
    translate(o.x - width/2, o.y - height/2, 0);
    scale(0.8);
    texture(o.t);
    model(o.m);
    pop();
  }
}

// 🔥 TAP TO PLACE (FIX TOTAL)
function onCanvasTap() {
  if (!activeModel) return;

  // 🔑 UNLOCK AUDIO
  if (!audioUnlocked) {
    userStartAudio();
    audioUnlocked = true;
  }

  if (tapSFX.isLoaded()) tapSFX.play();

  placedObjects.push({
    m: activeModel.m,
    t: activeModel.t,
    x: mouseX,
    y: mouseY
  });

  return false;
}

function toggleMusic() {
  if (!audioUnlocked) {
    userStartAudio();
    audioUnlocked = true;
  }

  if (bgm.isPlaying()) {
    bgm.pause();
  } else {
    bgm.loop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
