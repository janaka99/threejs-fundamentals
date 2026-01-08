// 1. AmbientLight
// -----------------
// • Global, non-directional light
// • Lights all objects equally (no shadows)
// • Good for basic illumination or fill light
//
// Example:
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // color, intensity
scene.add(ambientLight);

//
// 2. DirectionalLight
// --------------------
// • Light from a specific direction (like sunlight)
// • Can cast shadows
//
// Example:
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

//
// 3. PointLight
// -----------------
// • Emits light in all directions from a point (like a bulb)
// • Can cast shadows
//
// Example:
const pointLight = new THREE.PointLight(0xff0000, 1, 50); // color, intensity, distance
pointLight.position.set(2, 3, 4);
scene.add(pointLight);

//
// 4. SpotLight
// -----------------
// • Cone-shaped light (like a flashlight or stage spotlight)
// • Can cast shadows
//
// Example:
const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.position.set(x, y, z);
// x - lights come from right and left 5 right , -5 left
// y - lights come from top and bottom 10 top , -10 bottom
// z - lights come from front and back 7 front , -7 back
spotLight.angle = Math.PI / 6; // spotlight cone
scene.add(spotLight);

//
// 5. HemisphereLight
// --------------------
// • Light with sky color and ground color
// • Good for outdoor scenes (sky + ground illumination)
//
// Example:
const hemiLight = new THREE.HemisphereLight(0x87ceeb, 0x444444, 1); // skyColor, groundColor, intensity
scene.add(hemiLight);

//
// 6. RectAreaLight
// -----------------
// • Emits light from a rectangle (like a softbox)
// • Only works with MeshStandardMaterial or MeshPhysicalMaterial
//
// Example:
const rectLight = new THREE.RectAreaLight(0xffffff, 5, 4, 10); // color, i
