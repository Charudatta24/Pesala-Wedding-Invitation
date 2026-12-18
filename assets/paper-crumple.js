(() => {
  "use strict";

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const finite = (value, fallback) => (Number.isFinite(value) ? value : fallback);

  function advanceSpring(s, dt, duration, instant) {
    if (instant || duration <= 0) {
      s.value = s.target;
      s.velocity = 0;
      return false;
    }
    const omega = 8 / Math.max(0.06, duration);
    const offset = s.value - s.target;
    const term = s.velocity + omega * offset;
    const decay = Math.exp(-omega * dt);
    s.value = s.target + (offset + term * dt) * decay;
    s.velocity = (s.velocity - omega * term * dt) * decay;
    if (Math.abs(s.value - s.target) < 0.0001 && Math.abs(s.velocity) < 0.001) {
      s.value = s.target;
      s.velocity = 0;
      return false;
    }
    return true;
  }

  function randomSource(seed) {
    let value = seed | 0;
    return () => {
      value |= 0;
      value = (value + 0x6d2b79f5) | 0;
      let n = Math.imul(value ^ (value >>> 15), 1 | value);
      n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
      return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createPaperPath(rest, triangles, shortSide, density, sharpness, depth, seed) {
    const count = rest.length / 3;
    const points = Float64Array.from(rest);
    const previous = Float64Array.from(rest);
    const before = Float64Array.from(rest);
    const edges = [];
    const hinges = [];
    const adjacency = new Map();
    const random = randomSource(seed);
    const guides = Array.from({ length: density }, () => {
      const angle = random() * Math.PI * 2;
      return {
        x: Math.cos(angle),
        y: Math.sin(angle),
        phase: random() * Math.PI * 2,
        weight: random() * 0.6 + 0.4,
      };
    });

    for (let t = 0; t < triangles.length; t += 3) {
      for (let k = 0; k < 3; k++) {
        const a = triangles[t + k];
        const b = triangles[t + ((k + 1) % 3)];
        const opposite = triangles[t + ((k + 2) % 3)];
        const key = Math.min(a, b) * count + Math.max(a, b);
        const other = adjacency.get(key);
        if (!other) {
          adjacency.set(key, { a, b, opposite });
          const length = Math.hypot(rest[a * 3] - rest[b * 3], rest[a * 3 + 1] - rest[b * 3 + 1]);
          edges.push(a * 3, b * 3, length);
        } else {
          const c = other.opposite * 3;
          const d = opposite * 3;
          const length = Math.hypot(rest[c] - rest[d], rest[c + 1] - rest[d + 1]);
          const mx = (rest[c] + rest[d]) * 0.5;
          const my = (rest[c + 1] + rest[d + 1]) * 0.5;
          let weakness = 0;
          for (const guide of guides) {
            const distance = Math.abs(
              Math.sin(((mx * guide.x + my * guide.y) / shortSide) * 4 + guide.phase)
            );
            weakness = Math.max(weakness, Math.exp(-distance * distance * 80) * guide.weight);
          }
          hinges.push(c, d, length, 0.12 + (1 - weakness) * 0.75);
        }
      }
    }

    const spacing = Math.sqrt((shortSide * shortSide) / count);
    const thickness = shortSide * 0.008;
    const samples = [rest.slice()];
    const frameCount = 64;
    const stepsPerFrame = 3;
    const totalSteps = frameCount * stepsPerFrame;
    let initialRadius = 0;
    for (let i = 0; i < rest.length; i += 3) {
      initialRadius = Math.max(initialRadius, Math.hypot(rest[i] / 0.94, rest[i + 1] / 1.02));
    }
    initialRadius *= 1.02;

    function constrain(list, stride, stiffness, reverse) {
      for (let n = 0; n < list.length; n += stride) {
        const edge = reverse ? list.length - stride - n : n;
        const a = list[edge];
        const b = list[edge + 1];
        const dx = points[b] - points[a];
        const dy = points[b + 1] - points[a + 1];
        const dz = points[b + 2] - points[a + 2];
        const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (length < 0.000001) continue;
        const weight = stride === 4 ? list[edge + 3] : 1;
        const amount = (1 - list[edge + 2] / length) * 0.5 * stiffness * weight;
        points[a] += dx * amount;
        points[b] -= dx * amount;
        points[a + 1] += dy * amount;
        points[b + 1] -= dy * amount;
        points[a + 2] += dz * amount;
        points[b + 2] -= dz * amount;
      }
    }

    function separateLayers() {
      const margin = thickness * 2;
      for (let t = 0; t < triangles.length; t += 3) {
        const a = triangles[t] * 3;
        const b = triangles[t + 1] * 3;
        const c = triangles[t + 2] * 3;
        const ax = points[a];
        const ay = points[a + 1];
        const az = points[a + 2];
        const bx = points[b] - ax;
        const by = points[b + 1] - ay;
        const bz = points[b + 2] - az;
        const cx = points[c] - ax;
        const cy = points[c + 1] - ay;
        const cz = points[c + 2] - az;
        let nx = by * cz - bz * cy;
        let ny = bz * cx - bx * cz;
        let nz = bx * cy - by * cx;
        const length = Math.hypot(nx, ny, nz);
        if (length < 0.0000001) continue;
        nx /= length;
        ny /= length;
        nz /= length;
        const minX = Math.min(ax, points[b], points[c]) - margin;
        const maxX = Math.max(ax, points[b], points[c]) + margin;
        const minY = Math.min(ay, points[b + 1], points[c + 1]) - margin;
        const maxY = Math.max(ay, points[b + 1], points[c + 1]) + margin;
        const minZ = Math.min(az, points[b + 2], points[c + 2]) - margin;
        const maxZ = Math.max(az, points[b + 2], points[c + 2]) + margin;
        const bb = bx * bx + by * by + bz * bz;
        const cc = cx * cx + cy * cy + cz * cz;
        const bc = bx * cx + by * cy + bz * cz;
        const determinant = bb * cc - bc * bc;
        if (determinant < 0.0000000001) continue;
        for (let p = 0; p < points.length; p += 3) {
          if (p === a || p === b || p === c) continue;
          if (
            points[p] < minX ||
            points[p] > maxX ||
            points[p + 1] < minY ||
            points[p + 1] > maxY ||
            points[p + 2] < minZ ||
            points[p + 2] > maxZ
          ) {
            continue;
          }
          const rx = rest[p] - (rest[a] + rest[b] + rest[c]) / 3;
          const ry = rest[p + 1] - (rest[a + 1] + rest[b + 1] + rest[c + 1]) / 3;
          if (rx * rx + ry * ry < spacing * spacing * 6) continue;
          const dx = points[p] - ax;
          const dy = points[p + 1] - ay;
          const dz = points[p + 2] - az;
          const distance = dx * nx + dy * ny + dz * nz;
          const previousDistance =
            (before[p] - before[a]) * nx +
            (before[p + 1] - before[a + 1]) * ny +
            (before[p + 2] - before[a + 2]) * nz;
          const side = previousDistance >= 0 ? 1 : -1;
          if (distance * side >= thickness || Math.abs(distance) > margin) continue;
          const pb = dx * bx + dy * by + dz * bz;
          const pc = dx * cx + dy * cy + dz * cz;
          const u = (cc * pb - bc * pc) / determinant;
          const v = (bb * pc - bc * pb) / determinant;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const w = 1 - u - v;
          const correction = (thickness * side - distance) / (1 + w * w + u * u + v * v);
          for (let axis = 0; axis < 3; axis++) {
            const normal = axis === 0 ? nx : axis === 1 ? ny : nz;
            const movement = normal * correction;
            points[p + axis] += movement;
            points[a + axis] -= movement * w;
            points[b + axis] -= movement * u;
            points[c + axis] -= movement * v;
          }
        }
      }
    }

    for (let step = 1; step <= totalSteps; step++) {
      const progress = step / totalSteps;
      const compression = progress * progress * (3 - 2 * progress);
      const radius = initialRadius * (1 - compression) + shortSide * (0.19 - depth * 0.025) * compression;
      before.set(points);
      for (let i = 0; i < points.length; i += 3) {
        const x = rest[i] / shortSide;
        const y = rest[i + 1] / shortSide;
        let buckle = 0;
        for (const guide of guides) {
          buckle += Math.sin((x * guide.x + y * guide.y) * 5 + guide.phase) * guide.weight;
        }
        for (let axis = 0; axis < 3; axis++) {
          const velocity = (points[i + axis] - previous[i + axis]) * 0.55;
          previous[i + axis] = points[i + axis];
          points[i + axis] += clamp(velocity, -spacing * 0.15, spacing * 0.15);
        }
        points[i + 2] += (buckle / density) * shortSide * 0.0007 * Math.sin(progress * Math.PI);
      }
      for (let pass = 0; pass < 18; pass++) {
        constrain(hinges, 4, 0.45 * (1 - sharpness * 0.4), pass % 2 === 0);
        for (let i = 0; i < points.length; i += 3) {
          const x = points[i] / 0.94;
          const y = points[i + 1] / 1.02;
          const z = points[i + 2] / 0.86;
          const distance = Math.hypot(x, y, z);
          if (distance > radius) {
            const push = (1 - radius / distance) * 0.55;
            points[i] -= points[i] * push;
            points[i + 1] -= points[i + 1] * push;
            points[i + 2] -= points[i + 2] * push;
          }
        }
        constrain(edges, 3, 1, pass % 2 !== 0);
        if (pass === 8 || pass === 17) separateLayers();
      }
      for (let h = 0; h < hinges.length; h += 4) {
        const a = hinges[h];
        const b = hinges[h + 1];
        const length = Math.hypot(points[a] - points[b], points[a + 1] - points[b + 1], points[a + 2] - points[b + 2]);
        if (length < hinges[h + 2] * 0.86) hinges[h + 2] += (length - hinges[h + 2]) * 0.12;
      }
      if (step % stepsPerFrame === 0) samples.push(Float32Array.from(points));
    }

    const folded = Float64Array.from(points);
    for (let step = 1; step <= 80; step++) {
      const t = step / 80;
      const unfold = t * t * (3 - 2 * t);
      for (let pass = 0; pass < 12; pass++) {
        for (let i = 0; i < points.length; i++) {
          const target = folded[i] + (rest[i] - folded[i]) * unfold;
          points[i] += (target - points[i]) * (i % 3 === 2 ? 0.04 : 0.22);
        }
        constrain(hinges, 4, 0.7, pass % 2 === 0);
        constrain(edges, 3, 1, pass % 2 !== 0);
      }
    }
    const creased = Float32Array.from(points);
    return { samples, creased };
  }

  function solvePaperPathAsync(rest, triangles, shortSide, density, sharpness, depth, seed) {
    if (typeof Worker !== "function" || typeof Blob !== "function") {
      return Promise.resolve(createPaperPath(rest, triangles, shortSide, density, sharpness, depth, seed));
    }
    return new Promise((resolve) => {
      try {
        const workerSrc = `
          const clamp = ${clamp.toString()};
          const randomSource = ${randomSource.toString()};
          const createPaperPath = ${createPaperPath.toString()};
          self.onmessage = function(e) {
            const { rest, triangles, shortSide, density, sharpness, depth, seed } = e.data;
            const result = createPaperPath(rest, triangles, shortSide, density, sharpness, depth, seed);
            self.postMessage(result);
          };
        `;
        const blob = new Blob([workerSrc], { type: "application/javascript" });
        const url = URL.createObjectURL(blob);
        const worker = new Worker(url);
        worker.onmessage = (e) => {
          URL.revokeObjectURL(url);
          worker.terminate();
          resolve(e.data);
        };
        worker.onerror = () => {
          URL.revokeObjectURL(url);
          worker.terminate();
          resolve(createPaperPath(rest, triangles, shortSide, density, sharpness, depth, seed));
        };
        worker.postMessage({ rest, triangles, shortSide, density, sharpness, depth, seed });
      } catch {
        resolve(createPaperPath(rest, triangles, shortSide, density, sharpness, depth, seed));
      }
    });
  }

  function createThemePaperTexture(THREE, initialsText) {
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 720;
    texCanvas.height = 720;
    const ctx = texCanvas.getContext("2d");

    // Warm ivory-to-parchment gradient matching --ivory (#fcf7ef) & --ivory-deep (#f5e9d7)
    const bgGrad = ctx.createRadialGradient(360, 340, 40, 360, 360, 460);
    bgGrad.addColorStop(0, "#fcf7ef");
    bgGrad.addColorStop(0.6, "#f8efe1");
    bgGrad.addColorStop(1, "#f2e1c8");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 720, 720);

    // Subtle soft warm watercolor / paper warmth blotches
    const glow1 = ctx.createRadialGradient(180, 180, 10, 180, 180, 260);
    glow1.addColorStop(0, "rgba(212, 134, 40, 0.08)");
    glow1.addColorStop(1, "rgba(212, 134, 40, 0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 720, 720);

    const glow2 = ctx.createRadialGradient(540, 520, 10, 540, 520, 280);
    glow2.addColorStop(0, "rgba(140, 52, 36, 0.06)");
    glow2.addColorStop(1, "rgba(140, 52, 36, 0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 720, 720);

    // Delicate borderless gold ornament flourishes (no enclosing rectangular border)
    ctx.save();
    ctx.strokeStyle = "rgba(153, 105, 31, 0.55)";
    ctx.fillStyle = "#cf9a42";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(220, 238);
    ctx.lineTo(334, 238);
    ctx.moveTo(386, 238);
    ctx.lineTo(500, 238);
    ctx.stroke();

    ctx.translate(360, 238);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();

    // Small sacred eyebrow
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#99691f";
    ctx.font = "600 20px Montserrat, sans-serif";
    ctx.fillText("SHUBHA MUHURTHAM", 360, 200);

    // Royal Terracotta Crest Initials ("L & A")
    ctx.fillStyle = "#8c3424";
    ctx.font = "700 84px 'Dancing Script', 'Cormorant Garamond', Georgia, cursive";
    ctx.fillText(initialsText || "L & A", 360, 344);

    // Soft gold flourish line underneath
    ctx.save();
    ctx.strokeStyle = "rgba(207, 154, 66, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(245, 422);
    ctx.lineTo(475, 422);
    ctx.stroke();
    ctx.restore();

    // Subtle invitation prompt on the parchment
    ctx.fillStyle = "#6e4a41";
    ctx.font = "500 21px Montserrat, sans-serif";
    ctx.fillText("Save the Date", 360, 474);

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }

  function loadThreeModule() {
    if (window.THREE) return Promise.resolve(window.THREE);
    return import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").catch(() =>
      import("https://unpkg.com/three@0.170.0/build/three.module.js")
    );
  }

  window.initThemePaperCrumple = async function initThemePaperCrumple(options) {
    const {
      root,
      canvas,
      hit,
      initials = "L & A",
      width = 340,
      height = 360,
      crumpleAmount = 0.85,
      releaseDuration = 0.62,
      foldCount = 6,
      foldSharpness = 0.6,
      wrinkleDepth = 0.65,
      creaseStrength = 0.08,
      paperColor = "#f5e9d7",
      paperTexture = 0.24,
      roughness = 0.92,
      lightIntensity = 1.8,
      lightAngle = -35,
      shadow = true,
      shadowOpacity = 0.16,
      rotation = -4,
      seed = 7,
      detail = 64,
      onUnfold,
    } = options;

    if (!root || !canvas || !hit) return null;

    let unfolded = false;
    let disposed = false;

    const initialScale = Math.min(1, Math.max(1, root.getBoundingClientRect().width - 28) / width);
    root.style.setProperty("--pc-image-width", `${width * initialScale}px`);
    root.style.setProperty("--pc-image-height", `${height * initialScale}px`);

    let THREE;
    let renderer;
    try {
      THREE = await loadThreeModule();
      if (disposed) return null;
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      root.dataset.status = "error";
      return {
        unfold() {
          if (unfolded) return;
          unfolded = true;
          root.classList.add("paper-unfolding", "paper-settled");
          onUnfold?.();
        },
        dispose() {
          disposed = true;
        },
      };
    }

    const paperWidth = Math.max(1, finite(width, 340));
    const paperHeight = Math.max(1, finite(height, 360));
    const aspect = paperHeight / paperWidth;
    const shortSide = Math.min(1, aspect);
    const resolution = Math.round(clamp(finite(detail, 64) / 4, 8, 24));
    const columns = Math.max(8, Math.round(resolution / Math.max(1, aspect)));
    const rows = Math.max(8, Math.round(resolution * Math.min(1, aspect)));
    const rng = randomSource(finite(seed, 7));
    const sharpness = clamp(finite(foldSharpness, 0.6), 0, 1);
    const foldTotal = Math.round(clamp(finite(foldCount, 6), 3, 16));
    const depth = clamp(finite(wrinkleDepth, 0.65), 0, 2);
    const count = (columns + 1) * (rows + 1);
    const original = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);
    const curl = new Float32Array(count);
    const textureStrength = clamp(finite(paperTexture, 0.24), 0, 1);
    const indices = [];

    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= columns; col++) {
        const index = row * (columns + 1) + col;
        const u = (col + (col > 0 && col < columns ? (rng() - 0.5) * 0.5 : 0)) / columns;
        const v = (row + (row > 0 && row < rows ? (rng() - 0.5) * 0.5 : 0)) / rows;
        const x = u - 0.5;
        const y = (v - 0.5) * aspect;
        original[index * 3] = x;
        original[index * 3 + 1] = y;
        uvs[index * 2] = u;
        uvs[index * 2 + 1] = v;
        curl[index] =
          shortSide *
          textureStrength *
          (Math.pow(u, 6) * (0.03 + 0.19 * v * v) +
            Math.pow(1 - u, 5) * (0.12 - 0.1 * v) +
            Math.sin(9 * u + 2 * v) * 0.016);
        if (col < columns && row < rows) {
          const a = index;
          const b = index + 1;
          const c = index + columns + 1;
          const d = c + 1;
          if (rng() > 0.5) indices.push(a, b, d, a, d, c);
          else indices.push(a, b, c, b, d, c);
        }
      }
    }

    const paperPath = await solvePaperPathAsync(original, indices, shortSide, foldTotal, sharpness, depth, finite(seed, 7));
    if (disposed) {
      renderer.dispose();
      return null;
    }

    const renderPositions = new Float32Array(indices.length * 3);
    const renderNormals = new Float32Array(indices.length * 3);
    const renderUvs = new Float32Array(indices.length * 2);
    const faceNormals = new Float32Array(indices.length);
    const incidentFaces = Array.from({ length: count }, () => []);
    for (let i = 0; i < indices.length; i++) {
      renderUvs[i * 2] = uvs[indices[i] * 2];
      renderUvs[i * 2 + 1] = uvs[indices[i] * 2 + 1];
      incidentFaces[indices[i]].push(Math.floor(i / 3) * 3);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(renderPositions, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("normal", new THREE.BufferAttribute(renderNormals, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("uv", new THREE.BufferAttribute(renderUvs, 2));

    const grainData = new Uint8Array(128 * 128 * 4);
    for (let i = 0; i < grainData.length; i += 4) {
      const value = 100 + Math.floor(rng() * 155);
      grainData[i] = grainData[i + 1] = grainData[i + 2] = value;
      grainData[i + 3] = 255;
    }
    const grain = new THREE.DataTexture(grainData, 128, 128);
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
    grain.repeat.set(5, 5 * aspect);
    grain.magFilter = THREE.LinearFilter;
    grain.minFilter = THREE.LinearFilter;
    grain.needsUpdate = true;

    const frontTex = createThemePaperTexture(THREE, initials);
    frontTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const materialOptions = {
      roughness: clamp(finite(roughness, 0.92), 0, 1),
      metalness: 0,
      bumpMap: grain,
      bumpScale: textureStrength * 0.32,
      alphaTest: 0.04,
      alphaToCoverage: true,
      flatShading: false,
    };

    const frontMaterial = new THREE.MeshStandardMaterial({
      ...materialOptions,
      map: frontTex,
      side: THREE.FrontSide,
    });
    const backMaterial = new THREE.MeshStandardMaterial({
      ...materialOptions,
      map: frontTex,
      side: THREE.BackSide,
      color: paperColor,
    });

    const lighting = { value: 0 };
    for (const material of [frontMaterial, backMaterial]) {
      material.onBeforeCompile = (shader) => {
        shader.uniforms.paperLighting = lighting;
        shader.uniforms.paperGrain = { value: textureStrength };
        shader.fragmentShader =
          "uniform float paperLighting;\nuniform float paperGrain;\n" + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
          #include <map_fragment>
          #ifdef USE_MAP
            if (vMapUv.x < 0.0 || vMapUv.x > 1.0 || vMapUv.y < 0.0 || vMapUv.y > 1.0) discard;
            ${material === backMaterial ? "diffuseColor.rgb = diffuse;" : ""}
          #endif
        `
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
          outgoingLight = mix(diffuseColor.rgb, outgoingLight, paperLighting);
          #ifdef USE_BUMPMAP
            float fiber = texture2D(bumpMap, vBumpMapUv).r;
            vec3 tint = vec3(0.98, 0.88, 0.69);
            outgoingLight *= mix(vec3(1.0), tint * (0.59 + 0.46 * fiber), paperGrain);
          #endif
          #include <opaque_fragment>
        `
        );
      };
      material.customProgramCacheKey = () =>
        `paper-${material === backMaterial ? "stock" : "print"}`;
    }

    const depthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      alphaTest: 0.04,
      side: THREE.DoubleSide,
      map: frontTex,
    });

    const sheet = new THREE.Group();
    const front = new THREE.Mesh(geometry, frontMaterial);
    const back = new THREE.Mesh(geometry, backMaterial);
    front.castShadow = shadow;
    front.receiveShadow = shadow;
    back.receiveShadow = shadow;
    front.customDepthMaterial = depthMaterial;
    sheet.add(front, back);

    const scene = new THREE.Scene();
    scene.add(sheet);
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 10000);
    scene.add(new THREE.HemisphereLight(0xfffdf8, 0xb89674, 1.4));
    const light = new THREE.DirectionalLight(0xfffaf0, Math.max(0, finite(lightIntensity, 1.8)));
    light.castShadow = shadow;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.bias = -0.0002;
    light.shadow.normalBias = 0.6;
    light.shadow.radius = 3;
    scene.add(light, light.target);

    const floorGeometry = new THREE.PlaneGeometry(1, 1);
    const floorMaterial = new THREE.ShadowMaterial({
      opacity: clamp(finite(shadowOpacity, 0.16), 0, 1),
      depthWrite: false,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.receiveShadow = true;
    floor.visible = shadow;
    scene.add(floor);

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = shadow;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const springState = (val) => ({ value: val, target: val, velocity: 0 });
    const startAmount = clamp(finite(crumpleAmount, 0.85), 0, 1);
    const startRot = THREE.MathUtils.degToRad(finite(rotation, -4));
    const amount = springState(startAmount);
    const memory = springState(0);
    const rotZ = springState(startRot);
    const springs = [amount, memory, rotZ];

    let viewportWidth = 1;
    let viewportHeight = 1;
    let scale = paperWidth;
    let frame = 0;
    let lastTime = 0;
    let inView = true;
    let previousAmount = -1;
    let previousMemory = -1;
    const corner = new THREE.Vector3();
    const reduceMotionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

    function deform() {
      if (amount.value === previousAmount && memory.value === previousMemory) return;
      previousAmount = amount.value;
      previousMemory = memory.value;
      const fold = clamp(amount.value, 0, 1);
      const framePos = fold * (paperPath.samples.length - 1);
      const lower = Math.floor(framePos);
      const upper = Math.min(lower + 1, paperPath.samples.length - 1);
      const mix = framePos - lower;
      const from = paperPath.samples[lower];
      const to = paperPath.samples[upper];

      for (let i = 0; i < positions.length; i++) {
        positions[i] = from[i] + (to[i] - from[i]) * mix;
        positions[i] += (paperPath.creased[i] - original[i]) * memory.value * (1 - fold);
      }

      const relax = (1 - fold) * (1 - fold);
      for (let i = 0; i < count; i++) positions[i * 3 + 2] += curl[i] * relax;

      for (let face = 0; face < indices.length; face += 3) {
        const a = indices[face] * 3;
        const b = indices[face + 1] * 3;
        const c = indices[face + 2] * 3;
        const bx = positions[b] - positions[a];
        const by = positions[b + 1] - positions[a + 1];
        const bz = positions[b + 2] - positions[a + 2];
        const cx = positions[c] - positions[a];
        const cy = positions[c + 1] - positions[a + 1];
        const cz = positions[c + 2] - positions[a + 2];
        const nx = by * cz - bz * cy;
        const ny = bz * cx - bx * cz;
        const nz = bx * cy - by * cx;
        const length = Math.hypot(nx, ny, nz) || 1;
        faceNormals[face] = nx / length;
        faceNormals[face + 1] = ny / length;
        faceNormals[face + 2] = nz / length;
      }

      for (let i = 0; i < indices.length; i++) {
        const source = indices[i] * 3;
        const face = Math.floor(i / 3) * 3;
        let nx = 0;
        let ny = 0;
        let nz = 0;
        for (const neighbor of incidentFaces[indices[i]]) {
          const dot =
            faceNormals[face] * faceNormals[neighbor] +
            faceNormals[face + 1] * faceNormals[neighbor + 1] +
            faceNormals[face + 2] * faceNormals[neighbor + 2];
          const weight = THREE.MathUtils.smoothstep(dot, 0.88 - (1 - sharpness) * 0.18, 0.98);
          nx += faceNormals[neighbor] * weight;
          ny += faceNormals[neighbor + 1] * weight;
          nz += faceNormals[neighbor + 2] * weight;
        }
        const length = Math.hypot(nx, ny, nz) || 1;
        renderPositions[i * 3] = positions[source];
        renderPositions[i * 3 + 1] = positions[source + 1];
        renderPositions[i * 3 + 2] = positions[source + 2];
        renderNormals[i * 3] = nx / length;
        renderNormals[i * 3 + 1] = ny / length;
        renderNormals[i * 3 + 2] = nz / length;
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.normal.needsUpdate = true;
      geometry.computeBoundingSphere();
      geometry.computeBoundingBox();

      lighting.value = THREE.MathUtils.lerp(
        Math.min(0.45, 2 * textureStrength),
        1,
        THREE.MathUtils.smoothstep(fold + memory.value, 0, 0.4)
      );
    }

    function placeHitTarget() {
      const bounds = geometry.boundingBox;
      if (!bounds || unfolded) return;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < 8; i++) {
        corner.set(
          i & 1 ? bounds.max.x : bounds.min.x,
          i & 2 ? bounds.max.y : bounds.min.y,
          i & 4 ? bounds.max.z : bounds.min.z
        );
        corner.applyMatrix4(sheet.matrixWorld).project(camera);
        const x = ((corner.x + 1) * viewportWidth) / 2;
        const y = ((1 - corner.y) * viewportHeight) / 2;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
      hit.style.transform = `translate3d(${minX}px, ${minY}px, 0)`;
      hit.style.width = `${Math.max(88, maxX - minX)}px`;
      hit.style.height = `${Math.max(88, maxY - minY)}px`;
    }

    function render(time) {
      frame = 0;
      if (disposed || !inView || document.hidden) return;
      const dt = lastTime ? Math.min(0.04, (time - lastTime) / 1000) : 1 / 60;
      lastTime = time;

      let moving = false;
      const unfoldDuration = finite(releaseDuration, 0.62);
      for (const s of springs) {
        moving = advanceSpring(s, dt, unfoldDuration, reduceMotionMQ.matches) || moving;
      }

      deform();
      sheet.rotation.set(0, 0, rotZ.value);
      sheet.updateMatrixWorld(true);

      const shadowBounds = geometry.boundingBox;
      if (shadowBounds) {
        let backZ = Infinity;
        for (let i = 0; i < 8; i++) {
          corner.set(
            i & 1 ? shadowBounds.max.x : shadowBounds.min.x,
            i & 2 ? shadowBounds.max.y : shadowBounds.min.y,
            i & 4 ? shadowBounds.max.z : shadowBounds.min.z
          );
          corner.applyMatrix4(sheet.matrixWorld);
          backZ = Math.min(backZ, corner.z);
        }
        floor.position.z = backZ - scale * shortSide * 0.08;
      }

      renderer.render(scene, camera);
      placeHitTarget();

      if (moving) {
        wake();
      } else if (unfolded) {
        root.classList.add("paper-settled");
      }
    }

    function wake() {
      if (!frame && !disposed && inView && !document.hidden) {
        frame = requestAnimationFrame(render);
      }
    }

    function resize() {
      const rect = root.getBoundingClientRect();
      viewportWidth = Math.max(1, rect.width);
      viewportHeight = Math.max(1, rect.height);
      scale =
        paperWidth *
        Math.min(
          1,
          Math.max(1, viewportWidth - 28) / paperWidth,
          Math.max(1, viewportHeight - 28) / paperHeight
        );
      sheet.scale.setScalar(scale);
      camera.aspect = viewportWidth / viewportHeight;
      camera.position.z = viewportHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(viewportWidth, viewportHeight, false);

      const reach = Math.max(viewportWidth, viewportHeight);
      const angle = THREE.MathUtils.degToRad(finite(lightAngle, -35));
      light.position.set(Math.sin(angle) * reach, Math.cos(angle) * reach, reach * 4);
      light.shadow.camera.left = light.shadow.camera.bottom = -reach;
      light.shadow.camera.right = light.shadow.camera.top = reach;
      light.shadow.camera.near = 1;
      light.shadow.camera.far = reach * 6;
      light.shadow.camera.updateProjectionMatrix();

      floor.position.z = -scale * shortSide * 0.12;
      floor.scale.set(viewportWidth * 4, viewportHeight * 4, 1);
      root.style.setProperty("--pc-image-width", `${scale}px`);
      root.style.setProperty("--pc-image-height", `${scale * aspect}px`);
      renderer.render(scene, camera);
      placeHitTarget();
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(root);
    }
    window.addEventListener("resize", resize);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        lastTime = 0;
        if (inView) {
          resize();
          wake();
        }
      });
      io.observe(root);
    }

    deform();
    sheet.rotation.set(0, 0, rotZ.value);
    sheet.updateMatrixWorld(true);
    resize();
    root.dataset.status = "ready";
    hit.disabled = false;

    return {
      unfold() {
        if (unfolded) return;
        unfolded = true;
        hit.disabled = true;
        hit.setAttribute("aria-pressed", "true");
        root.classList.add("paper-unfolding");
        amount.target = 0;
        memory.target = clamp(finite(creaseStrength, 0.08), 0, 1);
        rotZ.target = 0;
        if (reduceMotionMQ.matches) {
          for (const s of springs) advanceSpring(s, 0, 0, true);
          root.classList.add("paper-settled");
        }
        wake();
        onUnfold?.();
      },
      dispose() {
        disposed = true;
        cancelAnimationFrame(frame);
        geometry.dispose();
        floorGeometry.dispose();
        frontMaterial.dispose();
        backMaterial.dispose();
        depthMaterial.dispose();
        floorMaterial.dispose();
        frontTex.dispose();
        grain.dispose();
        light.shadow.dispose();
        renderer.dispose();
      },
    };
  };
})();
