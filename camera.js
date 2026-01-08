//
// 1. PerspectiveCamera (MOST USED)
// ---------------------------------
// • Standard 3D camera
// • Has perspective (objects far away look smaller)
// • Best for games, scenes, animations
//
// Example:
const perspectiveCam = new THREE.PerspectiveCamera(
  75, // FOV
  window.innerWidth / window.innerHeight, // Aspect
  0.1, // Near
  1000 // Far
);
perspectiveCam.position.set(0, 2, 5);

//
// 2. OrthographicCamera
// -----------------------
// • No perspective distortion (everything same size)
// • Great for 2D scenes, UI visualizations, isometric views
// • Often used for strategy games / CAD-like views
//
// Example:
const orthoCam = new THREE.OrthographicCamera(
  window.innerWidth / -100,
  window.innerWidth / 100,
  window.innerHeight / 100,
  window.innerHeight / -100,
  0.1,
  1000
);
orthoCam.position.set(5, 5, 5);
orthoCam.lookAt(0, 0, 0);

//
// 3. CubeCamera
// ---------------
// • Captures scene in all 6 directions
// • Used to create reflection maps/environment maps
// • Perfect for mirrors, chrome, water, glass
//
// Example:
const cubeCam = new THREE.CubeCamera(1, 1000, 256);
cubeCam.position.set(0, 1, 0);

//
// 4. ArrayCamera
// ----------------
// • Allows rendering from multiple cameras at once
// • Used for multi-view setups or split-screen views
// • Common for custom UI previews and VR tricks
//
// Example:
const cam1 = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
const cam2 = new THREE.PerspectiveCamera(50, 1, 0.1, 200);

const arrayCam = new THREE.ArrayCamera([cam1, cam2]);

//
// 5. StereoCamera
// -----------------
// • Creates left/right eye cameras
// • Used in VR and stereoscopic renders
// • Works with WebXR setups
//
// Example:
const stereoCam = new THREE.StereoCamera();
stereoCam.eyeSep = 0.064; // distance between eyes (normal human separation)

//
// 6. FirstPersonCamera (Custom-based on PerspectiveCamera)
// ---------------------------------------------------------
// • Not built-in, but commonly implemented
// • Used for FPS controls (move + rotate camera with mouse)
// • Uses PointerLockControls
//
// Example (basic setup):
const fpCam = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
// Use PointerLockControls:
// const controls = new PointerLockControls(fpCam, document.body);

//
// 7. OrbitCamera (Control-based camera)
// --------------------------------------
// • Also not a built-in camera
// • Made using OrbitControls
// • Ideal for product viewers, 3D models, turntable views
//
// Example:
const orbitCam = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
orbitCam.position.set(3, 3, 3);
// new OrbitControls(orbitCam, renderer.domElement);

//
// 8. CinematicCamera (from three/examples)
// ------------------------------------------
// • Smooth movement + post-FX ready
// • Depth-of-field simulation
// • Great for film-style shots
//
// Example (using addon):
// import { CinematicCamera } from 'three/examples/jsm/cameras/CinematicCamera.js';
//
// const cinematicCam = new CinematicCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
// cinematicCam.setLens(35); // like a real camera lens
