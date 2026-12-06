import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

(() => {
  const hero = document.querySelector(".hero-art");
  const fallbackBottle = hero?.querySelector(".bottle");
  if (!hero || !fallbackBottle) return;

  try {
    const mount = document.createElement("div");
    mount.className = "hero-bottle-webgl";
    mount.setAttribute("role", "img");
    mount.setAttribute("aria-label", "Трёхмерный флакон EGI.RAI с золотистой парфюмерной жидкостью и объёмной крышкой");
    hero.insertBefore(mount, fallbackBottle);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // A compact studio environment gives the glass real reflected light bands.
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 1024;
    envCanvas.height = 512;
    const envCtx = envCanvas.getContext("2d");
    const envGradient = envCtx.createLinearGradient(0, 0, 0, 512);
    envGradient.addColorStop(0, "#272119");
    envGradient.addColorStop(.42, "#51412a");
    envGradient.addColorStop(.58, "#17130e");
    envGradient.addColorStop(1, "#080706");
    envCtx.fillStyle = envGradient;
    envCtx.fillRect(0, 0, 1024, 512);
    function softBox(x, y, w, h, alpha) {
      const g = envCtx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "rgba(255,244,218,0)");
      g.addColorStop(.5, "rgba(255,239,205," + alpha + ")");
      g.addColorStop(1, "rgba(255,244,218,0)");
      envCtx.fillStyle = g;
      envCtx.fillRect(x, y, w, h);
    }
    softBox(105, 35, 115, 390, .78);
    softBox(720, 55, 75, 360, .52);
    softBox(390, 8, 145, 90, .22);
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTexture;
    scene.environmentIntensity = 1.05;

    scene.add(new THREE.HemisphereLight(0xffe8c1, 0x21180e, 1.15));
    const keyLight = new THREE.DirectionalLight(0xffe5b7, 2.1);
    keyLight.position.set(-4, 5, 7);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd5a45c, 1.35);
    rimLight.position.set(4, 1.5, -4);
    scene.add(rimLight);
    const frontFill = new THREE.PointLight(0xffedcc, 38, 12, 2);
    frontFill.position.set(-2.2, 1.8, 4.8);
    scene.add(frontFill);

    const camera = new THREE.OrthographicCamera(-2, 2, 3, -3, .1, 50);
    camera.position.set(0, 0, 14);
    camera.lookAt(0, 0, 0);

    const bottle = new THREE.Group();
    scene.add(bottle);

    function roundedRectShape(width, height, radius) {
      const x = -width / 2;
      const y = -height / 2;
      const r = Math.min(radius, width / 2, height / 2);
      const shape = new THREE.Shape();
      shape.moveTo(x + r, y);
      shape.lineTo(x + width - r, y);
      shape.quadraticCurveTo(x + width, y, x + width, y + r);
      shape.lineTo(x + width, y + height - r);
      shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      shape.lineTo(x + r, y + height);
      shape.quadraticCurveTo(x, y + height, x, y + height - r);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
      return shape;
    }

    function bottomRoundedFill(width, bottom, top, radius) {
      const x = -width / 2;
      const y = bottom;
      const r = radius;
      const shape = new THREE.Shape();
      shape.moveTo(x + r, y);
      shape.lineTo(-x - r, y);
      shape.quadraticCurveTo(-x, y, -x, y + r);
      shape.lineTo(-x, top);
      shape.lineTo(x, top);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
      return shape;
    }

    function extruded(shape, depth, bevel = true) {
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth,
        steps: 1,
        curveSegments: 16,
        bevelEnabled: bevel,
        bevelSegments: bevel ? 5 : 0,
        bevelThickness: bevel ? .075 : 0,
        bevelSize: bevel ? .055 : 0
      });
      geometry.translate(0, 0, -depth / 2);
      geometry.computeVertexNormals();
      return geometry;
    }

    const bodyWidth = 3.08;
    const bodyHeight = 4.02;
    const bodyDepth = .74;
    const bodyShape = roundedRectShape(bodyWidth, bodyHeight, .48);

    // The glass is a single closed solid with beveled front, back and side walls.
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf3e7d0,
      metalness: .015,
      roughness: .095,
      transmission: .91,
      thickness: .56,
      ior: 1.48,
      clearcoat: 1,
      clearcoatRoughness: .055,
      attenuationColor: new THREE.Color(0xe6d0a6),
      attenuationDistance: 4.2,
      side: THREE.DoubleSide
    });
    const glassBody = new THREE.Mesh(extruded(bodyShape, bodyDepth, true), glassMaterial);
    glassBody.renderOrder = 2;
    bottle.add(glassBody);

    // Liquid is an independent closed volume; its top is a real horizontal meniscus.
    const liquidTop = 1.27;
    const liquidShape = bottomRoundedFill(2.78, -1.82, liquidTop, .38);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc18a36,
      metalness: .025,
      roughness: .18,
      transmission: 0,
      thickness: 0, // Opaque amber volume; the glass shell refracts it from the front.
      ior: 1.36,
      clearcoat: .72,
      clearcoatRoughness: .12,
      attenuationColor: new THREE.Color(0xb57925),
      attenuationDistance: 2.4
    });
    const liquid = new THREE.Mesh(extruded(liquidShape, .44, false), liquidMaterial);
    liquid.position.z = -.025;
    liquid.renderOrder = 1;
    bottle.add(liquid);

    const meniscusMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe7bd70,
      roughness: .19,
      metalness: .04,
      clearcoat: .9,
      transparent: false,
      opacity: 1
    });
    const meniscus = new THREE.Mesh(
      new THREE.CylinderGeometry(1.345, 1.345, .018, 72),
      meniscusMaterial
    );
    meniscus.scale.z = .145;
    meniscus.position.set(0, liquidTop - .008, -.02);
    bottle.add(meniscus);

    // Small suspended bubbles remain inside the liquid volume, not on the glass surface.
    const bubbleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffe4a6,
      roughness: .12,
      metalness: .02,
      transmission: 0,
      thickness: 0,
      transparent: true,
      opacity: .72
    });
    const bubblePositions = [
      [-.82, -.92, .16], [.55, -.65, .12], [.92, .42, .08],
      [-.54, .66, .14], [.22, .08, .18], [-.98, -.22, .1]
    ];
    const bubbles = [];
    bubblePositions.forEach((p, index) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(index % 2 ? .026 : .034, 12, 10), bubbleMaterial);
      mesh.position.set(p[0], p[1], p[2]);
      bottle.add(mesh);
      bubbles.push({ mesh, baseY: p[1], phase: index * 1.17 });
    });

    // A physical, slightly raised label with a printed texture.
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 1200;
    labelCanvas.height = 660;
    const ctx = labelCanvas.getContext("2d");
    ctx.fillStyle = "#17130f";
    ctx.fillRect(0, 0, 1200, 660);
    ctx.strokeStyle = "#b89a65";
    ctx.lineWidth = 7;
    ctx.strokeRect(17, 17, 1166, 626);
    ctx.strokeStyle = "rgba(224,202,160,.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, 1120, 580);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#e7d2a7";
    ctx.font = "500 116px Arial, sans-serif";
    ctx.fillText("EGI.RAI", 600, 270);
    ctx.fillStyle = "#c8a66e";
    ctx.font = "38px Arial, sans-serif";
    ctx.fillText("P A R F U M", 600, 390);
    ctx.fillStyle = "#b39a70";
    ctx.font = "25px Arial, sans-serif";
    ctx.fillText("NO. 01 — SIGNATURE", 600, 485);
    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const labelShape = roundedRectShape(2.48, 1.38, .045);
    const labelBack = new THREE.Mesh(
      extruded(labelShape, .045, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xc7a56c, metalness: .58, roughness: .34
      })
    );
    labelBack.position.set(0, -.12, .405);
    labelBack.renderOrder = 4;
    bottle.add(labelBack);
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 1.30),
      new THREE.MeshStandardMaterial({ map: labelTexture, roughness: .54, metalness: .08 })
    );
    label.position.set(0, -.12, .535);
    label.renderOrder = 5;
    bottle.add(label);

    // The neck is a separate solid metal/glass connector.
    const neckShape = roundedRectShape(.66, .43, .075);
    const neck = new THREE.Mesh(
      extruded(neckShape, .60, true),
      new THREE.MeshPhysicalMaterial({
        color: 0x766044, metalness: .68, roughness: .31,
        clearcoat: .65, clearcoatRoughness: .16
      })
    );
    neck.position.y = bodyHeight / 2 + .215;
    bottle.add(neck);

    const neckBand = new THREE.Mesh(
      new THREE.TorusGeometry(.31, .035, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x9d8153, metalness: .82, roughness: .25 })
    );
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(0, bodyHeight / 2 + .04, .015);
    bottle.add(neckBand);

    // The cap is a true beveled solid, with its own rim and fine vertical machining.
    const capWidth = .98;
    const capHeight = .86;
    const capDepth = .78;
    const capShape = roundedRectShape(capWidth, capHeight, .16);
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x493a29,
      metalness: .48,
      roughness: .34,
      clearcoat: .7,
      clearcoatRoughness: .2
    });
    const cap = new THREE.Mesh(extruded(capShape, capDepth, true), capMaterial);
    cap.position.y = bodyHeight / 2 + .43 + capHeight / 2 + .035;
    bottle.add(cap);

    const capRim = new THREE.Mesh(
      new THREE.BoxGeometry(.83, .035, .79),
      new THREE.MeshStandardMaterial({ color: 0x806747, metalness: .78, roughness: .28 })
    );
    capRim.position.set(0, cap.position.y - .39, 0);
    bottle.add(capRim);

    const groovePositions = [];
    for (let i = 0; i < 17; i++) {
      const x = -.39 + i * .04875;
      groovePositions.push(x, cap.position.y - .31, capDepth / 2 + .09, x, cap.position.y + .31, capDepth / 2 + .09);
    }
    const grooveGeometry = new THREE.BufferGeometry();
    grooveGeometry.setAttribute("position", new THREE.Float32BufferAttribute(groovePositions, 3));
    const grooves = new THREE.LineSegments(
      grooveGeometry,
      new THREE.LineBasicMaterial({ color: 0xd0b98e, transparent: true, opacity: .12 })
    );
    bottle.add(grooves);

    // Fine curved edge reflections reveal the thickness of the front glass.
    const edgePoints = [
      new THREE.Vector3(-1.38, 1.58, .455),
      new THREE.Vector3(-1.50, 1.42, .455),
      new THREE.Vector3(-1.52, .9, .455),
      new THREE.Vector3(-1.52, -.9, .455),
      new THREE.Vector3(-1.42, -1.72, .455),
      new THREE.Vector3(-1.20, -1.94, .455),
      new THREE.Vector3(0, -1.98, .455),
      new THREE.Vector3(1.20, -1.94, .455),
      new THREE.Vector3(1.43, -1.73, .455)
    ];
    const edgeCurve = new THREE.CatmullRomCurve3(edgePoints);
    const edge = new THREE.Mesh(
      new THREE.TubeGeometry(edgeCurve, 80, .012, 6, false),
      new THREE.MeshBasicMaterial({ color: 0xf0dfbb, transparent: true, opacity: .32 })
    );
    bottle.add(edge);

    // Slightly turned toward the viewer so the side wall and cap depth are visible.
    bottle.rotation.set(.018, -.30, -.025);
    bottle.position.y = .19;

    function resize() {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      const aspect = width / height;
      const compact = height < 600;
      const viewHeight = Math.max(compact ? 6.8 : 8.85, 3.75 / aspect);
      bottle.userData.baseY = compact ? -.52 : .19;
      const viewWidth = viewHeight * aspect;
      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = 0;
    let pointerY = 0;
    let shakeAt = -10;
    mount.addEventListener("pointermove", event => {
      const rect = mount.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
    });
    mount.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; });
    mount.addEventListener("click", () => { shakeAt = performance.now() / 1000; });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        const shake = Math.max(0, 1 - (t - shakeAt) / .55);
        bottle.rotation.y += ((-.30 + pointerX * .07 + Math.sin(t * 1.8) * .012 + Math.sin(t * 28) * shake * .018) - bottle.rotation.y) * .035;
        bottle.rotation.x += ((.018 + pointerY * .035 + Math.sin(t * 28 + .8) * shake * .012) - bottle.rotation.x) * .035;
        bottle.rotation.z = -.025 + Math.sin(t * 1.2) * .008 + Math.sin(t * 28 + .4) * shake * .01;
        bottle.position.y = bottle.userData.baseY + Math.sin(t * .85) * .045 + Math.sin(t * 28) * shake * .025;
        bubbles.forEach(item => {
          item.mesh.position.y = item.baseY + Math.sin(t * .75 + item.phase) * .025;
        });
      }
      renderer.render(scene, camera);
    }
    hero.classList.add("webgl-ready");
    animate();
  } catch (error) {
    console.error("EGI.RAI 3D bottle initialization failed; showing the original bottle.", error);
    hero.querySelector(".hero-bottle-webgl")?.remove();
    hero.classList.remove("webgl-ready");
  }
})();
