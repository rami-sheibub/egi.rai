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
        right + .018, bottom + r + .72,
        right + .018, shoulderStart - .28,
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
        left - .018, shoulderStart - .28,
        left - .018, bottom + r + .72,
        left, bottom + r
      );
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

    const bodyWidth = 2.82;
    const bodyHeight = 4.36;
    const bodyDepth = .70;
    const bodyShape = perfumeBodyShape(bodyWidth, bodyHeight, .62, .34, 1.15);

    // The glass is a single closed solid with beveled front, back and side walls.
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe0d2b6,
      metalness: .01,
      roughness: .17,
      transmission: .72,
      thickness: .62,
      ior: 1.48,
      clearcoat: .48,
      clearcoatRoughness: .16,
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
    const matteGlassPanelShape = roundedRectShape(.075, 2.56, .035);
    [-1, 1].forEach(side => {
      const panel = new THREE.Mesh(new THREE.ShapeGeometry(matteGlassPanelShape, 12), matteGlassMaterial);
      panel.position.set(side * 1.285, -.34, .435);
      panel.renderOrder = 2.35;
      bottle.add(panel);
    });

    // Liquid is an independent closed volume; its top is a real horizontal meniscus.
    const liquidTop = 1.10;
    const liquidShape = bottomRoundedFill(2.54, -1.99, liquidTop, .48);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb77c2c,
      metalness: .015,
      roughness: .27,
      transmission: 0,
      thickness: 0,
      ior: 1.36,
      clearcoat: .42,
      clearcoatRoughness: .22,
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
      const edgeFade = Math.max(.22, 1 - Math.pow(Math.abs(x) / 1.30, 4));
      const travellingWave =
        Math.sin(x * 2.45 + time * 1.55) * .034 +
        Math.sin(x * 4.75 - time * 1.12) * .013 +
        Math.sin(x * 1.25 + time * .72) * .012;
      const impactRipple = Math.sin(x * 5.4 - time * 4.2) * .072 * impact;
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
      color: 0xe1b76b,
      metalness: .015,
      roughness: .16,
      clearcoat: .92,
      clearcoatRoughness: .10,
      transparent: true,
      opacity: .30,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const liquidSurface = new THREE.Mesh(liquidSurfaceGeometry, liquidSurfaceMaterial);
    liquidSurface.renderOrder = 1.5;
    bottle.add(liquidSurface);

    const meniscusMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd5a653,
      roughness: .22,
      metalness: .025,
      clearcoat: .68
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

    // Rounded oval cap: a lathed solid with a circular top and soft shoulder radii.
    const capProfile = [
      new THREE.Vector2(0, -.37),
      new THREE.Vector2(.29, -.37),
      new THREE.Vector2(.365, -.355),
      new THREE.Vector2(.405, -.32),
      new THREE.Vector2(.425, -.265),
      new THREE.Vector2(.425, .255),
      new THREE.Vector2(.407, .315),
      new THREE.Vector2(.37, .355),
      new THREE.Vector2(.30, .37),
      new THREE.Vector2(0, .37)
    ];
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x403326,
      metalness: .18,
      roughness: .72,
      clearcoat: .22,
      clearcoatRoughness: .38
    });
    const capGeometry = new THREE.LatheGeometry(capProfile, 128);
    const capPosition = capGeometry.attributes.position;
    for (let vertex = 0; vertex < capPosition.count; vertex++) {
      const x = capPosition.getX(vertex);
      const z = capPosition.getZ(vertex);
      const y = capPosition.getY(vertex);
      const angle = Math.atan2(z, x);
      const radius = Math.hypot(x, z);
      const flute = 1 + .0045 * Math.cos(angle * 32);
      const softened = Math.abs(y) < .29 ? flute : 1 + .002 * Math.cos(angle * 32);
      capPosition.setXYZ(vertex, x * softened, y, z * softened);
    }
    capGeometry.computeVertexNormals();
    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.position.y = bodyHeight / 2 + .38 + .37;
    bottle.add(cap);

    const capRimMaterial = new THREE.MeshStandardMaterial({
      color: 0x675034,
      metalness: .20,
      roughness: .76
    });
    const capRim = new THREE.Mesh(
      new THREE.TorusGeometry(.385, .014, 8, 96),
      capRimMaterial
    );
    capRim.rotation.x = Math.PI / 2;
    capRim.position.set(0, cap.position.y - .30, 0);
    bottle.add(capRim);

    const capTopRim = new THREE.Mesh(
      new THREE.TorusGeometry(.31, .009, 8, 96),
      capRimMaterial
    );
    capTopRim.rotation.x = Math.PI / 2;
    capTopRim.position.set(0, cap.position.y + .335, 0);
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
      glassMaterial.color.set(isLight ? 0xf1e7d5 : 0xc6b28f);
      glassMaterial.roughness = isLight ? .19 : .22;
      glassMaterial.transmission = isLight ? .76 : .66;
      glassMaterial.clearcoat = .42;
      glassMaterial.attenuationColor.set(isLight ? 0xe8d7b6 : 0x88704b);
      glassMaterial.attenuationDistance = isLight ? 5.8 : 4.0;
      matteGlassMaterial.color.set(isLight ? 0x9e865c : 0xd0bc96);
      matteGlassMaterial.opacity = isLight ? .15 : .11;

      liquidMaterial.color.set(isLight ? 0xc58b38 : 0x96601f);
      liquidMaterial.roughness = isLight ? .24 : .30;
      liquidMaterial.clearcoat = isLight ? .48 : .34;
      liquidSurfaceMaterial.color.set(isLight ? 0xf1cf8c : 0xc99c50);
      liquidSurfaceMaterial.opacity = isLight ? .34 : .26;
      meniscusMaterial.color.set(isLight ? 0xe5bd73 : 0xb98a43);
      bubbleMaterial.color.set(isLight ? 0xffe8b8 : 0xe2c184);

      capMaterial.color.set(isLight ? 0x8a693b : 0x403326);
      capMaterial.metalness = isLight ? .22 : .16;
      capMaterial.roughness = isLight ? .68 : .76;
      capRimMaterial.color.set(isLight ? 0xb08a50 : 0x665034);
      neckMaterial.color.set(isLight ? 0x9b7541 : 0x55432e);
      neckBandMaterial.color.set(isLight ? 0xb18b52 : 0x806744);
      labelBackingMaterial.color.set(isLight ? 0xb89966 : 0x846b47);

      keyLight.color.set(isLight ? 0xffefd3 : 0xe5c99a);
      keyLight.intensity = isLight ? 1.0 : 1.18;
      rimLight.color.set(isLight ? 0xc69b58 : 0xa57b42);
      rimLight.intensity = isLight ? .42 : .62;
      frontFill.color.set(isLight ? 0xfff1d8 : 0xffdfad);
      frontFill.intensity = isLight ? 3.2 : 4.2;
      scene.environmentIntensity = isLight ? .38 : .52;
      renderer.toneMappingExposure = isLight ? .96 : 1.0;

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
