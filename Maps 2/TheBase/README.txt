THE BASE - map 1
================
For the Claude that builds the game. Units are metres. x = east, y = up, z = south (north is -z).
(0,0,0) is the middle of the map on the floor. Layout, room sizes and heights follow the map pack.

FILES
  TheBase_Web.glb           use this one in the headset (textures at half size, about 96 MB of video memory)
  TheBase.glb               same model, full-size textures (about 380 MB of video memory: PC only)
  TheBase_Lightmap_2048.jpg baked light for the headset      TheBase_Lightmap.jpg  the 4096 version for PC
  TheBase_Collision.glb     plain boxes to bump into, one object per room (do not draw it)
  TheBase_Data.json         rooms, halls, doors, vent, spawn points, recycler, 81 lamps, 689 collision boxes with tags
  Previews/                 what it should look like once the baked light is on

8 objects: Atrium, Halls, Lab, Lobby, Offices, Reactor, Storage, Warehouse. 181,151 triangles, 106 draw calls in total.
Hide the rooms the player cannot see (use rooms/halls in the JSON) to keep the headset fast.

1. BAKED LIGHT (needed - without it the map looks flat or black)
The light and shadows of every lamp are in the lightmap picture. It uses the model's SECOND set of texture coordinates.

  const map = (await new GLTFLoader().loadAsync('TheBase_Web.glb')).scene;
  const lm = await new THREE.TextureLoader().loadAsync('TheBase_Lightmap_2048.jpg');
  lm.flipY = false; lm.channel = 1; lm.colorSpace = THREE.SRGBColorSpace;
  lm.generateMipmaps = false; lm.minFilter = THREE.LinearFilter;
  map.traverse(o => { if (!o.isMesh) return;
    const m = o.material;
    if (m.name !== 'Glow' && m.name !== 'Signs') { m.lightMap = lm; m.lightMapIntensity = 58.8; m.needsUpdate = true; }
  });
  renderer.toneMapping = THREE.NoToneMapping;     // the preview pictures use none

58.8 is right for three.js r155 or newer (where lights are physical). Older versions: about 18.7.
Do NOT add an ambient or hemisphere light on top, it would wash out the dark. Lower / raise the number to taste.
Vertex colours in the file are surface tints and belong there. Keep them on.
Moving things (players, monsters) are not lit by the lightmap: give them a weak light coloured like the room
(rooms[...].rgb in the JSON) plus the headlamp.

2. WET SHINE
Metal and blood look best with a dim reflection picture: scene.environment = (PMREM of RoomEnvironment),
scene.environmentIntensity = 0.05 or so. Leave it off if frames drop.

3. BUMPING INTO THINGS
Use "boxes" in the JSON (min, max, tags). Tags: climb = pillars, racks, crates; swing = roof beams and pipes;
deck, stairs, rail, floor, wall, door, prop, post, shelf, recycler.
The floor box is flat at y = 0. The five hollows with blood in them are at most 5 cm deep, ignore them.
The vent (Storage to Atrium) is 1.4 m high: players crawl, monsters do not fit.

4. SPAWNS
spawn.player is in the Lobby. spawn.monsters has three places, moved up to 1.2 m from the plan so nobody starts in a crate.

5. BLOOD
Five pools, each lying in a real dip in the floor (2 in the Warehouse, 1 each in Reactor, Storage, Lab), blood in the Atrium
fountain, five wall spatters. Material name "Blood". Every pool has its own shape.

CHECKED: the files were read back and measured (sizes, materials, both sets of texture coordinates); no openings you can see out through (only hairline
joints in a few corners); a walk test on the collision boxes reaches every room and hall, for the player and for a monster 2.4 m tall.
NOT CHECKED: it has not been run in a browser or on a headset. The previews were drawn in Blender.
