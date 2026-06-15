// =====================
// SCENE SETUP
// =====================
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

// =====================
// MARS PLANET
// =====================
const marsGeo = new THREE.SphereGeometry(1.6, 64, 64);

const marsTexture = new THREE.TextureLoader().load(
  "https://threejs.org/examples/textures/planets/mars_1k_color.jpg"
);

const marsMat = new THREE.MeshStandardMaterial({
  map: marsTexture
});

const mars = new THREE.Mesh(marsGeo, marsMat);
scene.add(mars);

// LIGHT
const light = new THREE.PointLight(0xff5500, 2);
light.position.set(5, 3, 5);
scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff, 0.2));

// =====================
// STARFIELD
// =====================
function createStars() {
  for (let i = 0; i < 1500; i++) {
    const star = new THREE.Mesh(
      new THREE.SphereGeometry(0.02),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    star.position.set(
      (Math.random() - 0.5) * 200,
      (Math.random() - 0.5) * 200,
      (Math.random() - 0.5) * 200
    );

    scene.add(star);
  }
}
createStars();

// =====================
// ANIMATION LOOP
// =====================
function animate() {
  requestAnimationFrame(animate);

  mars.rotation.y += 0.001;

  renderer.render(scene, camera);
}
animate();

// =====================
// SCROLL ANIMATION
// =====================
gsap.registerPlugin(ScrollTrigger);

// Mars slow rotation acceleration on scroll
gsap.to(mars.rotation, {
  y: 8,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});

// Slight zoom effect
gsap.to(camera.position, {
  z: 4,
  scrollTrigger: {
    trigger: ".section",
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});

// =====================
// RESIZE HANDLER
// =====================
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});