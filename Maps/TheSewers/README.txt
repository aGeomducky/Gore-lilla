THE SEWERS - map 2
==================
For the Claude that builds the game. Works the same way as The Base (map 1). Metres; x = east, y = up, z = south (north is -z).
(0,0,0) is the middle of the map at walkway height. Water surface y = -0.1, bottom under the water y = -0.3.

FILES
  TheSewers_Web.glb            for the headset (half-size textures, about 106 MB of video memory)
  TheSewers.glb                full-size textures (PC only)
  TheSewers_Lightmap_2048.jpg  baked light for the headset      TheSewers_Lightmap.jpg  the 4096 version
  TheSewers_Collision.glb      plain boxes to bump into (do not draw)
  TheSewers_Data.json          rooms, tunnels, low_pipes, hiding_holes, vents, water zones, doors, ladders, spawns, lamps, boxes with tags
  Previews/                    what it should look like

14 objects: 7 rooms, 4 tunnels, plus Water, Falls (falling water) and Effects (light shafts). About 194,000 triangles.
Hide rooms and tunnels the player cannot see to keep the headset fast.

1. BAKED LIGHT (needed, or the map looks flat or black)
  const map = (await new GLTFLoader().loadAsync('TheSewers_Web.glb')).scene;
  const lm = await new THREE.TextureLoader().loadAsync('TheSewers_Lightmap_2048.jpg');
  lm.flipY = false; lm.channel = 1; lm.colorSpace = THREE.SRGBColorSpace; lm.generateMipmaps = false; lm.minFilter = THREE.LinearFilter;
  map.traverse(o => { if (!o.isMesh) return; const m = o.material;
    if (!['Glow', 'Signs', 'Shaft'].includes(m.name)) { m.lightMap = lm; m.lightMapIntensity = 12.36; m.needsUpdate = true; }
    if (m.name === 'Shaft') { m.blending = THREE.AdditiveBlending; m.depthWrite = false; }
    if (m.name === 'Falls') m.depthWrite = false;
  });
  renderer.toneMapping = THREE.NoToneMapping;
12.36 is for three.js r155 or newer (older: 3.9). No ambient light on top. NOTE: the number is different from map 1.

2. MOVING WATER
  Materials "Water" and "Falls" have pictures that repeat without a seam. Every frame move all pictures of the material:
    Water: offset.x += 0.004 * dt, offset.y += 0.002 * dt      Falls: offset.y -= 0.45 * dt (flip the sign if it runs upwards)
  The shine needs a dim reflection picture (scene.environment, scene.environmentIntensity about 0.05). Without it the water looks matte.
  water.zones in the JSON: slow the player down and splash inside them; play the same splash for monsters.

3. HIDING AND "BE THE MONSTER"
  hiding_holes (10) and vents (2) are 1.3 m high. Monsters must never fit: give a monster a body at least 1.5 m tall.
  Everything else fits a monster up to 2.3 m tall and 1 m wide. The lowest places are the low pipes (2.4 m).
  A bigger monster would get stuck at the low pipes and the doorways into the Cistern.
  Ladders lead up to sealed manholes. There is no way out there.
  spawn.monsters: Cistern, TunnelEast, Collapsed. spawn.player: Maintenance.

4. BOXES  A box tagged only "water" is a zone, not solid. Boxes tagged floor + water are the solid bottom.
  Tags: climb, swing, ladder, deck, stairs, rail, pipe, grate, prop, wall, floor, door.

5. DIFFERENT FROM THE MAP PACK
  - Realistic look instead of blocky flat colours, and vaulted brick ceilings in the tunnels (5 m at the middle, 4.2 m at the walls).
  - The big inflow pipe is 3 m further east, so the water falls into the pool and not onto the bridge. The Outflow pipe was moved a little too.
  - A few small wall lamps were added, the Cistern was pitch black without them. All are in "lamps".
  - Only 3 blood puddles, each in a real dip in the floor, and 3 wall spatters.

CHECKED: files read back and measured; room sizes match the pack; a walk test reaches every room, tunnel and pipe for the player and for a
monster 2.3 m tall; every hole and vent lets a crawling player in and keeps the monster out.
NOT CHECKED: not run in a browser or on a headset. Previews were drawn in Blender, without reflections on the water.
