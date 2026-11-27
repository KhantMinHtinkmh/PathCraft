import * as THREE from 'three';

export function createRoadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base warm slate avenue asphalt
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 4200; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197 + Math.floor(i / 7) * 31) % 512;
    const shade = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.08)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2, 2);
  }

  // Sidewalk / promenade stone edge strips
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 42, 512);
  ctx.fillRect(470, 0, 42, 512);

  // Curbstones
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(42, 0, 8, 512);
  ctx.fillRect(462, 0, 8, 512);

  // Paving joints along sidewalks
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(42, y);
    ctx.moveTo(470, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Warm amber outer lane lines
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(62, 0, 5, 512);
  ctx.fillRect(445, 0, 5, 512);

  // Dashed lane dividers for 3 gate lanes
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  for (let y = 16; y < 512; y += 64) {
    ctx.fillRect(184, y, 6, 32);
    ctx.fillRect(322, y, 6, 32);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 10);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createGroundBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1600; i++) {
    const x = (i * 53) % 256;
    const y = (i * 139) % 256;
    const v = 108 + ((i * 29) % 42);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(10, 15, 28, 0.62)');
  grad.addColorStop(0.55, 'rgba(10, 15, 28, 0.28)');
  grad.addColorStop(1, 'rgba(10, 15, 28, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGateBannerTexture(
  badgeLabel: string,
  title: string,
  metricLine: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 220;
  const ctx = canvas.getContext('2d')!;

  // Dark architectural sign plate
  ctx.fillStyle = '#0b1222';
  ctx.fillRect(0, 0, 640, 220);

  // Top color accent strip
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 640, 14);

  // Crisp metallic frame border
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 632, 212);

  // Gate badge label
  ctx.fillStyle = accentHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 22px "Outfit", "Noto Sans Myanmar", sans-serif';
  ctx.fillText(badgeLabel.toUpperCase(), 320, 40);

  // Title text (clipped cleanly to 2 lines max)
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 32px "Outfit", "Noto Sans Myanmar", sans-serif';

  const words = title.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const testLine = current ? `${current} ${w}` : w;
    if (ctx.measureText(testLine).width > 580 && current) {
      lines.push(current);
      current = w;
    } else {
      current = testLine;
    }
  }
  if (current) lines.push(current);

  const displayLines = lines.slice(0, 2);
  if (displayLines.length === 1) {
    ctx.fillText(displayLines[0], 320, 108);
  } else {
    ctx.fillText(displayLines[0], 320, 88);
    ctx.fillText(displayLines[1], 320, 128);
  }

  // Subtle horizontal divider
  ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.fillRect(48, 158, 544, 2);

  // Metric sub-line
  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 24px "JetBrains Mono", "Noto Sans Myanmar", monospace';
  ctx.fillText(metricLine, 320, 188);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}
