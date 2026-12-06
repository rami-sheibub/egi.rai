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
    const keyLight = new THREE.DirectionalLight(0xffe5b7, .82);
    keyLight.position.set(-4, 5, 7);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd5a45c, .30);
    rimLight.position.set(4, 1.5, -4);
    scene.add(rimLight);
    const frontFill = new THREE.PointLight(0xffedcc, 1.35, 12, 2);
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
      shape.lineTo(right, shoulderStart);
      shape.bezierCurveTo(
        right, shoulderStart + .58,
        shoulderX + .16, top,
        shoulderX, top
      );
      shape.lineTo(-shoulderX, top);
      shape.bezierCurveTo(
        -shoulderX - .16, top,
        left, shoulderStart + .58,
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

    const bodyWidth = 3.10;
    const bodyHeight = 4.12;
    const bodyDepth = .66;
    const bodyShape = perfumeBodyShape(bodyWidth, bodyHeight, .58, .34, .94);

    // The glass is a single closed solid with beveled front, back and side walls.
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5b4630,
      metalness: 0,
      roughness: .16,
      transmission: .48,
      thickness: .32,
      ior: 1.46,
      clearcoat: .24,
      clearcoatRoughness: .18,
      attenuationColor: new THREE.Color(0x5a4025),
      attenuationDistance: 2.9,
      side: THREE.DoubleSide
    });
    const glassBody = new THREE.Mesh(extruded(bodyShape, bodyDepth, true), glassMaterial);
    glassBody.renderOrder = 2;
    bottle.add(glassBody);

    // Narrow satin-glass facets at the outer edges preserve the old matte segmented finish.
    const matteGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9b8057,
      metalness: 0,
      roughness: .88,
      clearcoat: 0,
      transparent: true,
      opacity: .16,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const matteGlassPanelShape = roundedRectShape(.085, 2.66, .042);
    [-1, 1].forEach(side => {
      const panel = new THREE.Mesh(new THREE.ShapeGeometry(matteGlassPanelShape, 12), matteGlassMaterial);
      panel.position.set(side * 1.435, -.30, .405);
      panel.renderOrder = 2.35;
      bottle.add(panel);
    });

    // Liquid is an independent closed volume; its top is a real horizontal meniscus.
    const liquidTop = 1.05;
    const liquidShape = bottomRoundedFill(2.72, -1.90, liquidTop, .48);
    const liquidMaterial = new THREE.MeshStandardMaterial({
      color: 0xa96d1f,
      metalness: .015,
      roughness: .24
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
        Math.sin(x * 1.90 + time * .82) * .020 +
        Math.sin(x * 3.80 - time * .67) * .009 +
        Math.sin(x * 1.05 + time * .48) * .005;
      const impactRipple = Math.sin(x * 4.7 - time * 3.0) * .052 * impact;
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
    const liquidSurfaceMaterial = new THREE.MeshStandardMaterial({
      color: 0xd6a34d,
      metalness: .01,
      roughness: .20,
      transparent: true,
      opacity: .46,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const liquidSurface = new THREE.Mesh(liquidSurfaceGeometry, liquidSurfaceMaterial);
    liquidSurface.renderOrder = 1.5;
    bottle.add(liquidSurface);

    const meniscusMaterial = new THREE.MeshStandardMaterial({
      color: 0xc28b3c,
      roughness: .22,
      metalness: .01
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
      [-.78, .14], [.56, .12], [.08, .10], [-.42, .13], [.86, .09]
    ];
    const bubbles = [];
    bubblePositions.forEach((p, index) => {
      const radius = index % 3 === 0 ? .020 : .014;
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 12), bubbleMaterial);
      mesh.position.set(p[0], -1.6 + index * .24, p[1]);
      bottle.add(mesh);
      bubbles.push({
        mesh,
        x: p[0],
        z: p[1],
        phase: (index * .37) % 2.45,
        speed: .095 + (index % 3) * .022,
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
    ctx.font = "500 132px Arial, sans-serif";
    ctx.fillText("EGI.RAI", 600, 270);
    ctx.fillStyle = "#c8a66e";
    ctx.font = "34px Arial, sans-serif";
    ctx.fillText("P A R F U M", 600, 390);
    ctx.fillStyle = "#b39a70";
    ctx.font = "22px Arial, sans-serif";
    ctx.fillText("NO. 01 — SIGNATURE", 600, 485);
    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const labelShape = roundedRectShape(2.28, 1.26, .045);
    const labelBackingMaterial = new THREE.MeshStandardMaterial({
      color: 0x55452f, metalness: .04, roughness: .82
    });
    const labelBack = new THREE.Mesh(extruded(labelShape, .012, false), labelBackingMaterial);
    labelBack.position.set(0, -.12, .388);
    labelBack.renderOrder = 4;
    bottle.add(labelBack);
    const labelFaceMaterial = new THREE.MeshStandardMaterial({
      map: labelTexture, roughness: .72, metalness: 0
    });
    const label = new THREE.Mesh(new THREE.PlaneGeometry(2.22, 1.20), labelFaceMaterial);
    label.position.set(0, -.12, .402);
    label.renderOrder = 5;
    bottle.add(label);

    // Smooth round atomizer stem and two subtle collar rings.
    const neckProfile = [
      new THREE.Vector2(0, -.28),
      new THREE.Vector2(.205, -.28),
      new THREE.Vector2(.235, -.25),
      new THREE.Vector2(.235, .23),
      new THREE.Vector2(.215, .28),
      new THREE.Vector2(0, .28)
    ];
    const neckMaterial = new THREE.MeshStandardMaterial({
      color: 0x5a452d, metalness: .06, roughness: .62
    });
    const neck = new THREE.Mesh(new THREE.LatheGeometry(neckProfile, 72), neckMaterial);
    neck.position.y = bodyHeight / 2 + .20;
    bottle.add(neck);

    const neckBandMaterial = new THREE.MeshStandardMaterial({
      color: 0x896d46, metalness: .10, roughness: .72
    });
    const neckBand = new THREE.Mesh(
      new THREE.TorusGeometry(.235, .016, 10, 72), neckBandMaterial
    );
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(0, bodyHeight / 2 + .025, 0);
    bottle.add(neckBand);

    const atomizerCollar = new THREE.Mesh(
      new THREE.TorusGeometry(.225, .014, 10, 72), neckBandMaterial
    );
    atomizerCollar.rotation.x = Math.PI / 2;
    atomizerCollar.position.set(0, bodyHeight / 2 + .43, 0);
    bottle.add(atomizerCollar);

    // Rounded oval cap: a lathed solid with a circular top and soft shoulder radii.
    const capProfile = [
      new THREE.Vector2(0, -.48),
      new THREE.Vector2(.34, -.48),
      new THREE.Vector2(.44, -.465),
      new THREE.Vector2(.49, -.425),
      new THREE.Vector2(.52, -.36),
      new THREE.Vector2(.52, .33),
      new THREE.Vector2(.50, .41),
      new THREE.Vector2(.46, .46),
      new THREE.Vector2(.36, .48),
      new THREE.Vector2(0, .48)
    ];
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0x4b3b29, metalness: .035, roughness: .86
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
    cap.position.y = bodyHeight / 2 + .46 + .48;
    bottle.add(cap);

    const capRimMaterial = new THREE.MeshStandardMaterial({
      color: 0x675034,
      metalness: .045,
      roughness: .84
    });
    const capRim = new THREE.Mesh(
      new THREE.TorusGeometry(.475, .012, 8, 96),
      capRimMaterial
    );
    capRim.rotation.x = Math.PI / 2;
    capRim.position.set(0, cap.position.y - .36, 0);
    bottle.add(capRim);

    const capTopRim = new THREE.Mesh(
      new THREE.TorusGeometry(.39, .008, 8, 96),
      capRimMaterial
    );
    capTopRim.rotation.x = Math.PI / 2;
    capTopRim.position.set(0, cap.position.y + .435, 0);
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
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, 1164, 624);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLight ? "#513817" : "#e7d2a7";
      ctx.font = "500 132px Arial, sans-serif";
      ctx.fillText("EGI.RAI", 600, 270);
      ctx.fillStyle = isLight ? "#8a622d" : "#c8a66e";
      ctx.font = "34px Arial, sans-serif";
      ctx.fillText("P A R F U M", 600, 390);
      ctx.fillStyle = isLight ? "#7a603d" : "#b39a70";
      ctx.font = "22px Arial, sans-serif";
      ctx.fillText("NO. 01 — SIGNATURE", 600, 485);
      labelTexture.needsUpdate = true;
    }

    function applyTheme() {
      const isLight = document.documentElement.classList.contains("light-theme");

      glassMaterial.color.set(isLight ? 0x927951 : 0x4c3928);
      glassMaterial.roughness = isLight ? .13 : .17;
      glassMaterial.transmission = isLight ? .62 : .42;
      glassMaterial.clearcoat = isLight ? .30 : .20;
      glassMaterial.attenuationColor.set(isLight ? 0xd9c49b : 0x3c2a1a);
      glassMaterial.attenuationDistance = isLight ? 4.2 : 2.5;
      matteGlassMaterial.color.set(isLight ? 0xb18c55 : 0x9a7950);
      matteGlassMaterial.opacity = isLight ? .16 : .13;

      liquidMaterial.color.set(isLight ? 0xc18a38 : 0xa96b20);
      liquidMaterial.roughness = isLight ? .22 : .25;
      liquidSurfaceMaterial.color.set(isLight ? 0xe9bd70 : 0xc8923f);
      liquidSurfaceMaterial.opacity = isLight ? .48 : .42;
      meniscusMaterial.color.set(isLight ? 0xd9a858 : 0xb87e2f);
      bubbleMaterial.color.set(isLight ? 0xffe3ad : 0xd6b477);

      capMaterial.color.set(isLight ? 0x987345 : 0x4b3b29);
      capMaterial.roughness = isLight ? .78 : .86;
      capRimMaterial.color.set(isLight ? 0xb18b52 : 0x675034);
      capRimMaterial.roughness = isLight ? .80 : .86;
      atomizerCollar.material.color.set(isLight ? 0xa6814a : 0x72583a);
      neckMaterial.color.set(isLight ? 0xa47c42 : 0x5a452d);
      neckMaterial.roughness = isLight ? .64 : .70;
      neckBandMaterial.color.set(isLight ? 0xb18b52 : 0x896d46);
      labelBackingMaterial.color.set(isLight ? 0xa98550 : 0x55452f);
      labelBackingMaterial.roughness = isLight ? .82 : .86;
      labelBackingMaterial.metalness = .04;

      keyLight.color.set(isLight ? 0xffefd3 : 0xe5c99a);
      keyLight.intensity = isLight ? .78 : .82;
      rimLight.color.set(isLight ? 0xc69b58 : 0xa57b42);
      rimLight.intensity = isLight ? .24 : .30;
      frontFill.color.set(isLight ? 0xfff1d8 : 0xffdfad);
      frontFill.intensity = isLight ? 1.2 : 1.35;
      scene.environmentIntensity = isLight ? .23 : .25;
      renderer.toneMappingExposure = isLight ? .94 : .92;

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
    bottle.rotation.set(.006, -.105, -.012);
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
        bottle.rotation.y += ((-.105 + pointerX * .045 + Math.sin(t * .42) * .004 + Math.sin(t * 22) * shake * .009) - bottle.rotation.y) * .024;
        bottle.rotation.x += ((.006 + pointerY * .020 + Math.sin(t * 22 + .8) * shake * .006) - bottle.rotation.x) * .024;
        bottle.rotation.z = -.012 + Math.sin(t * .32) * .003 + Math.sin(t * 22 + .4) * shake * .005;
        bottle.position.y = bottle.userData.baseY + Math.sin(t * .38) * .012 + Math.sin(t * 22) * shake * .012;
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
          const travel = (t * item.speed * (1 + shake * 1.2) + item.phase) % 2.55;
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
