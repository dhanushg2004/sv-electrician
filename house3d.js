import * as THREE from "https://esm.sh/three@0.170.0";
import { GLTFLoader } from "https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";

(() => {
  "use strict";

  const hero = document.querySelector(".hero-art");
  if (!hero || document.querySelector("#sv-house-3d")) return;

  const oldImage = hero.querySelector(".hero-image");
  if (oldImage) oldImage.style.display = "none";

  const stage = document.createElement("div");
  stage.id = "sv-house-3d";

  Object.assign(stage.style, {
    position: "relative",
    width: "100%",
    height: "600px",
    minHeight: "450px",
    overflow: "hidden",
    borderRadius: "20px",
    background: "#071321",
    border: "1px solid rgba(56,189,248,.45)",
    boxShadow: "0 22px 70px rgba(0,0,0,.5)"
  });

  stage.innerHTML = `
    <div id="sv-status" style="position:absolute;top:15px;left:16px;z-index:5;color:white;font:bold 11px Arial;letter-spacing:2px;pointer-events:none">
      SV SMART ELECTRICAL HOUSE <span style="color:#55d4ff">• LOADING</span>
    </div>
    <div id="sv-controls" style="position:absolute;right:12px;top:48px;z-index:8;display:flex;flex-direction:column;gap:7px">
      <button data-action="lights">LIGHTS: ON</button>
      <button data-action="wiring">WIRING: ON</button>
      <button data-action="equipment">EQUIPMENT: ON</button>
      <button data-action="reset">RESET VIEW</button>
    </div>
    <div id="sv-loading" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#d8eaff;font:13px Arial;text-align:center;z-index:4">
      Loading Smart Electrical House...
    </div>
    <div style="position:absolute;bottom:13px;left:0;width:100%;text-align:center;color:#b6d5ed;font:10px Arial;letter-spacing:1px;z-index:5;pointer-events:none">
      DRAG TO ROTATE · SCROLL TO ZOOM · EXPLORE THE ELECTRICAL HOUSE
    </div>
  `;

  hero.insertBefore(stage, hero.firstChild);

  const status = stage.querySelector("#sv-status span");
  const loading = stage.querySelector("#sv-loading");

  stage.querySelectorAll("#sv-controls button").forEach(button => {
    Object.assign(button.style, {
      background: "rgba(7,25,43,.9)",
      color: "#dff5ff",
      border: "1px solid #258ac0",
      borderRadius: "7px",
      padding: "9px 11px",
      font: "bold 10px Arial",
      cursor: "pointer"
    });
  });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#071321");
  scene.fog = new THREE.Fog("#071321", 45, 100);

  const camera = new THREE.PerspectiveCamera(38, 1, .1, 200);
  const defaultCamera = new THREE.Vector3(19, 12, 23);
  camera.position.copy(defaultCamera);
  camera.lookAt(0, 3, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText =
    "display:block;width:100%;height:100%;cursor:grab;touch-action:none";
  stage.insertBefore(renderer.domElement, stage.children[1]);

  scene.add(new THREE.HemisphereLight("#dcecff", "#263344", 2));

  const sun = new THREE.DirectionalLight("#fff0d8", 3);
  sun.position.set(12, 20, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  const blueLight = new THREE.PointLight("#168cff", 24, 35);
  blueLight.position.set(-12, 8, 9);
  scene.add(blueLight);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(22, 96),
    new THREE.MeshStandardMaterial({
      color: "#10263c", metalness: .25, roughness: .7
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.08;
  ground.receiveShadow = true;
  scene.add(ground);

  const houseRoot = new THREE.Group();
  scene.add(houseRoot);

  const electricalRoot = new THREE.Group();
  houseRoot.add(electricalRoot);

  const lightRoot = new THREE.Group();
  houseRoot.add(lightRoot);

  const equipmentRoot = new THREE.Group();
  houseRoot.add(equipmentRoot);

  // Electrical cable material and 3D conduit routes.
  const cableMaterial = new THREE.MeshStandardMaterial({
    color: "#19bfff",
    emissive: "#087acb",
    emissiveIntensity: 1.8,
    metalness: .5,
    roughness: .3
  });

  const goldCableMaterial = new THREE.MeshStandardMaterial({
    color: "#ffbd62",
    emissive: "#c66a12",
    emissiveIntensity: 1.3
  });

  function cable(points, material = cableMaterial, radius = .055) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(p => new THREE.Vector3(...p))
    );
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 48, radius, 8, false),
      material
    );
    mesh.castShadow = true;
    electricalRoot.add(mesh);
    return mesh;
  }

  // Electrical routes shown on the front demonstration plane.
  cable([[-5.1, 1.1, 7.2], [-5.1, 2.1, 7.2], [-3.8, 2.1, 7.2]]);
  cable([[-3.8, 2.1, 7.2], [-3.8, 4.2, 7.2], [-1.8, 4.2, 7.2]]);
  cable([[-3.8, 4.2, 7.2], [-3.8, 5.8, 7.2], [-1.8, 5.8, 7.2]]);
  cable([[-3.8, 4.2, 7.2], [1.8, 4.2, 7.2]]);
  cable([[-1.8, 5.8, 7.2], [2.8, 5.8, 7.2]]);
  cable([[1.8, 4.2, 7.2], [1.8, 2.2, 7.2], [3.8, 2.2, 7.2]]);
  cable([[2.8, 5.8, 7.2], [2.8, 4.8, 7.2], [4.3, 4.8, 7.2]]);
  cable([[-5.1, 2.1, 7.25], [-5.1, 5.8, 7.25]], goldCableMaterial, .035);

  // Electrical distribution board.
  const board = new THREE.Group();
  board.position.set(-5.25, 2.0, 7.45);
  equipmentRoot.add(board);

  const boardBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 2.1, .3),
    new THREE.MeshStandardMaterial({
      color: "#d7e0e8", metalness: .45, roughness: .38
    })
  );
  board.add(boardBody);

  const boardDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 1.85, .04),
    new THREE.MeshStandardMaterial({
      color: "#263d52", metalness: .55, roughness: .3
    })
  );
  boardDoor.position.z = .18;
  board.add(boardDoor);

  const mcbMaterial = new THREE.MeshStandardMaterial({
    color: "#e9f1f8", metalness: .3
  });

  for (let i = 0; i < 4; i++) {
    const mcb = new THREE.Mesh(
      new THREE.BoxGeometry(.19, .42, .1),
      mcbMaterial
    );
    mcb.position.set(-.31 + i * .21, .25, .26);
    board.add(mcb);

    const indicator = new THREE.Mesh(
      new THREE.SphereGeometry(.045, 12, 10),
      new THREE.MeshBasicMaterial({ color: "#40ff9b" })
    );
    indicator.position.set(-.31 + i * .21, -.08, .27);
    board.add(indicator);
  }

  // Inverter and battery demonstration.
  function equipmentBox(parent, position, dimensions, color) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...dimensions),
      new THREE.MeshStandardMaterial({
        color, metalness: .45, roughness: .35
      })
    );
    mesh.position.set(...position);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  equipmentBox(equipmentRoot, [5.1, .8, 7.3], [1.4, 1.45, .8], "#263d53");
  equipmentBox(equipmentRoot, [5.1, .65, 7.85], [1.05, .8, .08], "#0c1928");

  const inverterScreen = new THREE.Mesh(
    new THREE.BoxGeometry(.45, .23, .025),
    new THREE.MeshBasicMaterial({ color: "#36e9bd" })
  );
  inverterScreen.position.set(5.1, 1.05, 7.91);
  equipmentRoot.add(inverterScreen);

  equipmentBox(equipmentRoot, [5.1, -.0, 7.3], [1.3, .65, .85], "#394d60");

  // Solar panel demonstration, floating above the roofline.
  const solarRoot = new THREE.Group();
  solarRoot.position.set(0, 8.1, -.5);
  solarRoot.rotation.x = -.12;
  equipmentRoot.add(solarRoot);

  const solarFrame = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, .12, 2.6),
    new THREE.MeshStandardMaterial({ color: "#aebdca", metalness: .7 })
  );
  solarRoot.add(solarFrame);

  const solarSurface = new THREE.Mesh(
    new THREE.BoxGeometry(5.05, .045, 2.45),
    new THREE.MeshStandardMaterial({
      color: "#103e72", metalness: .65, roughness: .22,
      emissive: "#08244b", emissiveIntensity: .5
    })
  );
  solarSurface.position.y = .085;
  solarRoot.add(solarSurface);

  for (let x = -2; x <= 2; x++) {
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(.018, .025, 2.4),
      new THREE.MeshBasicMaterial({ color: "#8bdcff" })
    );
    line.position.set(x, .12, 0);
    solarRoot.add(line);
  }

  for (let z = -1; z <= 1; z++) {
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(5, .025, .018),
      new THREE.MeshBasicMaterial({ color: "#8bdcff" })
    );
    line.position.set(0, .12, z);
    solarRoot.add(line);
  }

  // Interior/exterior electrical light points.
  const bulbs = [];
  const bulbPositions = [
    [-2.5, 2.8, 7.5], [2.2, 2.8, 7.5],
    [-2.5, 5.2, 7.5], [2.2, 5.2, 7.5],
    [0, 7.2, 3.5]
  ];

  bulbPositions.forEach(position => {
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(.17, 20, 16),
      new THREE.MeshStandardMaterial({
        color: "#fff0bd",
        emissive: "#ffb84a",
        emissiveIntensity: 3
      })
    );
    bulb.position.set(...position);
    lightRoot.add(bulb);

    const glow = new THREE.PointLight("#ffbf68", 5, 5);
    glow.position.set(...position);
    lightRoot.add(glow);

    bulbs.push({ bulb, glow });
  });

  // Energy rings around the house.
  const rings = new THREE.Group();
  scene.add(rings);

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(11, .055, 12, 180),
    new THREE.MeshBasicMaterial({
      color: "#20baff", transparent: true, opacity: .8
    })
  );
  ring1.rotation.x = Math.PI / 2.6;
  rings.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(11.5, .035, 12, 180),
    new THREE.MeshBasicMaterial({
      color: "#d5ac65", transparent: true, opacity: .8
    })
  );
  ring2.rotation.set(1.1, .4, .2);
  rings.add(ring2);

  let lightsOn = true;
  let wiringOn = true;
  let equipmentOn = true;
  let modelSize = 13;

  function updateControls() {
    stage.querySelector('[data-action="lights"]').textContent =
      "LIGHTS: " + (lightsOn ? "ON" : "OFF");
    stage.querySelector('[data-action="wiring"]').textContent =
      "WIRING: " + (wiringOn ? "ON" : "OFF");
    stage.querySelector('[data-action="equipment"]').textContent =
      "EQUIPMENT: " + (equipmentOn ? "ON" : "OFF");

    lightRoot.visible = lightsOn;
    electricalRoot.visible = wiringOn;
    equipmentRoot.visible = equipmentOn;
  }

  stage.querySelectorAll("#sv-controls button").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      if (action === "lights") lightsOn = !lightsOn;
      if (action === "wiring") wiringOn = !wiringOn;
      if (action === "equipment") equipmentOn = !equipmentOn;

      if (action === "reset") {
        houseRoot.rotation.set(0, 0, 0);
        targetY = 0;
        targetX = 0;
        camera.position.copy(defaultCamera);
        camera.lookAt(0, 3, 0);
      }

      updateControls();
    });
  });

  updateControls();

  const loader = new GLTFLoader();

  loader.load(
    "./realistic-house.glb",
    gltf => {
      const model = gltf.scene;

      model.traverse(object => {
        if (!object.isMesh) return;
        object.castShadow = true;
        object.receiveShadow = true;

        const materials = Array.isArray(object.material)
          ? object.material : [object.material];

        materials.forEach(material => {
          if ("envMapIntensity" in material) {
            material.envMapIntensity = 1.2;
          }
          if ("roughness" in material) {
            material.roughness = Math.min(material.roughness, .8);
          }
        });
      });

      const bounds = new THREE.Box3().setFromObject(model);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());

      const scale = 13 / Math.max(size.x, size.y, size.z);
      model.scale.setScalar(scale);
      model.position.set(
        -center.x * scale,
        -bounds.min.y * scale,
        -center.z * scale
      );

      houseRoot.add(model);

      const finalBounds = new THREE.Box3().setFromObject(model);
      const finalSize = finalBounds.getSize(new THREE.Vector3());
      modelSize = Math.max(finalSize.x, finalSize.y, finalSize.z);

      camera.position.set(19, 12, 23);
      camera.lookAt(0, finalSize.y * .42, 0);

      rings.position.y = finalSize.y * .3;
      rings.scale.setScalar(modelSize / 13);

      loading.remove();
      status.textContent = "• ELECTRICAL HOUSE READY";

      console.log("SV Electrician electrical house loaded", finalSize);
    },
    progress => {
      if (progress.total > 0) {
        loading.textContent =
          "Loading house model... " +
          Math.round(progress.loaded / progress.total * 100) + "%";
      }
    },
    error => {
      console.error("Villa loading error:", error);
      loading.textContent =
        "House model could not load. Check the local server and GLB file.";
      status.textContent = "• MODEL ERROR";
    }
  );

  // Drag rotation.
  let dragging = false;
  let previousX = 0;
  let previousY = 0;
  let targetY = 0;
  let targetX = 0;
  let lastInteraction = 0;

  renderer.domElement.addEventListener("pointerdown", event => {
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    renderer.domElement.style.cursor = "grabbing";
    renderer.domElement.setPointerCapture(event.pointerId);
  });

  renderer.domElement.addEventListener("pointermove", event => {
    if (!dragging) return;

    targetY += (event.clientX - previousX) * .008;
    targetX += (event.clientY - previousY) * .004;
    targetX = THREE.MathUtils.clamp(targetX, -.2, .3);

    previousX = event.clientX;
    previousY = event.clientY;
    lastInteraction = performance.now();
  });

  function stopDrag() {
    dragging = false;
    renderer.domElement.style.cursor = "grab";
  }

  renderer.domElement.addEventListener("pointerup", stopDrag);
  renderer.domElement.addEventListener("pointercancel", stopDrag);
  renderer.domElement.addEventListener("lostpointercapture", stopDrag);

  // Mouse-wheel zoom.
  renderer.domElement.addEventListener("wheel", event => {
    event.preventDefault();
    const factor = event.deltaY > 0 ? 1.08 : .92;
    camera.position.multiplyScalar(factor);
    camera.position.clampLength(10, 45);
    lastInteraction = performance.now();
  }, { passive: false });

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    if (!dragging && performance.now() - lastInteraction > 2500) {
      targetY += .0012;
    }

    houseRoot.rotation.y += (targetY - houseRoot.rotation.y) * .06;
    houseRoot.rotation.x += (targetX - houseRoot.rotation.x) * .06;

    rings.rotation.y += .0015;
    ring2.rotation.z += .001;

    bulbs.forEach((item, index) => {
      item.bulb.material.emissiveIntensity =
        lightsOn ? 2.5 + Math.sin(time * 2.5 + index) * .6 : 0;
      item.glow.intensity =
        lightsOn ? 4 + Math.sin(time * 2 + index) * .7 : 0;
    });

    blueLight.intensity = 24 + Math.sin(time * 1.5) * 5;
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("beforeunload", () => {
    observer.disconnect();
    renderer.dispose();
  });

  console.log("SV Smart Electrical House viewer initialized.");
})();
