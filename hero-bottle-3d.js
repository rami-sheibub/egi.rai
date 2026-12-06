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
    const frontFill = new THREE.PointLight(0xffedcc, 4.2, 12, 2);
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
      const topSegments = 72;
      for (let segment = 1; segment <= topSegments; segment++) {
        const progress = segment / topSegments;
        shape.lineTo(-x + (x + x) * progress, top);
      }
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
      shape.bezierCurveTo(
        right + .10, bottom + r + .62,
        right + .17, shoulderStart - .40,
        right, shoulderStart
      );
      shape.bezierCurveTo(
        right, shoulderStart + .48,
        shoulderX + .20, top - .02,
        shoulderX, top
      );
      shape.lineTo(-shoulderX, top);
      shape.bezierCurveTo(
        -shoulderX - .20, top - .02,
        left, shoulderStart + .48,
        left, shoulderStart
      );
      shape.bezierCurveTo(
        left - .17, shoulderStart - .40,
        left - .10, bottom + r + .62,
        left, bottom + r
      );
      shape.quadraticCurveTo(left, bottom, left + r, bottom);
      return shape;
    }

    function extruded(shape, depth, bevel = true) {
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth,
        steps: 1,
        curveSegments: 32,
        bevelEnabled: bevel,
        bevelSegments: bevel ? 8 : 0,
        bevelThickness: bevel ? .09 : 0,
        bevelSize: bevel ? .075 : 0
      });
      geometry.translate(0, 0, -depth / 2);
      geometry.computeVertexNormals();
      return geometry;
    }

    const bodyWidth = 3.12;
    const bodyHeight = 4.14;
    const bodyDepth = .72;
    const bodyShape = perfumeBodyShape(bodyWidth, bodyHeight, .70, .22, 1.02);

    // The glass is a single closed solid with beveled front, back and side walls.
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd8c8a9,
      metalness: .005,
      roughness: .085,
      transmission: .90,
      thickness: .52,
      ior: 1.48,
      clearcoat: .78,
      clearcoatRoughness: .08,
      attenuationColor: new THREE.Color(0xb9975e),
      attenuationDistance: 4.0,
      side: THREE.DoubleSide
    });
    const glassBody = new THREE.Mesh(extruded(bodyShape, bodyDepth, true), glassMaterial);
    glassBody.renderOrder = 2;
    bottle.add(glassBody);

    // Narrow satin-glass facets at the outer edges preserve the old matte segmented finish.
    const matteGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc8b48c,
      metalness: 0,
      roughness: .82,
      clearcoat: 0,
      transparent: true,
      opacity: .13,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const matteGlassPanelShape = roundedRectShape(.105, 2.72, .048);
    [-1, 1].forEach(side => {
      const panel = new THREE.Mesh(new THREE.ShapeGeometry(matteGlassPanelShape, 12), matteGlassMaterial);
      panel.position.set(side * 1.43, -.30, .445);
      panel.renderOrder = 2.35;
      bottle.add(panel);
    });

    // Liquid is an independent closed volume; its top is a real horizontal meniscus.
    const liquidTop = 1.06;
    const liquidShape = bottomRoundedFill(2.82, -1.88, liquidTop, .52);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb87820,
      metalness: 0,
      roughness: .105,
      transmission: 0,
      thickness: 0,
      ior: 1.36,
      clearcoat: .62,
      clearcoatRoughness: .10,
      attenuationColor: new THREE.Color(0xb57925),
      attenuationDistance: 2.4
    });
    const liquidGeometry = extruded(liquidShape, .44, false);
    const liquidBasePositions = Float32Array.from(liquidGeometry.attributes.position.array);
    const liquid = new THREE.Mesh(liquidGeometry, liquidMaterial);
    liquid.position.z = -.025;
    liquid.renderOrder = 1;
    bottle.add(liquid);

    function liquidWaveAt(x, time, impact = 0) {
      const edgeFade = Math.max(.18, 1 - Math.pow(Math.abs(x) / 1.42, 4));
      const travellingWave =
        Math.sin(x * 2.10 + time * 1.32) * .044 +
        Math.sin(x * 4.30 - time * 1.02) * .019 +
        Math.sin(x * 1.18 + time * .66) * .012;
      const impactRipple = Math.sin(x * 5.1 - time * 3.8) * .082 * impact;
      return (travellingWave + impactRipple) * edgeFade;
    }

    // A thin translucent film follows the moving top edge and catches soft light.
    const surfaceColumns = 80;
    const surfaceRows = 4;
    const surfacePositions = new Float32Array((surfaceColumns + 1) * (surfaceRows + 1) * 3);
    const surfaceIndices = [];
    for (let row = 0; row <= surfaceRows; row++) {
      for (let column = 0; column <= surfaceColumns; column++) {
        const index = (row * (surfaceColumns + 1) + column) * 3;
        const x = -1.25 + (2.50 * column / surfaceColumns);
        surfacePositions[index] = x;
        surfacePositions[index + 1] = liquidTop - row * .055;
        surfacePositions[index + 2] = .205;
        if (column < surfaceColumns && row < surfaceRows) {
          const a = row * (surfaceColumns + 1) + column;
          const b = a + 1;
          const c = a + surfaceColumns + 1;
          const d = c + 1;
          surfaceIndices.push(a, c, b, b, c, d);
        }
      }
    }
    const liquidSurfaceGeometry = new THREE.BufferGeometry();
    liquidSurfaceGeometry.setAttribute("position", new THREE.BufferAttribute(surfacePositions, 3));
    liquidSurfaceGeometry.setIndex(surfaceIndices);
    liquidSurfaceGeometry.computeVertexNormals();
    const liquidSurfaceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf0c574,
      metalness: .005,
      roughness: .10,
      clearcoat: .82,
      clearcoatRoughness: .08,
      transparent: true,
      opacity: .40,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const liquidSurface = new THREE.Mesh(liquidSurfaceGeometry, liquidSurfaceMaterial);
    liquidSurface.renderOrder = 1.5;
    bottle.add(liquidSurface);

    const meniscusMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc18a36,
      roughness: .12,
      metalness: .01,
      clearcoat: .82
    });
    const meniscus = new THREE.Mesh(
      new THREE.TorusGeometry(1.20, .009, 8, 96),
      meniscusMaterial
    );
    meniscus.rotation.x = Math.PI / 2;
    meniscus.position.set(0, liquidTop, -.005);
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
      [-.82, .16], [.55, .12], [.92, .08],
      [-.54, .14], [.22, .18], [-.98, .10],
      [.76, .13], [-.20, .11], [.42, .09]
    ];
    const bubbles = [];
    bubblePositions.forEach((p, index) => {
      const radius = index % 3 === 0 ? .032 : .023;
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 12), bubbleMaterial);
      mesh.position.set(p[0], -1.6 + index * .24, p[1]);
      bottle.add(mesh);
      bubbles.push({
        mesh,
        x: p[0],
        z: p[1],
        phase: (index * .37) % 2.45,
        speed: .18 + (index % 4) * .045,
        radius
      });
    });

    // A physical, slightly raised label with a printed texture.
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 1200;
    labelCanvas.height = 660;
    const ctx = labelCanvas.getContext("2d");
    ctx.fillStyle = "#17130f";
    ctx.fillRect(0, 0, 1200, 660);
    ctx.strokeStyle = "#b89a65";
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 1164, 624);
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
      color: 0x9d7e4f, metalness: .16, roughness: .72
    });
    const labelBack = new THREE.Mesh(
      extruded(labelShape, .022, false),
      labelBackingMaterial
    );
    labelBack.position.set(0, -.12, .392);
    labelBack.renderOrder = 4;
    bottle.add(labelBack);
    const labelFaceMaterial = new THREE.MeshStandardMaterial({
      map: labelTexture, roughness: .58, metalness: .06
    });
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 1.16),
      labelFaceMaterial
    );
    label.position.set(0, -.12, .432);
    label.renderOrder = 5;
    bottle.add(label);

    // The neck is a separate solid metal/glass connector.
    const neckShape = roundedRectShape(.72, .50, .12);
    const neckMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5e4a31, metalness: .62, roughness: .34,
      clearcoat: .6, clearcoatRoughness: .18
    });
    const neck = new THREE.Mesh(
      extruded(neckShape, .60, true),
      neckMaterial
    );
    neck.position.y = bodyHeight / 2 + .23;
    bottle.add(neck);

    const neckBandMaterial = new THREE.MeshStandardMaterial({
      color: 0x947647, metalness: .78, roughness: .30
    });
    const neckBand = new THREE.Mesh(
      new THREE.TorusGeometry(.33, .035, 12, 64),
      neckBandMaterial
    );
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(0, bodyHeight / 2 + .045, .015);
    bottle.add(neckBand);

    // A visible atomizer collar directly under the cap, wider than the neck stem.
    const atomizerCollar = new THREE.Mesh(
      new THREE.TorusGeometry(.32, .024, 12, 72),
      neckBandMaterial
    );
    atomizerCollar.rotation.x = Math.PI / 2;
    atomizerCollar.position.set(0, bodyHeight / 2 + .425, .012);
    bottle.add(atomizerCollar);

    // Rounded oval cap: a lathed solid with a circular top and soft shoulder radii.
    const capProfile = [
      new THREE.Vector2(0, -.44),
      new THREE.Vector2(.32, -.44),
      new THREE.Vector2(.41, -.425),
      new THREE.Vector2(.46, -.385),
      new THREE.Vector2(.49, -.325),
      new THREE.Vector2(.49, .30),
      new THREE.Vector2(.47, .375),
      new THREE.Vector2(.42, .425),
      new THREE.Vector2(.33, .44),
      new THREE.Vector2(0, .44)
    ];
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x403326,
      metalness: .10,
      roughness: .82,
      clearcoat: .12,
      clearcoatRoughness: .50
    });
    const capGeometry = new THREE.LatheGeometry(capProfile, 128);
    const capPosition = capGeometry.attributes.position;
    for (let vertex = 0; vertex < capPosition.count; vertex++) {
      const x = capPosition.getX(vertex);
      const z = capPosition.getZ(vertex);
      const y = capPosition.getY(vertex);
      const angle = Math.atan2(z, x);
      const radius = Math.hypot(x, z);
      const flute = 1 + .006 * Math.cos(angle * 32);
      const softened = Math.abs(y) < .34 ? flute : 1 + .0025 * Math.cos(angle * 32);
      capPosition.setXYZ(vertex, x * softened, y, z * softened);
    }
    capGeometry.computeVertexNormals();
    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.position.y = bodyHeight / 2 + .46 + .44;
    bottle.add(cap);

    const capRimMaterial = new THREE.MeshStandardMaterial({
      color: 0x675034,
      metalness: .20,
      roughness: .76
    });
    const capRim = new THREE.Mesh(
      new THREE.TorusGeometry(.445, .012, 8, 96),
      capRimMaterial
    );
    capRim.rotation.x = Math.PI / 2;
    capRim.position.set(0, cap.position.y - .36, 0);
    bottle.add(capRim);

    const capTopRim = new THREE.Mesh(
      new THREE.TorusGeometry(.36, .008, 8, 96),
      capRimMaterial
    );
    capTopRim.rotation.x = Math.PI / 2;
    capTopRim.position.set(0, cap.position.y + .395, 0);
    bottle.add(capTopRim);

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
      ctx.lineWidth = 4;
      ctx.strokeRect(18, 18, 1164, 624);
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
      glassMaterial.color.set(isLight ? 0xf5eddf : 0xe1d2b6);
      glassMaterial.roughness = isLight ? .065 : .082;
      glassMaterial.transmission = isLight ? .94 : .90;
      glassMaterial.clearcoat = .78;
      glassMaterial.attenuationColor.set(isLight ? 0xf0e3c9 : 0xb49360);
      glassMaterial.attenuationDistance = isLight ? 6.2 : 4.5;
      matteGlassMaterial.color.set(isLight ? 0x9e865c : 0xd0bc96);
      matteGlassMaterial.opacity = isLight ? .15 : .11;

      liquidMaterial.color.set(isLight ? 0xc98528 : 0xa56819);
      liquidMaterial.roughness = isLight ? .095 : .11;
      liquidMaterial.clearcoat = isLight ? .62 : .52;
      liquidSurfaceMaterial.color.set(isLight ? 0xf3cd82 : 0xd6a34d);
      liquidSurfaceMaterial.opacity = isLight ? .44 : .38;
      meniscusMaterial.color.set(isLight ? 0xe5b969 : 0xc58f3d);
      bubbleMaterial.color.set(isLight ? 0xffe8b8 : 0xe2c184);

      capMaterial.color.set(isLight ? 0xa27d45 : 0x59452f);
      capMaterial.metalness = isLight ? .12 : .08;
      capMaterial.roughness = isLight ? .76 : .84;
      capRimMaterial.color.set(isLight ? 0xb08a50 : 0x665034);
      capRimMaterial.roughness = isLight ? .74 : .82;
      atomizerCollar.material.color.set(isLight ? 0xb18b52 : 0x806744);
      neckMaterial.color.set(isLight ? 0xa9854e : 0x665035);
      neckMaterial.roughness = isLight ? .56 : .62;
      neckBandMaterial.color.set(isLight ? 0xb18b52 : 0x806744);
      labelBackingMaterial.color.set(isLight ? 0xb89966 : 0x846b47);
      labelBackingMaterial.roughness = isLight ? .70 : .78;
      labelBackingMaterial.metalness = isLight ? .18 : .12;

      keyLight.color.set(isLight ? 0xffefd3 : 0xe5c99a);
      keyLight.intensity = isLight ? 1.0 : 1.18;
      rimLight.color.set(isLight ? 0xc69b58 : 0xa57b42);
      rimLight.intensity = isLight ? .42 : .62;
      frontFill.color.set(isLight ? 0xfff1d8 : 0xffdfad);
      frontFill.intensity = isLight ? 2.2 : 2.7;
      scene.environmentIntensity = isLight ? .32 : .40;
      renderer.toneMappingExposure = isLight ? .96 : .98;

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
    mount.addEventListener("click", () => { shakeAt = clock.getElapsedTime(); });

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
        // Deform the actual top edge of the closed liquid volume into travelling waves.
        const liquidAttribute = liquid.geometry.attributes.position;
        const liquidVertices = liquidAttribute.array;
        for (let vertex = 0; vertex < liquidAttribute.count; vertex++) {
          const offset = vertex * 3;
          const baseY = liquidBasePositions[offset + 1];
          if (Math.abs(baseY - liquidTop) < .0001) {
            const x = liquidBasePositions[offset];
            liquidVertices[offset + 1] = baseY + liquidWaveAt(x, t, shake);
          }
        }
        liquidAttribute.needsUpdate = true;
        liquid.geometry.computeVertexNormals();

        // Animate a soft highlight film over the moving surface.
        const surfaceAttribute = liquidSurface.geometry.attributes.position;
        const surfaceArray = surfaceAttribute.array;
        for (let row = 0; row <= surfaceRows; row++) {
          for (let column = 0; column <= surfaceColumns; column++) {
            const offset = (row * (surfaceColumns + 1) + column) * 3;
            const x = surfaceArray[offset];
            const depthFactor = 1 - row / (surfaceRows + 1) * .22;
            surfaceArray[offset + 1] =
              liquidTop - row * .055 + liquidWaveAt(x, t, shake) * depthFactor;
          }
        }
        surfaceAttribute.needsUpdate = true;
        liquidSurface.geometry.computeVertexNormals();
        meniscus.position.y = liquidTop + liquidWaveAt(0, t, shake);

        // Bubbles rise through the perfume and loop back below the visible liquid line.
        bubbles.forEach(item => {
          const travel = (t * item.speed * (1 + shake * 1.8) + item.phase) % 2.55;
          item.mesh.position.y = -1.72 + travel;
          item.mesh.position.x = item.x + Math.sin(t * 1.35 + item.phase) * .035;
          item.mesh.position.z = item.z + Math.sin(t * .9 + item.phase) * .012;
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
