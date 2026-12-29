// Puts a small 3D CENSORED bar over every name on the page. The plain bar is already in the picture, so nothing shows without this.
import * as THREE from './three/three.module.min.js';
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.fonts.load('80px ' + getComputedStyle(document.body).fontFamily, 'CENSORED').catch(() => 0).then(() => {
  const SIZE = 512, VIEW = 1.5, gl = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); gl.setSize(SIZE, SIZE, false);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(2 * Math.atan(VIEW / 2 / 4) * 180 / Math.PI, 1, .1, 10); cam.position.z = 4;
  const words = document.createElement('canvas'); words.width = 1024; words.height = 200;
  const pen = words.getContext('2d'); pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.font = '150px ' + getComputedStyle(document.body).fontFamily;
  pen.font = Math.min(170, 150 * 980 / pen.measureText('CENSORED').width) + 'px ' + getComputedStyle(document.body).fontFamily; pen.fillText('CENSORED', 512, 104);
  const print = new THREE.CanvasTexture(words); print.colorSpace = THREE.SRGBColorSpace; print.anisotropy = 8;
  const bar = new THREE.Group(), box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .09), new THREE.MeshStandardMaterial({ color: 0xe01414, roughness: .5 }));
  const text = new THREE.Mesh(new THREE.PlaneGeometry(.88, .88 * 200 / 1024), new THREE.MeshBasicMaterial({ map: print, transparent: true })); text.position.z = .047;
  const lamp = new THREE.DirectionalLight(0xffffff, 3); lamp.position.set(-1, 2, 3); bar.add(box, text); scene.add(bar, lamp, new THREE.AmbientLight(0xffffff, 1));
  function draw(ms) {
    requestAnimationFrame(draw);
    document.querySelectorAll('canvas.bar').forEach((c, i) => {
      const r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const px = Math.min(SIZE, Math.round(r.width * Math.min(2, devicePixelRatio))), t = ms / 1000 + i * .9; if (c.width !== px) c.width = c.height = px;
      box.scale.y = +c.dataset.shape; bar.scale.setScalar(1.1); bar.rotation.set(Math.sin(t * 1.7) * .12, Math.sin(t * 1.3) * .34, .087 + Math.sin(t * 2.1) * .02);
      gl.setViewport(0, 0, px, px); gl.clear(); gl.render(scene, cam); const to = c.getContext('2d'); to.clearRect(0, 0, px, px); to.drawImage(gl.domElement, 0, SIZE - px, px, px, 0, 0, px, px);
    });
  }
  requestAnimationFrame(draw);
}).catch(() => 0);
