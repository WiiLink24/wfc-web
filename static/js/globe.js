import * as THREE from 'three';
import Globe from 'globe.gl';

const N = 10;

  const globeEl = document.getElementById("globeViz");
  if (!globeEl) {
    throw new Error("Missing #globeViz element");
  }

  const isInteractive = globeEl.dataset.interactive !== "false";
  const isHeaderMode = globeEl.dataset.mode === "header";

  // Equally spaced latitude/longitude bands across Northern and Southern hemispheres
  const bands = [
    { lat: 15, count: 8, offset: 22.5 },
    { lat: -15, count: 8, offset: 0 },
    { lat: 38, count: 6, offset: 30 },
    { lat: -38, count: 6, offset: 0 },
    { lat: 58, count: 4, offset: 45 },
    { lat: -58, count: 4, offset: 0 },
  ];

  const northCities = [];
  const southCities = [];
  for (const { lat, count, offset } of bands) {
    const step = 360 / count;
    for (let i = 0; i < count; i++) {
      let lng = -180 + offset + i * step;
      if (lng > 180) lng -= 360;
      const point = { lat, lng };
      if (lat > 0) northCities.push(point);
      else southCities.push(point);
    }
  }

  // Interleave North and South points so faces, games, and arcs distribute evenly
  const cities = [];
  for (let i = 0; i < northCities.length; i++) {
    cities.push(northCities[i], southCities[i]);
  }

  const names = [
    "Jess",
    "Alex",
    "Alex",
    "Giustino",
    "Pablo",
    "oscie",
    "Luna",
    "diego",
    "Sketch",
    "Palapeli",
    "Nova",
    "Kouacc",
    "Philemax",
    "Jau",
    "Matthe815",
  ];
  const games = [
    "Samba de Amigo",
    "UNO WiiWare",
    "Tetris Party",
    "Inazuma Eleven Go",
    "Mario Kart Wii",
    "Wii Chess",
    "Super Smash Bros. Brawl",
  ];
  const faces = [
    "jess.png",
    "alexb.png",
    "alexv.png",
    "idk.png",
    "pablo.png",
    "oscie.png",
    "luna.png",
    "diego.png",
    "palapeli.png",
    "nova.png",
    "kouacc.png",
    "matthe.png",
  ];
  const icons = [
    "samba.png",
    "uno.png",
    "tetrisparty.png",
    "inazuma.png",
    "mkw.png",
    "chess.png",
    "smash.png",
  ];

  let gData = cities.map((city, i) => {
    return {
      lat: city.lat,
      lng: city.lng,
      startLat: city.lat,
      startLng: city.lng,
      name: names[i % names.length],
      game: games[i % games.length],
      isOpen: isHeaderMode
        ? false
        : [false, true, false, true, false, false, true, false][i % 8],
      faces: faces[i % faces.length],
      icons: icons[i % icons.length],
    };
  });

  gData = gData.map((item, index) => {
    const nextItem = gData[(index + 1) % gData.length];
    return {
      ...item,
      endLat: nextItem.lat,
      endLng: nextItem.lng,
    };
  });

  let gData2 = cities.map((city, i) => {
    return {
      lat: city.lat,
      lng: city.lng,
      startLat: city.lat,
      startLng: city.lng,
    };
  });

  gData2 = gData2.map((item, index) => {
    const nextItem = gData2[(index + 1) % gData2.length];
    return {
      ...item,
      endLat: nextItem.lat,
      endLng: nextItem.lng,
    };
  });

  let gData3 = cities.map((city, i) => {
    return {
      lat: city.lat,
      lng: city.lng,
    };
  });

  const world = Globe({ animateIn: false })(globeEl)
    .globeImageUrl("/static/img/globe/earth.jpg")
    .bumpImageUrl("/static/img/globe/bump.jpg")
    .htmlElementsData(gData)
    .htmlElement((d) => {
      const el = document.createElement("div");
      if (isHeaderMode) {
        el.innerHTML =
          "<div style='display:inline-flex; align-items:flex-start; opacity:0.85; transform:scale(0.65); position:relative;'>" +
          "<img style='filter:drop-shadow(0px 0px 20px #ffffff50); width:60px; height:auto;' src='/static/img/miis/" +
          d.faces +
          "' alt=''>" +
          "<img style='width:34px; height:34px; transform:translate(-14px, -10px);' src='/static/img/games/" +
          d.icons +
          "' alt=''>" +
          "</div>";
        el.style.pointerEvents = "none";
        return el;
      }

      let isOpened = d.isOpen ? "block" : "none";
      let isClosed = d.isOpen ? "none" : "block";
      let size = d.isOpen ? "100%" : "60%";
      let opacity = d.isOpen ? "1" : "0.7";
      let size2 = d.isOpen ? "70" : "120";
      let zIndex = d.isOpen ? "1000000" : "1";
      el.innerHTML =
        "<div style='animation: fadein 0.2s linear forwards; filter:brightness(" +
        opacity +
        ") opacity(" +
        opacity +
        "); transform:scale(" +
        size +
        ");  width:330px; display:flex; gap:0px; z-index:" +
        zIndex +
        " position:relative;'><img style='transform:translate(-10px, 0); filter:drop-shadow(0px 0px 30px #ffffff60);' src='/static/img/miis/" +
        d.faces +
        "' alt='Team member' width='70px'><div style='display:" +
        isOpened +
        "; background-color:ffffff40; color:white; padding:13px; border:1.8px solid #ffffff20; backdrop-filter:blur(8px); --webkit-backdrop-filter:blur(8px); font-family:system-ui; border-radius:8px; transition:0.5s; position:relative;'><b>" +
        d.name +
        "</b> is playing </br><div style='display:flex; align-items:center; gap:10px;'><img style='top:0; right:0; transform:translate(0, -1px); postion:absolute;' src='/static/img/games/" +
        d.icons +
        "' alt='Game icon' width='20px' height='20px'> <b>" +
        d.game +
        "</b></div></div><img style='width:40px; height:40px; top:0; right:0; transform:translate(-15px, -15px); display:" +
        isClosed +
        "; postion:absolute;' src='/static/img/games/" +
        d.icons +
        "' alt='Game icon'></div>";
      el.style.width = `${size2}px`;
      if (!isInteractive) {
        el.style.pointerEvents = "none";
      }
      return el;
    })
    .backgroundColor("#ffffff00")
    .enablePointerInteraction(isInteractive)
    .arcsData(gData2.filter((_, index) => index < gData2.length / 1))
    .arcColor(() => "rgba(118, 118, 238, 0.5)")
    .arcStroke(0.7)
    .arcDashLength(0.9)
    .arcDashGap(1)
    .arcDashAnimateTime(() => Math.random() * 4000 + 2000)
    .ringsData(gData3)
    .ringColor(() => "rgb(118, 118, 238)")
    .ringMaxRadius(1)
    .ringPropagationSpeed(1)
    .ringRepeatPeriod(0.1);

  if (isHeaderMode) {
    const updateHeaderSize = () => {
      const size = Math.min(
        1230,
        Math.max(780, Math.round(window.innerWidth * 0.975)),
      );
      world.width(size).height(size);
    };
    updateHeaderSize();
    window.addEventListener("resize", updateHeaderSize);
  }

  // Auto-rotate
  const controls = world.controls();
  controls.autoRotate = true;
  controls.enableZoom = false;
  controls.autoRotateSpeed = 0.25;
  if (!isInteractive) {
    controls.enableRotate = false;
    controls.enablePan = false;
  }

  // Add clouds sphere
  const CLOUDS_IMG_URL = "/static/img/globe/clouds.png";
  const CLOUDS_ALT = 0.01;
  const CLOUDS_ROTATION_SPEED = 0.005; // deg/frame

  new THREE.TextureLoader().load(CLOUDS_IMG_URL, (cloudsTexture) => {
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(
        world.getGlobeRadius() * (1 + CLOUDS_ALT),
        75,
        75,
      ),
      new THREE.MeshPhongMaterial({
        map: cloudsTexture,
        transparent: true,
        opacity: 0.5,
      }),
    );
    world.scene().add(clouds);

    (function rotateClouds() {
      clouds.rotation.y += (CLOUDS_ROTATION_SPEED * Math.PI) / 180;
      requestAnimationFrame(rotateClouds);
    })();
  });