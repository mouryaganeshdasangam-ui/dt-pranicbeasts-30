/* ═══════════════════ DT-Pranic Beasts – App Engine ═══════════════════ */

// ── Beast Data ──
const BEASTS = [
  { id:1, name:"Anantha", cls:"pralaya", clsLabel:"Pralaya Class", img:"images/image_9.jpg", abilities:["Infinite Coil","Void Balance","Existence Pulse"], prana:98, combat:95, threat:99, desc:"The Cosmic Serpent whose infinite coils anchor reality itself. Anantha exists beyond physical space, its body looping through dimensions.", lore:"Observers describe its movement as partially anti-gravitational due to vortex-structured prāṇa streams. It stabilizes planetary systems and prevents cosmic collapse.", relations:"Counterbalances Kaala's time distortion. Allied with Adhi Kurma for cosmic stability." },
  { id:2, name:"Kaala", cls:"pralaya", clsLabel:"Pralaya Class", img:"images/image_29.jpg", abilities:["Time Collapse","Chrono Reversal","Entropy Field"], prana:97, combat:93, threat:98, desc:"The Time Devourer who bends causality. Kaala's presence warps temporal flow, aging or reversing everything within its domain.", lore:"Its abilities emerge from specialized organs capable of compressing and releasing chrono-prānic energy, manifesting as temporal distortions.", relations:"Eternal rival of Anantha. Feared by all lower-class beasts." },
  { id:3, name:"Light", cls:"pralaya", clsLabel:"Pralaya Class", img:"images/image_49.jpg", abilities:["Solar Nova Burst","Rebirth Cycle","Prana Radiation"], prana:96, combat:90, threat:97, desc:"The Radiant Phoenix of the Dragon Temple. Light embodies pure solar prāṇa, capable of devastating nova bursts and self-resurrection.", lore:"Each rebirth cycle increases its power exponentially. Its prāṇa radiation can purify or annihilate depending on the frequency emitted.", relations:"Source of energy for many lower-class beasts. Symbiotic with Agnidhara." },
  { id:4, name:"Adhi Kurma", cls:"pralaya", clsLabel:"Pralaya Class", img:"images/image_7.jpg", abilities:["999 Histories Shell","Temporal Memory","Cosmic Stability"], prana:94, combat:85, threat:96, desc:"The Ancient Tortoise bearing 999 histories on its shell. Each plate records a timeline, granting immense cosmic knowledge.", lore:"Its shell functions as a prānic archive, storing compressed temporal data across multiple dimensional layers.", relations:"Allied with Anantha to maintain cosmic stability. Provides temporal knowledge to Ratna Netra." },
  { id:5, name:"Vajra Garuda Prime", cls:"maha", clsLabel:"Mahā-Viplava Class", img:"images/image_40.jpg", abilities:["Adaptive Evolution","Vajra Strike","Sky Dominion"], prana:92, combat:94, threat:93, desc:"The evolved apex form of the Garuda lineage. Vajra Garuda Prime adapts to any threat through real-time biological evolution.", lore:"Its adaptive evolution organs allow rapid cellular restructuring, making it virtually impossible to defeat with the same strategy twice.", relations:"Commands Garuda as a subordinate. Rivals Supratika for territorial dominance." },
  { id:6, name:"Varaha", cls:"maha", clsLabel:"Mahā-Viplava Class", img:"images/image_23.jpg", abilities:["Continental Lift","Core Link","Seismic Authority"], prana:90, combat:92, threat:91, desc:"The World-Lifter whose tusks can elevate continents. Varaha's seismic authority reshapes planetary geography.", lore:"Its core link ability connects directly to a planet's magnetic and tectonic systems, granting absolute geological control.", relations:"Allied with Supratika and Nandi. Opposes Makara's oceanic expansion." },
  { id:7, name:"Makara", cls:"maha", clsLabel:"Mahā-Viplava Class", img:"images/makara_1.jpg", abilities:["Abyss Pressure Control","Tidal Command","Deep Ocean Surge"], prana:89, combat:88, threat:90, desc:"The Abyssal Leviathan ruling all oceanic depths. Makara commands tidal forces and crushing deep-sea pressure.", lore:"Its abyss pressure organs generate gravitational micro-fields that can compress water into solid barriers or devastating projectiles.", relations:"Territorial rival of Varaha. Controls deep-ocean ecosystems." },
  { id:8, name:"Garuda", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/garuda_hq.jpg", abilities:["Divine Flight","Solar Dive","Sky Predation"], prana:86, combat:89, threat:85, desc:"The Divine Raptor whose wings generate hurricane-force prāṇa currents. Garuda's solar dive attacks channel stellar energy.", lore:"Its flight organs produce anti-gravitational prāṇa fields. Solar dive channels concentrated thermal prāṇa through reinforced talons.", relations:"Subordinate to Vajra Garuda Prime. Hunts Vajra Kantaka and lesser beasts." },
  { id:9, name:"Supratika", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_38.jpg", abilities:["Titan Charge","Earth Shatter","War Momentum"], prana:85, combat:91, threat:84, desc:"The Living Siege Engine — a titan-class war elephant whose charge generates shockwaves through pure kinetic prāṇa.", lore:"Titan Muscle Bundles channel prānic energy to amplify physical force by orders of magnitude. Each footfall registers on seismographs.", relations:"Bonded with Varaha and Nandi. Territorial rival of Vajra Garuda Prime." },
  { id:10, name:"Nandi", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_0.jpg", abilities:["Prana Resonance","Guardian Roar","Divine Strength"], prana:88, combat:87, threat:83, desc:"The Primal Guardian whose resonance horns amplify prāṇa across vast distances. Nandi serves as guardian of sacred temple thresholds.", lore:"Shiva Cortex enhances battle awareness. Twin Core Energy Reactor System generates and circulates purified prāṇa through Vajra Bone Shell.", relations:"Guardian ally of Varaha and Supratika. Respected by all beast classes." },
  { id:11, name:"Kala Vajra", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_20.jpg", abilities:["Time Harden","Kinetic Burst","Armored Impact"], prana:82, combat:86, threat:80, desc:"The Temporal Armadillo whose shell hardens by compressing time layers, making it virtually indestructible in combat.", lore:"Time Harden ability compresses local temporal flow around its shell, creating a multi-layered temporal armor effect.", relations:"Defensive partner of Raktha Kethu in combat scenarios." },
  { id:12, name:"Agnidhara", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_47.jpg", abilities:["Magma Flow","Volcanic Surge","Flame Core"], prana:84, combat:88, threat:82, desc:"The Volcanic Wyrm who channels planetary magma through prānic conduits. Agnidhara's flame core burns with stellar intensity.", lore:"Its magma flow organs tap directly into subterranean thermal energy, converting geological heat into devastating prānic fire attacks.", relations:"Symbiotic with Light's solar energy. Territorial in volcanic regions." },
  { id:13, name:"Vajra Kantaka", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_5.jpg", abilities:["Thunder Spikes","Lightning Armor","Storm Impale"], prana:80, combat:85, threat:79, desc:"The Poison Heart Scorpion armored with electrified vajra spikes. Its bio-toxin generators produce lethal venom prāna.", lore:"Poison Heart Core generates venom energy. Toxic Prana Flow distributes neurotoxins through stinger-tipped appendages.", relations:"Hunted by Garuda. Preys on smaller ecosystem creatures." },
  { id:14, name:"Raktha Kethu", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_24.jpg", abilities:["Blood Rage Amplification","War Instinct","Combat Growth"], prana:78, combat:90, threat:81, desc:"The Blood Berserker who grows stronger from combat damage. Each wound amplifies its prānic rage to devastating levels.", lore:"Blood Rage Amplification converts pain signals into prānic power surges. The more damage sustained, the more lethal it becomes.", relations:"Combat partner with Kala Vajra. Feared by Māya-Jaal class beasts." },
  { id:15, name:"Ratna Netra", cls:"maya", clsLabel:"Māya-Jaal Class", img:"images/ratna_netra.jpg", abilities:["Energy Sight","Future Trace","Prana Detection"], prana:83, combat:60, threat:72, desc:"The All-Seeing Oracle with gemstone eyes that perceive prāṇa flows, energy signatures, and possible future timelines.", lore:"Its crystalline eye organs function as prānic spectrometers, analyzing energy wavelengths across multiple dimensional frequencies.", relations:"Provides intelligence to high-tier beasts. Receives temporal data from Adhi Kurma." },
  { id:16, name:"Khadgashira", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_12.jpg", abilities:["Blade Charge","Piercing Strike","Momentum Slash"], prana:76, combat:84, threat:77, desc:"The Sword-Headed Beast whose cranial blade channels kinetic prāṇa into devastating slashing attacks.", lore:"Its skull evolved into a prānic blade — a biological weapon of extraordinary sharpness reinforced by energy crystallization.", relations:"Rivalry with Kala Vajra over hunting grounds." },
  { id:17, name:"Vali", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_13.jpg", abilities:["Strength Absorption","Titan Grip","Battle Dominance"], prana:81, combat:93, threat:86, desc:"The Strength Thief who absorbs half the combat power of any opponent. Vali's grip drains prāṇa through physical contact.", lore:"Strength Absorption organs function through prānic osmosis — upon contact, specialized cells siphon the opponent's energy reserves.", relations:"One of the most feared combat beasts. Few dare challenge Vali directly." },
  { id:18, name:"Rudra Vrika", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/rudra_vrika.jpg", abilities:["Rudra Howl","Storm Fang","Pack Fury"], prana:75, combat:82, threat:76, desc:"The Storm Wolf whose howl generates prānic tempests. Rudra Vrika leads pack assaults with coordinated energy attacks.", lore:"Its vocal organs produce ultra-low frequency prānic waves that destabilize enemy nervous systems and shatter physical structures.", relations:"Pack leader of Maha Vrika and Hima Vrika. Allied with Pavan." },
  { id:19, name:"Maha Vrika", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/maha_vrika.jpg", abilities:["Alpha Dominion","Endurance Surge","Territory Command"], prana:73, combat:80, threat:74, desc:"The Great Wolf — an endurance-focused predator who outlasts all opponents through superior prānic stamina reserves.", lore:"Endurance Surge organs store compressed prāṇa for prolonged combat, allowing Maha Vrika to fight for days without fatigue.", relations:"Subordinate to Rudra Vrika. Sibling bond with Hima Vrika." },
  { id:20, name:"Hima Vrika", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_21.jpg", abilities:["Frost Path","Ice Fang","Glacial Territory"], prana:72, combat:78, threat:73, desc:"The Ice Wolf who commands glacial prāṇa. Hima Vrika freezes entire territories, creating frozen fortresses.", lore:"Its cryo-prānic organs lower surrounding temperatures to near absolute zero, crystallizing atmospheric moisture into deadly ice structures.", relations:"Pack member under Rudra Vrika. Controls arctic ecosystem regions." },
  { id:21, name:"Viveka", cls:"maya", clsLabel:"Māya-Jaal Class", img:"images/image_43.jpg", abilities:["Insight Vision","Truth Perception","Wisdom Field"], prana:80, combat:55, threat:68, desc:"The Wisdom Serpent whose perception pierces all illusions. Viveka's wisdom field reveals hidden truths and exposes deception.", lore:"Its neural prānic network processes information at extraordinary speeds, creating a cognitive field that analyzes all surrounding phenomena.", relations:"Natural counter to Chitrarekha's illusions. Advisor to higher-class beasts." },
  { id:22, name:"Kalashata", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_31.jpg", abilities:["Multi-Limb Assault","Overwhelm Strike","Rapid Flurry"], prana:74, combat:83, threat:75, desc:"The Hundred-Armed Warrior whose multi-limb assault delivers overwhelming barrages of prānic strikes.", lore:"Each limb contains independent prānic channels, allowing simultaneous attacks from multiple angles at superhuman speed.", relations:"Combat specialist feared in group battles." },
  { id:23, name:"Chitrarekha", cls:"maya", clsLabel:"Māya-Jaal Class", img:"images/image_22.jpg", abilities:["Mirage Creation","Perception Shift","Illusion Domain"], prana:79, combat:50, threat:70, desc:"The Illusion Weaver who creates perfect prānic mirages. Chitrarekha's domain traps victims in false realities.", lore:"Perception Shift organs emit prānic frequencies that override sensory processing in other organisms, creating complete sensory illusions.", relations:"Natural enemy of Viveka. Uses deception against stronger combat beasts." },
  { id:24, name:"Puru", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_39.jpg", abilities:["1000x Strength","Fire Horn","Heavy Lift"], prana:77, combat:86, threat:78, desc:"The Titanic Bull whose horns channel concentrated fire prāṇa. Puru's strength multiplies a thousandfold during combat.", lore:"Fire Horn organs generate extreme thermal prāṇa concentrated at the horn tips, capable of melting through any material.", relations:"Territorial rival of Nandi. Allied with Agnidhara." },
  { id:25, name:"Maruthi", cls:"maha", clsLabel:"Mahā-Viplava Class", img:"images/image_19.jpg", abilities:["Celestial Gale Field","Galeforged Fists","Overbearer Gale Plume"], prana:93, combat:95, threat:94, desc:"The Wind God Incarnate — Maruthi commands celestial gales with divine fists that shatter mountains. Among the mightiest.", lore:"Celestial Gale Field organs manipulate atmospheric prāṇa at planetary scale. Galeforged Fists compress air into devastatingly dense projectiles.", relations:"Supreme aerial combatant. Rivals even Pralaya-class in raw power." },
  { id:26, name:"Pavan", cls:"prana", clsLabel:"Prāṇa-Spanda Class", img:"images/image_25.jpg", abilities:["Wind Glide","Air Dash","Atmospheric Shift"], prana:70, combat:65, threat:60, desc:"The Wind Rider — a swift atmospheric regulator channeling wind prāṇa to maintain ecosystem air currents.", lore:"Its atmospheric organs filter and redistribute prānic particles through wind currents, maintaining breathable air across the ecosystem.", relations:"Allied with Rudra Vrika pack. Messenger between distant beast territories." },
  { id:27, name:"Lock", cls:"maya", clsLabel:"Māya-Jaal Class", img:"images/image_11.jpg", abilities:["Absolute Seal","Barrier Formation","Ability Lockdown"], prana:81, combat:45, threat:71, desc:"The Sealing Entity that nullifies other beasts' abilities. Lock's barriers are nearly impervious prānic constructs.", lore:"Ability Lockdown organs emit interference prāṇa that disrupts energy flow in other organisms, temporarily disabling their powers.", relations:"Used as containment against rogue beasts. Feared by combat specialists." },
  { id:28, name:"Vayura Stag", cls:"prana", clsLabel:"Prāṇa-Spanda Class", img:"images/image_33.jpg", abilities:["Wind Barrier","Universal Prana Absorption","Storm Glide"], prana:75, combat:60, threat:62, desc:"The Sacred Wind Stag who absorbs and redistributes universal prāṇa. Its wind barriers protect sacred groves.", lore:"Universal Prana Absorption organs act as ecosystem regulators, collecting excess energy and redistributing it to energy-depleted regions.", relations:"Peaceful guardian of natural energy balance. Protected by Nandi." },
  { id:29, name:"Durjaya", cls:"ugra", clsLabel:"Ugra-Shreṇi Class", img:"images/image_41.jpg", abilities:["Unbreakable Aura","Endless Counter","War Ascension"], prana:83, combat:89, threat:84, desc:"The Unconquerable Warrior — Durjaya's combat potential escalates infinitely. Each battle elevates its war ascension state.", lore:"War Ascension organs accumulate combat experience as compressed prāṇa, permanently increasing power with every battle fought.", relations:"Respected by all Ugra-Shreṇi class. The eternal warrior of the Dragon Temple." }
];

const THREAT_CLASSES = [
  { id:"pralaya", icon:"💀", name:"Pralaya Class", desc:"Cosmic collapse entities capable of ending worlds", color:"#ff4477" },
  { id:"maha", icon:"🌋", name:"Mahā-Viplava", desc:"Planetary destabilizers with continental-scale power", color:"#ff8844" },
  { id:"ugra", icon:"⚔️", name:"Ugra-Shreṇi", desc:"Apex combat organisms — elite battlefield predators", color:"#b87aff" },
  { id:"maya", icon:"👁️", name:"Māya-Jaal", desc:"Strategic perception manipulators and illusionists", color:"#44eeff" },
  { id:"prana", icon:"🌿", name:"Prāṇa-Spanda", desc:"Ecosystem stabilizers maintaining energy balance", color:"#44ff99" }
];

// ── Three.js Background ──
let scene, camera, renderer, particles, clock;
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 5;
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  clock = new THREE.Clock();

  // Particles
  const geo = new THREE.BufferGeometry();
  const count = 2000;
  const pos = new Float32Array(count * 3);
  const cols = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i*3] = (Math.random() - 0.5) * 20;
    pos[i*3+1] = (Math.random() - 0.5) * 20;
    pos[i*3+2] = (Math.random() - 0.5) * 20;
    const r = Math.random();
    if (r < 0.3) { cols[i*3]=0.83; cols[i*3+1]=0.66; cols[i*3+2]=0.28; }
    else if (r < 0.6) { cols[i*3]=0; cols[i*3+1]=0.9; cols[i*3+2]=1; }
    else { cols[i*3]=0.6; cols[i*3+1]=0.35; cols[i*3+2]=0.94; }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const mat = new THREE.PointsMaterial({ size: 0.025, vertexColors: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending });
  particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Orbiting rings
  for (let r = 0; r < 3; r++) {
    const ringGeo = new THREE.TorusGeometry(2 + r * 1.5, 0.005, 8, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.83, 0.66, 0.28), transparent: true, opacity: 0.08 + r * 0.03 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3 + r * 0.3;
    ring.rotation.y = r * 0.5;
    ring.userData = { speed: 0.1 + r * 0.05, axis: r };
    scene.add(ring);
  }

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  if (particles) {
    particles.rotation.y = t * 0.03;
    particles.rotation.x = Math.sin(t * 0.02) * 0.1;
  }
  scene.children.forEach(child => {
    if (child.userData && child.userData.speed) {
      child.rotation.z += child.userData.speed * 0.005;
      child.rotation.y += child.userData.speed * 0.002;
    }
  });
  renderer.render(scene, camera);
}

// ── Modal Three.js ──
let mScene, mCamera, mRenderer, mParticles;
function initModalThree() {
  const mc = document.getElementById('modal-canvas');
  mScene = new THREE.Scene();
  mCamera = new THREE.PerspectiveCamera(75, mc.clientWidth/mc.clientHeight, 0.1, 100);
  mCamera.position.z = 4;
  mRenderer = new THREE.WebGLRenderer({ canvas: mc, alpha: true, antialias: true });
  mRenderer.setSize(mc.clientWidth, mc.clientHeight);
  const geo = new THREE.BufferGeometry();
  const cnt = 600;
  const pos = new Float32Array(cnt * 3);
  for (let i = 0; i < cnt; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1.5 + Math.random() * 2;
    pos[i*3] = Math.cos(a) * r;
    pos[i*3+1] = (Math.random() - 0.5) * 3;
    pos[i*3+2] = Math.sin(a) * r;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 0.03, color: 0xd4a847, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending });
  mParticles = new THREE.Points(geo, mat);
  mScene.add(mParticles);
  animateModal();
}

function animateModal() {
  requestAnimationFrame(animateModal);
  if (mParticles) mParticles.rotation.y += 0.005;
  if (mRenderer && mScene && mCamera) mRenderer.render(mScene, mCamera);
}

// ── Render Threat Cards ──
function renderThreatCards() {
  const container = document.getElementById('threat-cards');
  container.innerHTML = THREAT_CLASSES.map(tc => `
    <div class="threat-card" style="border-color: ${tc.color}22;">
      <div class="tc-icon">${tc.icon}</div>
      <h3 style="color:${tc.color}">${tc.name}</h3>
      <p>${tc.desc}</p>
    </div>`).join('');
}

// ── Render Beast Cards ──
function renderBeastCards(filter = 'all') {
  const grid = document.getElementById('beast-grid');
  const filtered = filter === 'all' ? BEASTS : BEASTS.filter(b => b.cls === filter);
  grid.innerHTML = filtered.map((b, i) => `
    <div class="beast-card card-enter" data-id="${b.id}" style="transition-delay: ${i * 0.06}s">
      <div class="card-img-wrap">
        <img src="${b.img}" alt="${b.name}" loading="lazy">
        <div class="card-overlay"></div>
        <span class="card-threat badge-${b.cls}">${b.clsLabel}</span>
      </div>
      <div class="card-body">
        <h3>${b.name}</h3>
        <div class="card-abilities">${b.abilities.map(a => `<button class="ability-tag" onmouseenter="showAbilityLore(this, '${a}')" onmouseleave="hideAbilityLore()">${a}</button>`).join('')}</div>
        <div class="card-stats">
          <div class="card-stat"><label>Prāṇa</label><div class="mini-bar"><div class="fill prana-fill" style="width:${b.prana}%"></div></div></div>
          <div class="card-stat"><label>Combat</label><div class="mini-bar"><div class="fill combat-fill" style="width:${b.combat}%"></div></div></div>
          <div class="card-stat"><label>Threat</label><div class="mini-bar"><div class="fill threat-fill" style="width:${b.threat}%"></div></div></div>
        </div>
      </div>
    </div>`).join('');

  // Animate in
  requestAnimationFrame(() => {
    document.querySelectorAll('.card-enter').forEach((c, i) => {
      setTimeout(() => c.classList.replace('card-enter', 'card-visible'), 50 + i * 60);
    });
  });

  // Card click
  document.querySelectorAll('.beast-card').forEach(card => {
    card.addEventListener('click', () => openModal(BEASTS.find(b => b.id == card.dataset.id)));
  });
}

// ── Modal ──
function openModal(beast) {
  const modal = document.getElementById('beast-modal');
  document.getElementById('modal-img').src = beast.img;
  document.getElementById('modal-name').textContent = beast.name;
  document.getElementById('modal-desc').textContent = beast.desc;
  document.getElementById('modal-lore').textContent = beast.lore;
  document.getElementById('modal-relations').textContent = beast.relations;
  const badge = document.getElementById('modal-class');
  badge.textContent = beast.clsLabel;
  badge.className = `threat-badge badge-${beast.cls}`;
  document.getElementById('modal-abilities').innerHTML = beast.abilities.map(a => `<button class="ability-chip" onmouseenter="showAbilityLore(this, '${a}')" onmouseleave="hideAbilityLore()">${a}</button>`).join('');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Animate stats
  setTimeout(() => {
    document.getElementById('stat-prana').style.width = beast.prana + '%';
    document.getElementById('stat-combat').style.width = beast.combat + '%';
    document.getElementById('stat-threat').style.width = beast.threat + '%';
    document.getElementById('stat-prana-val').textContent = beast.prana + '/100';
    document.getElementById('stat-combat-val').textContent = beast.combat + '/100';
    document.getElementById('stat-threat-val').textContent = beast.threat + '/100';
  }, 100);
}

function closeModal() {
  document.getElementById('beast-modal').classList.add('hidden');
  document.body.style.overflow = '';
  document.getElementById('stat-prana').style.width = '0%';
  document.getElementById('stat-combat').style.width = '0%';
  document.getElementById('stat-threat').style.width = '0%';
}

// ── Filter Nav ──
function renderNav() {
  const nav = document.getElementById('filter-nav');
  const filters = [{ id:'all', label:'All Beasts' }, ...THREAT_CLASSES.map(t => ({ id: t.id, label: t.name }))];
  nav.innerHTML = filters.map(f => `<button class="nav-btn ${f.id==='all'?'active':''}" data-filter="${f.id}">${f.label}</button>`).join('');
  nav.addEventListener('click', e => {
    if (!e.target.classList.contains('nav-btn')) return;
    nav.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderBeastCards(e.target.dataset.filter);
  });
}

// ── Resize ──
window.addEventListener('resize', () => {
  if (camera && renderer) {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
});

// ── Init ──
window.addEventListener('DOMContentLoaded', () => {
  initThreeJS();
  renderNav();
  renderThreatCards();
  renderBeastCards();
  initModalThree();
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
  // Hide loader
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 2200);
});


// ── Ability Lore ──
// ── Ability Lore ──
const ABILITY_LORE = {
  "Cyclone Dominion": "The Aero Core compresses air while wing membranes release it in rotating pressure gradients.",
  "Sky Phase Glide": "Wind prana bends light refraction around the body, making it visually vanish.",
  "Storm Pulse": "High-frequency wind vibration pulses disrupt balance and flight mechanics.",
  "Thunder Step": "Compressed electrical plasma blasts push the body forward.",
  "Storm Calling": "Atmospheric ionization triggers cloud charge imbalance.",
  "Lightning Fang": "Electrified bite severing pranic nodes.",
  "Absolute Frost": "Rapid thermal absorption freezes terrain instantly.",
  "Ice Domain": "Creates a localized freezing environment.",
  "Glacier Armor": "Forms defensive ice plates by freezing ambient moisture.",
  "Solar Rebirth": "Regenerates from destruction using absolute solar prana.",
  "Photon Storm": "Emits concentrated solar beams.",
  "Cosmic Radiance": "Heals allies with solar prana.",
  "Tidal Dominion": "Hydro Pulse Gland generates pressure waves across water bodies.",
  "Abyssal Crush": "Creates deep pressure zones capable of crushing enemies.",
  "Deep Ocean Surge": "Manipulates water density to surge at high speeds.",
  "Ocean Regeneration": "Rapid healing in water.",
  "Sky Dominion": "Dominates all aerial creatures through localized gravitational mastery.",
  "Sonic Wing Storm": "Wing beats generate shockwaves.",
  "Solar Dive": "High-speed dive attack capable of destroying mountains.",
  "Thunderstorm Creation": "Generates massive lightning storms.",
  "Lightning Warp": "Moves at near-lightning speeds via electrical quantum states.",
  "Sky Annihilation": "Massive thunder discharge capable of wiping skies clean.",
  "Void Lightning": "Shoots anti-matter dark lightning attacks.",
  "Shadow Teleportation": "Moves through shadow pockets across space.",
  "Dimensional Shock": "Creates space distortion with sheer kinetic impact.",
  "Comet Strike": "High-speed atmospheric attack simulating meteor impact.",
  "Plasma Breath": "Melts terrain down to bedrock.",
  "Orbital Flight": "Leaves planet orbit temporarily via gravity distortion.",
  "Titan Strength": "Generates pure mechanical force from earth prana.",
  "Primal Rage": "Unlocks maximum physical potential until the target is destroyed.",
  "Earthquake Slam": "Ground shockwaves that shatter continental plates.",
  "Earth Resonance Charge": "A ground-shaking charge attack focusing tectonic momentum.",
  "Guardian Barrier": "A nearly impenetrable protective pranic field.",
  "Sacred Roar": "Spiritual shockwave that instantly purifies chaotic regions.",
  "Storm Howl": "Generates sonic storms and calls localized thunderstorms.",
  "Tempest Speed": "Extremely fast movement leaving ion trails.",
  "Dominion Howl": "Psychologically dominates lesser beast populations.",
  "Predator Instinct": "Anticipates attacks with limited precognition.",
  "Titan Pounce": "Devastating leap covering kilometers.",
  "Gravity Coil": "Controls gravitational forces to crush or float.",
  "Endless Regeneration": "Eternal cell regeneration across timelines.",
  "Cosmic Binding": "Locks enemies in a stable space-time pocket.",
  "Blade Charge": "Accelerates leg muscles and focuses prana through the horn core to slice any material.",
  "Armor Break Strike": "Pranic resonance weakens molecular bonds in armor before impact.",
  "Ground Cleave": "Downward strike that sends shockwaves through terrain layers.",
  "Tsunami Stampede": "Massive body displacement creates large pressure waves.",
  "Ocean Call": "Emits deep-frequency resonance signals controlling marine beasts.",
  "Tidal Shield": "Manipulates water density to create defensive barriers.",
  "Time Distortion": "Bends local time fields around targets.",
  "Future Sight": "Observes multiple timelines simultaneously.",
  "Temporal Freeze": "Stops objects in suspended time pockets.",
  "Volcanic Eruption": "Launches molten rock through explosive prana pressure.",
  "Magma Armor": "Lava cools instantly forming hardened obsidian plates.",
  "Inferno Breath": "Superheated plasma flame capable of melting stone.",
  "Future Vision": "Gemstone eyes refract prana wavelengths, allowing detection of hidden energy patterns.",
  "Prana Detection": "Identifies hidden energy disturbances thousands of miles away.",
  "Energy Healing": "Re-weaves pranic currents to instantly repair biology.",
  "Reality Illusions": "Uses prana to alter neural perception pathways of targets.",
  "Mind Mirage": "Traps enemies in mental landscapes based on their fears.",
  "Dream Manipulation": "Influences the subconscious state of resting entities.",
  "Mountain Push": "Focuses gravity in tusks to push immense geological structures.",
  "Ground Control": "Stabilizes or destabilizes ground plates at will.",
  "Energy Redistribution": "Absorbs ambient or hostile energy and fires it back.",
  "Prana Shield": "Creates an absolute barrier of condensed raw prana.",
  "Dimensional Seal": "Seals dimensional rifts or traps beings in pocket spaces.",
  "Portal Creation": "Rips holes in local space for instantaneous travel.",
  "Thunder Spike Storm": "Fires hyper-charged quills like a railgun.",
  "Electric Shield": "Generates a localized electromagnetic repulsion field.",
  "Mind Clarity Field": "Eradicates illusions and psychic tampering in an area.",
  "Prana Stabilization": "Calms chaotic entity states across ecosystems.",
  "Planet Lift": "Exerts enough localized gravity to physically lift landmasses.",
  "Tectonic Roar": "A shockwave capable of resetting fault lines.",
  "Historical Memory Access": "Taps into records spanning 999 universal cycles.",
  "Planetary Stability": "Anchors the planet's dimensional location.",
  "Wind Forest Creation": "Rapidly germinates forests using life and wind prana.",
  "Atmospheric Healing": "Purifies toxic environments.",
  "Pain Immunity": "Disconnects neural pain pathways while accelerating combat reflex.",
  "Relentless Assault": "Momentum builds infinitely with each unbroken strike.",
  "Reality Gate Control": "Total mastery over gates connecting parallel universes.",
  "Dimensional Collapse": "Folds a pocket dimension into a singularity point.",
  "Space Lockdown": "Suspends all kinetic and pranic movement within a sector.",
  "Infinite Coil": "Anantha's body loops infinitely through dimensional layers, anchoring reality with gravitational coils that stabilize space-time.",
  "Void Balance": "Maintains equilibrium between matter and anti-matter fields through precise pranic oscillation across the cosmic void.",
  "Existence Pulse": "Emits a rhythmic energy wave that reinforces the fabric of existence, preventing dimensional collapse.",
  "Time Collapse": "Compresses centuries of entropy into a single instant, devastating targets by accelerating their temporal decay.",
  "Chrono Reversal": "Reverses local time flow, undoing damage to self while rewinding enemy actions and positions.",
  "Entropy Field": "Generates a sphere of accelerated entropy where all matter decays and energy dissipates at extreme speed.",
  "Solar Nova Burst": "Channels concentrated stellar prana into a devastating omnidirectional explosion of solar fire.",
  "Rebirth Cycle": "Upon destruction, Light's Stellar Core triggers a phoenix-class regeneration, reviving with increased power.",
  "Prana Radiation": "Emits purifying or annihilating pranic radiation depending on the frequency — heals allies or destroys enemies.",
  "999 Histories Shell": "Each plate on the shell records a complete universal timeline, granting access to 999 cycles of cosmic knowledge.",
  "Temporal Memory": "Recalls and replays events from any recorded timeline, allowing strategic foresight based on historical patterns.",
  "Cosmic Stability": "Anchors the surrounding dimensional fabric, preventing rifts, collapses, and spatial anomalies.",
  "Adaptive Evolution": "Real-time biological restructuring at the cellular level — Vajra Garuda Prime evolves mid-battle to counter any strategy.",
  "Vajra Strike": "A thunderbolt-infused diving attack that channels lightning through diamond-hard talons.",
  "Continental Lift": "Varaha's gravity tusks generate enough localized force to physically elevate continental landmasses.",
  "Core Link": "Connects directly to a planet's magnetic and tectonic core, granting absolute geological authority.",
  "Seismic Authority": "Commands tectonic plates through resonant pranic pulses, triggering or halting earthquakes at will.",
  "Abyss Pressure Control": "Generates gravitational micro-fields that compress water into solid barriers or devastating projectiles.",
  "Tidal Command": "Controls oceanic tidal systems through deep-frequency hydro-pranic resonance.",
  "Divine Flight": "Anti-gravitational prana fields generated by wing organs allow flight at atmospheric edge altitudes.",
  "Sky Predation": "Combines aerial superiority with thermal prana talons to dominate all airborne prey.",
  "Titan Charge": "Channels pranic energy through Titan Muscle Bundles, amplifying kinetic force by orders of magnitude.",
  "Earth Shatter": "Footfalls generate seismograph-registering shockwaves that fracture terrain for kilometers.",
  "War Momentum": "Each successive charge builds exponential kinetic prana, making Supratika increasingly unstoppable.",
  "Prana Resonance": "Resonance horns amplify and broadcast purified prana across vast distances, strengthening allies.",
  "Guardian Roar": "A spiritually-charged shockwave that disrupts hostile prana patterns and fortifies defensive barriers.",
  "Divine Strength": "Twin Core Energy Reactor System generates massive pranic force channeled through Vajra Bone Shell.",
  "Time Harden": "Compresses local temporal flow around the shell, creating multi-layered temporal armor virtually impervious to attack.",
  "Kinetic Burst": "Releases stored kinetic prana in a devastating omnidirectional shockwave upon impact.",
  "Armored Impact": "Diamond-density shell combined with temporal compression delivers crushing blows that ignore conventional defenses.",
  "Magma Flow": "Taps directly into subterranean thermal energy, converting geological heat into devastating pranic fire attacks.",
  "Volcanic Surge": "Explosive release of compressed magma prana creates volcanic eruption-class destruction.",
  "Flame Core": "The stellar-intensity core sustains temperatures rivaling active volcanoes, providing limitless fire prana.",
  "Thunder Spikes": "Bio-electric vajra spikes discharge lethal voltage on contact, paralyzing and burning targets.",
  "Lightning Armor": "Electrified spike array creates an electromagnetic field that deflects projectiles and shocks melee attackers.",
  "Storm Impale": "Launches electrified quills at railgun velocity, impaling targets with supercharged pranic spikes.",
  "Blood Rage Amplification": "Converts pain signals into pranic power surges — the more damage sustained, the more lethal Raktha Kethu becomes.",
  "War Instinct": "Combat-evolved neural pathways provide split-second tactical awareness and predictive battle reflexes.",
  "Combat Growth": "Each wound triggers accelerated cellular evolution, permanently increasing combat capability.",
  "Energy Sight": "Crystalline eye organs function as pranic spectrometers, analyzing energy wavelengths across dimensional frequencies.",
  "Future Trace": "Refracts prana through gemstone lenses to detect probable future event patterns and timeline branches.",
  "Blade Charge": "Accelerates leg muscles and focuses prana through the horn core to slice through any material.",
  "Piercing Strike": "A focused horn thrust that concentrates all kinetic prana into a single penetration point.",
  "Momentum Slash": "Converts full-speed charge momentum into a devastating lateral horn sweep.",
  "Strength Absorption": "Pranic osmosis organs siphon the opponent's energy reserves through physical contact.",
  "Titan Grip": "Hands generate localized gravity fields that make escape from Vali's grasp physically impossible.",
  "Battle Dominance": "Cumulative strength absorption creates an exponential power advantage in prolonged combat.",
  "Rudra Howl": "Ultra-low frequency pranic waves destabilize enemy nervous systems and shatter physical structures.",
  "Storm Fang": "Electrified fangs channel storm energy through the bite, combining physical and electrical damage.",
  "Pack Fury": "Coordinated pranic howl synchronizes pack attacks, multiplying combined assault effectiveness.",
  "Alpha Dominion": "Psychic-pranic authority that establishes absolute pack hierarchy through mental dominance.",
  "Endurance Surge": "Compressed prana reserves in specialized organs allow sustained combat for days without fatigue.",
  "Territory Command": "Earth-aligned prana manipulation grants control over terrain within the claimed territory.",
  "Frost Path": "Cryo-pranic organs crystallize atmospheric moisture, creating frozen pathways and ice barriers.",
  "Ice Fang": "Sub-zero temperature fangs flash-freeze biological tissue on contact, causing catastrophic cellular damage.",
  "Glacial Territory": "Transforms entire ecosystems into frozen fortresses by lowering ambient temperature to near absolute zero.",
  "Insight Vision": "Neural pranic network processes information at extraordinary speed, creating a cognitive analysis field.",
  "Truth Perception": "Pierces all illusions and deceptions by analyzing pranic signature authenticity.",
  "Wisdom Field": "Radiates a cognitive clarity aura that enhances allied decision-making and reveals hidden patterns.",
  "Multi-Limb Assault": "Independent pranic channels in each limb allow simultaneous attacks from multiple angles.",
  "Overwhelm Strike": "Coordinated multi-limb barrage that overwhelms any single-point defense system.",
  "Rapid Flurry": "Superhuman-speed limb movement delivers dozens of pranic strikes per second.",
  "Mirage Creation": "Pranic frequencies override sensory processing, creating complete sensory illusions indistinguishable from reality.",
  "Perception Shift": "Alters the neural perception pathways of targets, replacing their reality with constructed false experiences.",
  "Illusion Domain": "Establishes a controlled zone where all sensory input is fabricated by Chitrarekha's illusion organs.",
  "1000x Strength": "Primal Core generates exponential muscle amplification, multiplying base strength a thousandfold in combat.",
  "Fire Horn": "Horn organs generate extreme thermal prana concentrated at the tips, capable of melting through any material.",
  "Heavy Lift": "Earth-aligned gravity manipulation in tusks allows lifting of massive geological structures.",
  "Celestial Gale Field": "Atmospheric prana manipulation at planetary scale — controls wind patterns across entire continents.",
  "Galeforged Fists": "Compresses air into devastatingly dense projectiles launched from pranic-reinforced fists.",
  "Overbearer Gale Plume": "Tail plume generates hurricane-class wind streams that can flatten mountain ranges.",
  "Wind Glide": "Atmospheric organs filter and redistribute pranic particles through wind currents for swift aerial travel.",
  "Air Dash": "Instantaneous compressed air burst provides explosive acceleration in any direction.",
  "Atmospheric Shift": "Modifies local atmospheric composition and pressure, controlling weather in the immediate area.",
  "Absolute Seal": "Emits interference prana that creates an impenetrable barrier around any target or area.",
  "Barrier Formation": "Constructs multi-layered pranic barriers that absorb and neutralize incoming attacks.",
  "Ability Lockdown": "Disrupts energy flow in other organisms through interference prana, temporarily disabling all powers.",
  "Wind Barrier": "Creates defensive wind walls that deflect physical and energy-based attacks.",
  "Universal Prana Absorption": "Ecosystem regulator organs collect excess prana from the environment and redistribute to depleted regions.",
  "Storm Glide": "Rides atmospheric storm currents at extreme velocity using wind-attuned antler organs.",
  "Unbreakable Aura": "Generates a personal force field that absorbs and redistributes impact energy, making Durjaya virtually indestructible.",
  "Endless Counter": "Combat-evolved reflexes automatically counter every incoming attack with a precisely calibrated response.",
  "War Ascension": "Accumulates combat experience as compressed prana, permanently increasing power with every battle fought."
};

const PRANA_FLOW = {
  "Pavan": {
    "pranaFlow": [
      "Heart Core",
      "Cyclone Lung Chambers",
      "Wing Membranes",
      "External Wind Field"
    ],
    "abilityMechanics": {
      "Cyclone Dominion": "The Aero Core compresses air while wing membranes release it in rotating pressure gradients.",
      "Sky Phase Glide": "Wind prana bends light refraction around the body, making it visually vanish.",
      "Storm Pulse": "High-frequency wind vibration pulses disrupt balance and flight mechanics."
    }
  },
  "Maruthi": {
    "pranaFlow": [
      "Electro Prana Core",
      "Spine Conductors",
      "Air-Running Limbs",
      "Atmosphere"
    ],
    "abilityMechanics": {
      "Thunder Step": "Compressed electrical plasma blasts push the body forward.",
      "Storm Calling": "Atmospheric ionization triggers cloud charge imbalance.",
      "Lightning Fang": "A close-range attack delivering extremely high voltage."
    }
  },
  "Hima Vrika": {
    "pranaFlow": [
      "Cryo Core",
      "Frost Blood Cells",
      "Ice Spine",
      "Breath"
    ],
    "abilityMechanics": {
      "Absolute Frost": "Rapid thermal absorption freezes terrain instantly.",
      "Ice Domain": "Creates a localized freezing environment.",
      "Glacier Armor": "Forms defensive ice plates by freezing ambient moisture."
    }
  },
  "Light": {
    "pranaFlow": [
      "Stellar Core",
      "Photon Wings",
      "Solar Radiation Field"
    ],
    "abilityMechanics": {
      "Solar Rebirth": "Regenerates from destruction using absolute solar prana.",
      "Photon Storm": "Emits concentrated solar beams.",
      "Cosmic Radiance": "Heals allies with solar prana."
    }
  },
  "Makara": {
    "pranaFlow": [
      "Abyss Core",
      "Spinal Pressure Channels",
      "Fins and Tail",
      "Oceanic Water Field"
    ],
    "abilityMechanics": {
      "Tidal Dominion": "Hydro Pulse Gland generates pressure waves across water bodies.",
      "Abyssal Crush": "Creates deep pressure zones capable of crushing enemies.",
      "Deep Ocean Surge": "Manipulates water density to surge at high speeds.",
      "Ocean Regeneration": "Rapid healing in water."
    }
  },
  "Garuda": {
    "pranaFlow": [
      "Solar Lung Chambers",
      "Wing Veins",
      "Atmospheric Expansion Field"
    ],
    "abilityMechanics": {
      "Sky Dominion": "Dominates all aerial creatures through localized gravitational mastery.",
      "Sonic Wing Storm": "Wing beats generate shockwaves.",
      "Solar Dive": "High-speed dive attack capable of destroying mountains."
    }
  },
  "Vajra Garuda Prime": {
    "pranaFlow": [
      "Vajra Core",
      "Spine Conductors",
      "Lightning Crystal Feathers",
      "Lightning Discharge"
    ],
    "abilityMechanics": {
      "Thunderstorm Creation": "Generates massive lightning storms.",
      "Lightning Warp": "Moves at near-lightning speeds via electrical quantum states.",
      "Sky Annihilation": "Massive thunder discharge capable of wiping skies clean."
    }
  },
  "Kala Vajra": {
    "pranaFlow": [
      "Void Core",
      "Dark Energy Circuits",
      "Electro-Nerve System",
      "Claws"
    ],
    "abilityMechanics": {
      "Void Lightning": "Shoots anti-matter dark lightning attacks.",
      "Shadow Teleportation": "Moves through shadow pockets across space.",
      "Dimensional Shock": "Creates space distortion with sheer kinetic impact."
    }
  },
  "Raktha Kethu": {
    "pranaFlow": [
      "Meteor Core",
      "Plasma Blood Circulation",
      "Gravity Spine",
      "Tail Propulsion"
    ],
    "abilityMechanics": {
      "Comet Strike": "High-speed atmospheric attack simulating meteor impact.",
      "Plasma Breath": "Melts terrain down to bedrock.",
      "Orbital Flight": "Leaves planet orbit temporarily via gravity distortion."
    }
  },
  "Vali": {
    "pranaFlow": [
      "Primal Core",
      "Adrenal Overdrive Glands",
      "Muscle Fibers",
      "Combat Limbs"
    ],
    "abilityMechanics": {
      "Titan Strength": "Can overpower most existing beasts through sheer pranic density.",
      "Primal Rage": "Strength increases exponentially during battle.",
      "Earthquake Slam": "Ground shockwaves that shatter continental plates."
    }
  },
  "Nandi": {
    "pranaFlow": [
      "Dharma Heart Core",
      "Spine",
      "Resonant Horn Channels",
      "Ground Alignment"
    ],
    "abilityMechanics": {
      "Earth Resonance Charge": "A ground-shaking charge attack focusing tectonic momentum.",
      "Guardian Barrier": "A nearly impenetrable protective pranic field.",
      "Sacred Roar": "Spiritual shockwave that instantly purifies chaotic regions."
    }
  },
  "Rudra Vrika": {
    "pranaFlow": [
      "Storm Core",
      "Lightning Veins",
      "Claws and Fangs"
    ],
    "abilityMechanics": {
      "Storm Howl": "Generates sonic storms and calls localized thunderstorms.",
      "Lightning Fang": "Electrified bite severing pranic nodes.",
      "Tempest Speed": "Extremely fast movement leaving ion trails."
    }
  },
  "Maha Vrika": {
    "pranaFlow": [
      "Alpha Core",
      "Hyper-Dense Skeleton",
      "Thermal Blood Cells",
      "Limbs"
    ],
    "abilityMechanics": {
      "Dominion Howl": "Psychologically dominates lesser beast populations.",
      "Predator Instinct": "Anticipates attacks with limited precognition.",
      "Titan Pounce": "Devastating leap covering kilometers."
    }
  },
  "Anantha": {
    "pranaFlow": [
      "Infinity Core",
      "Gravity Organs",
      "Spine",
      "Cosmic Scales",
      "Cosmic Field"
    ],
    "abilityMechanics": {
      "Gravity Coil": "Controls gravitational forces to crush or float.",
      "Endless Regeneration": "Eternal cell regeneration across timelines.",
      "Cosmic Binding": "Locks enemies in a stable space-time pocket."
    }
  },
  "Khadgashira": {
    "pranaFlow": [
      "Heart Core",
      "Shoulder Power Muscles",
      "Horn Core Channel",
      "Impact Field"
    ],
    "abilityMechanics": {
      "Blade Charge": "Accelerates leg muscles and focuses prana through the horn core to slice any material.",
      "Armor Break Strike": "Pranic resonance weakens molecular bonds in armor before impact.",
      "Ground Cleave": "Downward strike that sends shockwaves through terrain layers."
    }
  },
  "Supratika": {
    "pranaFlow": [
      "Hydro Core Heart",
      "Water Pressure Channels",
      "Trunk and Limbs",
      "Ocean Current Field"
    ],
    "abilityMechanics": {
      "Tsunami Stampede": "Massive body displacement creates large pressure waves.",
      "Ocean Call": "Emits deep-frequency resonance signals controlling marine beasts.",
      "Tidal Shield": "Manipulates water density to create defensive barriers."
    }
  },
  "Kaala": {
    "pranaFlow": [
      "Temporal Core",
      "Chrono Neural Web",
      "Time Distortion Field"
    ],
    "abilityMechanics": {
      "Time Distortion": "Bends local time fields around targets.",
      "Future Sight": "Observes multiple timelines simultaneously.",
      "Temporal Freeze": "Stops objects in suspended time pockets."
    }
  },
  "Agnidhara": {
    "pranaFlow": [
      "Magma Core",
      "Lava Circulation Veins",
      "Thermal Surface Scales"
    ],
    "abilityMechanics": {
      "Volcanic Eruption": "Launches molten rock through explosive prana pressure.",
      "Magma Armor": "Lava cools instantly forming hardened obsidian plates.",
      "Inferno Breath": "Superheated plasma flame capable of melting stone."
    }
  },
  "Ratna Netra": {
    "pranaFlow": [
      "Heart Core",
      "Spinal Channel",
      "Crystal Eye Nodes"
    ],
    "abilityMechanics": {
      "Future Vision": "Gemstone eyes refract prana wavelengths, allowing detection of hidden energy patterns.",
      "Prana Detection": "Identifies hidden energy disturbances thousands of miles away.",
      "Energy Healing": "Re-weaves pranic currents to instantly repair biology."
    }
  },
  "Chitrarekha": {
    "pranaFlow": [
      "Neural Illusion Nodes",
      "Light Refraction Scales",
      "Perception Field"
    ],
    "abilityMechanics": {
      "Reality Illusions": "Uses prana to alter neural perception pathways of targets.",
      "Mind Mirage": "Traps enemies in mental landscapes based on their fears.",
      "Dream Manipulation": "Influences the subconscious state of resting entities."
    }
  },
  "Puru": {
    "pranaFlow": [
      "Tectonic Heart Core",
      "Dense Muscle Bundles",
      "Ground Nodes"
    ],
    "abilityMechanics": {
      "Mountain Push": "Focuses gravity in tusks to push immense geological structures.",
      "Titan Strength": "Generates pure mechanical force from earth prana.",
      "Ground Control": "Stabilizes or destabilizes ground plates at will."
    }
  },
  "Kalashata": {
    "pranaFlow": [
      "Storage Matrix Core",
      "Energy Redistribution Veins",
      "Barrier Skin"
    ],
    "abilityMechanics": {
      "Energy Redistribution": "Absorbs ambient or hostile energy and fires it back.",
      "Prana Shield": "Creates an absolute barrier of condensed raw prana."
    }
  },
  "Lock": {
    "pranaFlow": [
      "Spatial Core",
      "Dimensional Runes",
      "Barrier Constructs"
    ],
    "abilityMechanics": {
      "Dimensional Seal": "Seals dimensional rifts or traps beings in pocket spaces.",
      "Portal Creation": "Rips holes in local space for instantaneous travel."
    }
  },
  "Vajra Kantaka": {
    "pranaFlow": [
      "Electro Core",
      "Spine Conductors",
      "Lightning Quills"
    ],
    "abilityMechanics": {
      "Thunder Spike Storm": "Fires hyper-charged quills like a railgun.",
      "Electric Shield": "Generates a localized electromagnetic repulsion field."
    }
  },
  "Viveka": {
    "pranaFlow": [
      "Cerebral Core",
      "Wisdom Nervous System",
      "Clarity Aura"
    ],
    "abilityMechanics": {
      "Mind Clarity Field": "Eradicates illusions and psychic tampering in an area.",
      "Prana Stabilization": "Calms chaotic entity states across ecosystems."
    }
  },
  "Varaha": {
    "pranaFlow": [
      "Planetary Core",
      "Gravity Tusks",
      "Seismic Trotters"
    ],
    "abilityMechanics": {
      "Planet Lift": "Exerts enough localized gravity to physically lift landmasses.",
      "Tectonic Roar": "A shockwave capable of resetting fault lines."
    }
  },
  "Adhi Kurma": {
    "pranaFlow": [
      "Time Memory Shell",
      "Ancient Prana Circuits",
      "Cosmic Resonance"
    ],
    "abilityMechanics": {
      "Historical Memory Access": "Taps into records spanning 999 universal cycles.",
      "Planetary Stability": "Anchors the planet's dimensional location."
    }
  },
  "Vayura Stag": {
    "pranaFlow": [
      "Aero Core",
      "Wind Antlers",
      "Atmospheric Aura"
    ],
    "abilityMechanics": {
      "Wind Forest Creation": "Rapidly germinates forests using life and wind prana.",
      "Atmospheric Healing": "Purifies toxic environments."
    }
  },
  "Durjaya": {
    "pranaFlow": [
      "Primal Combat Core",
      "Adrenal Veins",
      "Hardened Dermis"
    ],
    "abilityMechanics": {
      "Pain Immunity": "Disconnects neural pain pathways while accelerating combat reflex.",
      "Relentless Assault": "Momentum builds infinitely with each unbroken strike.",
      "Primal Rage": "Unlocks maximum physical potential until the target is destroyed."
    }
  },
  "Lock Prime": {
    "pranaFlow": [
      "Multiversal Core",
      "Reality Gate Organs",
      "Collapse Threshold Nodes"
    ],
    "abilityMechanics": {
      "Reality Gate Control": "Total mastery over gates connecting parallel universes.",
      "Dimensional Collapse": "Folds a pocket dimension into a singularity point.",
      "Space Lockdown": "Suspends all kinetic and pranic movement within a sector."
    }
  }
};

window.showAbilityLore = function(el, abilityName) {
  let tooltip = document.getElementById('ability-tooltip');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'ability-tooltip';
    tooltip.className = 'glass-panel';
    document.body.appendChild(tooltip);
  }
  tooltip.innerHTML = '<h4>' + abilityName + '</h4><p>' + ABILITY_LORE[abilityName] + '</p>';
  tooltip.style.display = 'block';
  tooltip.style.opacity = '1';
  
  const rect = el.getBoundingClientRect();
  tooltip.style.left = Math.max(10, rect.left + rect.width / 2 - 125) + 'px';
  tooltip.style.top = Math.max(10, rect.top - 120) + 'px';
};

window.hideAbilityLore = function() {
  const tooltip = document.getElementById('ability-tooltip');
  if (tooltip) {
    tooltip.style.opacity = '0';
    setTimeout(() => { if (tooltip.style.opacity === '0') tooltip.style.display = 'none'; }, 300);
  }
};


// ── 360 3D Hover Parallax ──
window.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('mousemove', (e) => {
    const wrap = document.querySelector('.modal-img-3d-wrap');
    const img = document.getElementById('modal-img');
    if (wrap && img && !document.getElementById('beast-modal').classList.contains('hidden')) {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      
      const rotX = -(y / rect.height) * 30; // Max 15 deg
      const rotY = (x / rect.width) * 30;
      
      img.style.transform = `translateZ(50px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  });
  
  document.body.addEventListener('mouseleave', () => {
    const img = document.getElementById('modal-img');
    if (img) img.style.transform = 'translateZ(0) rotateX(0) rotateY(0)';
  });
});


// ── Search Logic ──
window.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-bar');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      // Temporarily remove active from nav btns
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      const filtered = BEASTS.filter(b => b.name.toLowerCase().includes(q) || b.clsLabel.toLowerCase().includes(q));
      
      const grid = document.getElementById('beast-grid');
      grid.innerHTML = filtered.map((b, i) => `
        <div class="beast-card card-enter" data-id="${b.id}" style="transition-delay: ${i * 0.05}s">
          <div class="card-img-wrap">
            <img src="${b.img}" alt="${b.name}" loading="lazy">
            <div class="card-overlay"></div>
            <span class="card-threat badge-${b.cls}">${b.clsLabel}</span>
          </div>
          <div class="card-body">
            <h3>${b.name}</h3>
            <div class="card-abilities">${b.abilities.map(a => `<button class="ability-tag" onmouseenter="showAbilityLore(this, '${a}')" onmouseleave="hideAbilityLore()">${a}</button>`).join('')}</div>
            <div class="card-stats">
              <div class="card-stat"><label>Prāṇa</label><div class="mini-bar"><div class="fill prana-fill" style="width:${b.prana}%"></div></div></div>
              <div class="card-stat"><label>Combat</label><div class="mini-bar"><div class="fill combat-fill" style="width:${b.combat}%"></div></div></div>
              <div class="card-stat"><label>Threat</label><div class="mini-bar"><div class="fill threat-fill" style="width:${b.threat}%"></div></div></div>
            </div>
          </div>
        </div>`).join('');

      requestAnimationFrame(() => {
        document.querySelectorAll('.card-enter').forEach((c, i) => {
          setTimeout(() => c.classList.replace('card-enter', 'card-visible'), 10);
        });
      });

      document.querySelectorAll('.beast-card').forEach(card => {
        card.addEventListener('click', () => openModal(BEASTS.find(b => b.id == card.dataset.id)));
      });
    });
  }
});

// ═══════════════════ ARENA BATTLE SIMULATOR ═══════════════════

// Class advantage matrix (attacker class → defender class → multiplier)
const CLASS_ADVANTAGE = {
  pralaya: { maya: 1.3, prana: 1.25, ugra: 1.1, maha: 1.05, pralaya: 1.0 },
  maha:    { ugra: 1.2, prana: 1.15, maya: 1.05, pralaya: 0.85, maha: 1.0 },
  ugra:    { maya: 1.25, prana: 1.2, maha: 0.9, pralaya: 0.8, ugra: 1.0 },
  maya:    { ugra: 1.15, maha: 1.1, prana: 1.1, pralaya: 0.75, maya: 1.0 },
  prana:   { maya: 1.1, prana: 1.0, ugra: 0.85, maha: 0.8, pralaya: 0.7 }
};

function renderArenaCard(beast, cardId) {
  const card = document.getElementById(cardId);
  if (!beast) { card.innerHTML = '<p style="color:var(--text-dim);padding:2rem">Select a beast</p>'; return; }
  card.innerHTML = `
    <img src="${beast.img}" alt="${beast.name}">
    <h4>${beast.name}</h4>
    <span class="card-threat badge-${beast.cls}" style="display:inline-block;margin-bottom:.5rem">${beast.clsLabel}</span>
    <div class="arena-stats">
      <div class="arena-stat"><label>Prāṇa</label><span>${beast.prana}</span></div>
      <div class="arena-stat"><label>Combat</label><span>${beast.combat}</span></div>
      <div class="arena-stat"><label>Threat</label><span>${beast.threat}</span></div>
    </div>`;
}

function simulateBattle(b1, b2) {
  const log = [];
  let hp1 = b1.prana + b1.combat + b1.threat; // Total pool ~250-290
  let hp2 = b2.prana + b2.combat + b2.threat;
  const maxHp1 = hp1, maxHp2 = hp2;
  
  const adv1 = CLASS_ADVANTAGE[b1.cls]?.[b2.cls] || 1.0;
  const adv2 = CLASS_ADVANTAGE[b2.cls]?.[b1.cls] || 1.0;
  
  log.push({ text: `⚔ <span class="attacker">${b1.name}</span> (${b1.clsLabel}) vs <span class="defender">${b2.name}</span> (${b2.clsLabel})`, type: 'header' });
  
  if (adv1 > 1.05) log.push({ text: `📊 Class advantage: <span class="attacker">${b1.name}</span> has a <span class="damage">${Math.round((adv1-1)*100)}%</span> edge`, type: 'info' });
  else if (adv2 > 1.05) log.push({ text: `📊 Class advantage: <span class="defender">${b2.name}</span> has a <span class="damage">${Math.round((adv2-1)*100)}%</span> edge`, type: 'info' });
  
  let round = 0;
  while (hp1 > 0 && hp2 > 0 && round < 12) {
    round++;
    log.push({ text: `─── Round ${round} ───`, type: 'round' });
    
    // Beast 1 attacks
    const ab1 = b1.abilities[Math.floor(Math.random() * b1.abilities.length)];
    const baseDmg1 = (b1.combat * 0.4 + b1.prana * 0.2) * adv1;
    const variance1 = 0.8 + Math.random() * 0.4;
    const crit1 = Math.random() < 0.15;
    let dmg1 = Math.round(baseDmg1 * variance1 * (crit1 ? 1.8 : 1));
    hp2 -= dmg1;
    const mechDesc1 = ABILITY_LORE[ab1] || 'Unleashes devastating pranic energy';
    log.push({ 
      text: `<span class="attacker">${b1.name}</span> uses <span class="ability-used">${ab1}</span>${crit1 ? ' 💥 CRITICAL!' : ''} → <span class="damage">-${dmg1} HP</span>`,
      type: 'attack'
    });
    log.push({ text: `<em style="color:#666;font-size:.82rem">"${mechDesc1}"</em>`, type: 'flavor' });
    
    if (hp2 <= 0) break;
    
    // Beast 2 attacks
    const ab2 = b2.abilities[Math.floor(Math.random() * b2.abilities.length)];
    const baseDmg2 = (b2.combat * 0.4 + b2.prana * 0.2) * adv2;
    const variance2 = 0.8 + Math.random() * 0.4;
    const crit2 = Math.random() < 0.15;
    let dmg2 = Math.round(baseDmg2 * variance2 * (crit2 ? 1.8 : 1));
    hp1 -= dmg2;
    const mechDesc2 = ABILITY_LORE[ab2] || 'Channels raw dimensional force';
    log.push({ 
      text: `<span class="defender">${b2.name}</span> counters with <span class="ability-used">${ab2}</span>${crit2 ? ' 💥 CRITICAL!' : ''} → <span class="damage">-${dmg2} HP</span>`,
      type: 'attack'
    });
    log.push({ text: `<em style="color:#666;font-size:.82rem">"${mechDesc2}"</em>`, type: 'flavor' });
    
    // HP status
    log.push({ text: `HP: <span class="attacker">${b1.name}</span> ${Math.max(0, hp1)}/${maxHp1} | <span class="defender">${b2.name}</span> ${Math.max(0, hp2)}/${maxHp2}`, type: 'status' });
  }
  
  const winner = hp1 > hp2 ? b1 : b2;
  const loser = hp1 > hp2 ? b2 : b1;
  const winHp = Math.max(hp1, hp2);
  const maxWinHp = hp1 > hp2 ? maxHp1 : maxHp2;
  
  log.push({ text: `🏆 <span class="attacker" style="font-size:1.1rem">${winner.name}</span> WINS with ${winHp}/${maxWinHp} HP remaining!`, type: 'result' });
  
  return { winner, loser, log, winHp, maxWinHp };
}

function initArena() {
  const sel1 = document.getElementById('arena-select-1');
  const sel2 = document.getElementById('arena-select-2');
  if (!sel1 || !sel2) return;
  
  const options = BEASTS.map(b => `<option value="${b.id}">${b.name} (${b.clsLabel})</option>`).join('');
  sel1.innerHTML = '<option value="">— Choose Challenger —</option>' + options;
  sel2.innerHTML = '<option value="">— Choose Opponent —</option>' + options;
  
  // Default selections
  sel1.value = BEASTS[0].id;
  sel2.value = BEASTS[BEASTS.length - 1].id;
  renderArenaCard(BEASTS[0], 'arena-card-1');
  renderArenaCard(BEASTS[BEASTS.length - 1], 'arena-card-2');
  
  sel1.addEventListener('change', () => {
    const beast = BEASTS.find(b => b.id == sel1.value);
    renderArenaCard(beast, 'arena-card-1');
    document.getElementById('arena-result').classList.add('hidden');
    document.getElementById('battle-log').classList.add('hidden');
  });
  
  sel2.addEventListener('change', () => {
    const beast = BEASTS.find(b => b.id == sel2.value);
    renderArenaCard(beast, 'arena-card-2');
    document.getElementById('arena-result').classList.add('hidden');
    document.getElementById('battle-log').classList.add('hidden');
  });
  
  document.getElementById('arena-fight-btn').addEventListener('click', () => {
    const b1 = BEASTS.find(b => b.id == sel1.value);
    const b2 = BEASTS.find(b => b.id == sel2.value);
    if (!b1 || !b2) { alert('Select two beasts!'); return; }
    if (b1.id === b2.id) { alert('Choose different beasts!'); return; }
    
    const result = simulateBattle(b1, b2);
    
    // Show result
    const resultDiv = document.getElementById('arena-result');
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <h3>🏆 Battle Champion</h3>
      <p class="winner-name">${result.winner.name}</p>
      <p>defeated <strong>${result.loser.name}</strong> with <span style="color:var(--cyan)">${result.winHp}/${result.maxWinHp}</span> HP remaining</p>`;
    
    // Show battle log with animated entries
    const logDiv = document.getElementById('battle-log');
    logDiv.classList.remove('hidden');
    logDiv.innerHTML = '<h4>⚔ Battle Chronicle</h4>';
    
    result.log.forEach((entry, i) => {
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = 'log-entry';
        div.innerHTML = entry.text;
        logDiv.appendChild(div);
        logDiv.scrollTop = logDiv.scrollHeight;
      }, i * 200);
    });
  });
}

// Hook into the existing init
window.addEventListener('DOMContentLoaded', () => {
  initArena();
});
