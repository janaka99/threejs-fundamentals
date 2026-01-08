//
// 1. MeshBasicMaterial
// -----------------------
// • No lighting (always full brightness)
// • Use for UI, debug, glowing objects
//
// Example:
const basicMat = new THREE.MeshBasicMaterial({
  color: 0xff0000, // red
  wireframe: false,
});

//
// 2. MeshStandardMaterial (MOST USED)
// ------------------------------------
// • Realistic material (PBR)
// • Supports metalness + roughness
// • Needs light sources
//
// Example:
const standardMat = new THREE.MeshStandardMaterial({
  color: 0x00ff00,
  metalness: 0.5,
  roughness: 0.4,
});

//
// 3. MeshPhysicalMaterial
// ------------------------
// • Advanced PBR material
// • Includes clearcoat, transmission, IOR (glass)
// • Best for glass, water, car paint
//
// Example:
const physicalMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  roughness: 0.1,
  transmission: 1.0, // Glass
  thickness: 0.5,
});

//
// 4. MeshPhongMaterial
// ---------------------
// • Shiny plastic/metal look
// • Has specular highlights
// • Requires lights
//
// Example:
const phongMat = new THREE.MeshPhongMaterial({
  color: 0x2194ce,
  shininess: 100,
});

//
// 5. MeshLambertMaterial
// ------------------------
// • Soft matte look
// • Reacts to light, but no shiny reflections
// • Lightweight
//
// Example:
const lambertMat = new THREE.MeshLambertMaterial({
  color: 0xffcc00,
});
