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
    const frontFill = new THREE.PointLight(0xffedcc, 12, 12, 2);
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

    function perfumeBodyShape(width, height, bottomRadius, shoulderInset, shoulderStart) {
      const left = -width / 2;
      const right = width / 2;
      const bottom = -height / 2;
      const top = height / 2;
      const r = bottomRadius;
      const shoulderX = width / 2 - shoulderInset;
      const shape = new THREE.Shape();
      shape.moveTo(left + r, bottom);
      shape.lineTo(right - r, bottom);
      shape.quadraticCurveTo(right, bottom, right, bottom + r);
      shape.lineTo(right, shoulderStart);
      shape.bezierCurveTo(
        right, shoulderStart + .32,
        shoulderX + .10, top - .015,
        shoulderX, top
      );
      shape.lineTo(-shoulderX, top);
      shape.bezierCurveTo(
        -shoulderX - .10, top - .015,
        left, shoulderStart + .32,
        left, shoulderStart
      );
      shape.lineTo(left, bottom + r);
      shape.quadraticCurveTo(left, bottom, left + r, bottom);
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

    const bodyWidth = 2.88;
    const bodyHeight = 4.24;
    const bodyDepth = .70;
    const bodyShape = perfumeBodyShape(bodyWidth, bodyHeight, .54, .24, 1.28);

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
    const liquidTop = 1.18;
    const liquidShape = bottomRoundedFill(2.60, -1.91, liquidTop, .43);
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
    const labelShape = roundedRectShape(2.30, 1.24, .055);
    const labelBackingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9d7e4f, metalness: .52, roughness: .38
    });
    const labelBack = new THREE.Mesh(
      extruded(labelShape, .045, true),
      labelBackingMaterial
    );
    labelBack.position.set(0, -.12, .405);
    labelBack.renderOrder = 4;
    bottle.add(labelBack);
    const labelFaceMaterial = new THREE.MeshStandardMaterial({
      map: labelTexture, roughness: .58, metalness: .06
    });
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 1.16),
      labelFaceMaterial
    );
    label.position.set(0, -.12, .535);
    label.renderOrder = 5;
    bottle.add(label);

    // The neck is a separate solid metal/glass connector.
    const neckShape = roundedRectShape(.58, .38, .07);
    const neckMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5e4a31, metalness: .62, roughness: .34,
      clearcoat: .6, clearcoatRoughness: .18
    });
    const neck = new THREE.Mesh(
      extruded(neckShape, .52, true),
      neckMaterial
    );
    neck.position.y = bodyHeight / 2 + .19;
    bottle.add(neck);

    const neckBandMaterial = new THREE.MeshStandardMaterial({
      color: 0x947647, metalness: .78, roughness: .30
    });
    const neckBand = new THREE.Mesh(
      new THREE.TorusGeometry(.275, .028, 12, 64),
      neckBandMaterial
    );
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(0, bodyHeight / 2 + .025, .015);
    bottle.add(neckBand);

    // The cap is a true beveled solid, with its own rim and fine vertical machining.
    const capWidth = .86;
    const capHeight = .72;
    const capDepth = .66;
    const capShape = roundedRectShape(capWidth, capHeight, .16);
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x493a29,
      metalness: .48,
      roughness: .34,
      clearcoat: .7,
      clearcoatRoughness: .2
    });
    const cap = new THREE.Mesh(extruded(capShape, capDepth, true), capMaterial);
    cap.position.y = bodyHeight / 2 + .38 + capHeight / 2 + .025;
    bottle.add(cap);

    const capRimMaterial = new THREE.MeshStandardMaterial({
      color: 0x675034, metalness: .72, roughness: .32
    });
    const capRim = new THREE.Mesh(
      new THREE.BoxGeometry(.73, .028, .012),
      capRimMaterial
    );
    capRim.position.set(0, cap.position.y - .33, capDepth / 2 + .055);
    bottle.add(capRim);

    const groovePositions = [];
    for (let i = 0; i < 17; i++) {
      const x = -.34 + i * .0425;
      groovePositions.push(x, cap.position.y - .26, capDepth / 2 + .085, x, cap.position.y + .26, capDepth / 2 + .085);
    }
    const grooveGeometry = new THREE.BufferGeometry();
    grooveGeometry.setAttribute("position", new THREE.Float32BufferAttribute(groovePositions, 3));
    const grooveMaterial = new THREE.LineBasicMaterial({
      color: 0xd0b98e, transparent: true, opacity: .10
    });
    const grooves = new THREE.LineSegments(grooveGeometry, grooveMaterial);
    bottle.add(grooves);

    // Fine curved edge reflections reveal the thickness of the front glass.
    const edgePoints = [
      new THREE.Vector3(-1.20, 1.98, .435),
      new THREE.Vector3(-1.34, 1.84, .435),
      new THREE.Vector3(-1.44, 1.30, .435),
      new THREE.Vector3(-1.44, -.95, .435),
      new THREE.Vector3(-1.39, -1.60, .435),
      new THREE.Vector3(-1.17, -2.02, .435),
      new THREE.Vector3(0, -2.08, .435),
      new THREE.Vector3(1.17, -2.02, .435),
      new THREE.Vector3(1.39, -1.60, .435),
      new THREE.Vector3(1.44, -.95, .435),
      new THREE.Vector3(1.44, 1.30, .435),
      new THREE.Vector3(1.34, 1.84, .435),
      new THREE.Vector3(1.20, 1.98, .435)
    ];
    const edgeCurve = new THREE.CatmullRomCurve3(edgePoints);
    const edge = new THREE.Mesh(
      new THREE.TubeGeometry(edgeCurve, 80, .012, 6, false),
      new THREE.MeshBasicMaterial({ color: 0xf0dfbb, transparent: true, opacity: .32 })
    );
    bottle.add(edge);


    function drawLabelForTheme(isLight) {
      ctx.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
      ctx.fillStyle = isLight ? "#f5ecd9" : "#17130f";
      ctx.fillRect(0, 0, 1200, 660);
      ctx.strokeStyle = isLight ? "#9b7138" : "#b89a65";
      ctx.lineWidth = 7;
      ctx.strokeRect(17, 17, 1166, 626);
      ctx.strokeStyle = isLight ? "rgba(120,82,32,.48)" : "rgba(224,202,160,.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(40, 40, 1120, 580);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLight ? "#513817" : "#e7d2a7";
      ctx.font = "500 116px Arial, sans-serif";
      ctx.fillText("EGI.RAI", 600, 270);
      ctx.fillStyle = isLight ? "#8a622d" : "#c8a66e";
      ctx.font = "38px Arial, sans-serif";
      ctx.fillText("P A R F U M", 600, 390);
      ctx.fillStyle = isLight ? "#7a603d" : "#b39a70";
      ctx.font = "25px Arial, sans-serif";
      ctx.fillText("NO. 01 — SIGNATURE", 600, 485);
      labelTexture.needsUpdate = true;
    }

    function applyTheme() {
      const isLight = document.documentElement.classList.contains("light-theme");

      // Keep glass clear in both themes; tint its edges and absorption, not the whole body.
      glassMaterial.color.set(isLight ? 0xf6efdf : 0xe0d2b6);
      glassMaterial.roughness = isLight ? .075 : .095;
      glassMaterial.attenuationColor.set(isLight ? 0xf0dfbb : 0xb9975e);
      glassMaterial.attenuationDistance = isLight ? 5.4 : 3.8;

      liquidMaterial.color.set(isLight ? 0xd49a43 : 0xb77c2c);
      liquidMaterial.opacity = isLight ? .94 : .88;
      meniscusMaterial.color.set(isLight ? 0xf0c879 : 0xd5a653);
      bubbleMaterial.color.set(isLight ? 0xffe6b0 : 0xf0d29a);

      capMaterial.color.set(isLight ? 0x8a6738 : 0x403326);
      capMaterial.metalness = isLight ? .58 : .46;
      capMaterial.roughness = isLight ? .30 : .38;
      capRimMaterial.color.set(isLight ? 0xb18a4d : 0x675034);
      neckMaterial.color.set(isLight ? 0x9b7541 : 0x5e4a31);
      neckBandMaterial.color.set(isLight ? 0xc09a5a : 0x947647);
      labelBackingMaterial.color.set(isLight ? 0xc2a16a : 0x9d7e4f);
      grooveMaterial.color.set(isLight ? 0xf0d49b : 0xd0b98e);
      grooveMaterial.opacity = isLight ? .16 : .10;

      keyLight.color.set(isLight ? 0xfff0d4 : 0xffdfad);
      keyLight.intensity = isLight ? 1.45 : 1.8;
      rimLight.color.set(isLight ? 0xd2a55c : 0xb88945);
      rimLight.intensity = isLight ? .85 : 1.15;
      frontFill.color.set(isLight ? 0xfff4df : 0xffe6bd);
      frontFill.intensity = isLight ? 7 : 12;
      scene.environmentIntensity = isLight ? .66 : .88;
      renderer.toneMappingExposure = isLight ? 1.02 : 1.08;

      // A restrained warm studio environment avoids the large blown-out hotspot.
      const envGradient = envCtx.createLinearGradient(0, 0, 0, 512);
      if (isLight) {
        envGradient.addColorStop(0, "#e8dcc5");
        envGradient.addColorStop(.42, "#c8b28d");
        envGradient.addColorStop(.58, "#89734f");
        envGradient.addColorStop(1, "#4e402c");
      } else {
        envGradient.addColorStop(0, "#211c16");
        envGradient.addColorStop(.42, "#403321");
        envGradient.addColorStop(.58, "#18130d");
        envGradient.addColorStop(1, "#070605");
      }
      envCtx.clearRect(0, 0, 1024, 512);
      envCtx.fillStyle = envGradient;
      envCtx.fillRect(0, 0, 1024, 512);
      function envStrip(x, width, alpha, colour) {
        const g = envCtx.createLinearGradient(x, 0, x + width, 0);
        g.addColorStop(0, "rgba(" + colour + ",0)");
        g.addColorStop(.5, "rgba(" + colour + "," + alpha + ")");
        g.addColorStop(1, "rgba(" + colour + ",0)");
        envCtx.fillStyle = g;
        envCtx.fillRect(x, 20, width, 440);
      }
      envStrip(105, 92, isLight ? .34 : .46, isLight ? "255,249,235" : "255,232,193");
      envStrip(735, 58, isLight ? .22 : .30, isLight ? "255,248,229" : "230,187,115");
      envTexture.needsUpdate = true;

      drawLabelForTheme(isLight);
    }

    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });


    // Slightly turned toward the viewer so the side wall and cap depth are visible.
    bottle.rotation.set(.012, -.20, -.018);
    bottle.position.y = .19;

    function resize() {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      const aspect = width / height;
      const compact = height < 600;
      const viewHeight = Math.max(compact ? 7.0 : 9.05, 3.75 / aspect);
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
