/**
 * THREE.JS PREDEFINED GEOMETRIES
 * -------------------------------
 * These are built-in shapes you can use directly in any 3D scene.
 */

// 1. BoxGeometry – Cube or rectangular box
// Used for buildings, dice, crates, rooms.
new THREE.BoxGeometry(width, height, depth);

// 2. SphereGeometry – Ball / globe
// Used for planets, balls, characters, lights.
new THREE.SphereGeometry(radius, widthSegments, heightSegments);

// 3. PlaneGeometry – Flat 2D rectangle
// Used for floors, walls, UI panels, images, videos.
new THREE.PlaneGeometry(width, height);

// 4. CircleGeometry – Flat circle
// Used for disks, buttons, round bases.
new THREE.CircleGeometry(radius, segments);

// 5. RingGeometry – Donut-like flat ring
// Used for rings, portals, circular UI.
new THREE.RingGeometry(innerRadius, outerRadius, segments);

// 6. ConeGeometry – Cone shape
// Used for traffic cones, spikes, hats, trees.
new THREE.ConeGeometry(radius, height, segments);

// 7. CylinderGeometry – Tube / cylinder
// Used for pillars, cans, pipes.
new THREE.CylinderGeometry(topRadius, bottomRadius, height, segments);

// 8. TorusGeometry – Donut shape
// Used for donuts, rings, wheels.
new THREE.TorusGeometry(radius, tubeThickness, radialSegments, tubularSegments);

// 9. TorusKnotGeometry – Twisted donut knot
// Used for decorations, complex shapes, animations.
new THREE.TorusKnotGeometry(radius, tube, tubularSegments, radialSegments);

// 10. DodecahedronGeometry – 12-sided geometric solid
// Used for stylized objects, planets, low-poly shapes.
new THREE.DodecahedronGeometry(radius);

// 11. IcosahedronGeometry – 20-sided geometric solid
// Used for spheres, diamonds, crystals.
new THREE.IcosahedronGeometry(radius);

// 12. OctahedronGeometry – 8-sided polyhedron
// Used for gems, low-poly objects.
new THREE.OctahedronGeometry(radius);

// 13. TetrahedronGeometry – 4-sided pyramid
// Used for crystals, stylized models.
new THREE.TetrahedronGeometry(radius);

// 14. CapsuleGeometry – Capsule (pill shape)
// Used for characters, pills, rounded bars.
new THREE.CapsuleGeometry(radius, length, capSegments, radialSegments);

// 15. TubeGeometry – Tube along a curve
// Used for pipes, tunnels, neon paths.
new THREE.TubeGeometry(pathCurve, tubularSegments, radius, radialSegments);

// 16. LatheGeometry – Spin a 2D shape around a line
// Used for vases, cups, bottles.
new THREE.LatheGeometry(pointsArray);

// 17. ShapeGeometry – Custom 2D shape
// Used for complex flat logos, cutouts.
new THREE.ShapeGeometry(shape);

// 18. ExtrudeGeometry – 3D extrusion of a shape
// Used for 3D logos, text, custom 3D models.
new THREE.ExtrudeGeometry(shape, extrudeOptions);

// 19. TextGeometry – 3D text
// Used for titles, labels, signs.
new THREE.TextGeometry("Hello", { font, size, height });

// 20. BufferGeometry – Base geometry class
// Used to create fully custom shapes.
new THREE.BufferGeometry();
