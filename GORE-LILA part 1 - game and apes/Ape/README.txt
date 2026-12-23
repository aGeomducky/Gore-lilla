APE - legless VR ape with full insides          (version 9: new brain, hollow organs, blood, real meat)
==============================================================================

An original ape character: no legs, long arms, three fingers per hand.
Under the skin there is thick flesh with every muscle, a full skeleton, and organs with real insides
sitting in a body cavity. It is rigged (22 bones) and has 10 animations. Made for you to use however you like.

WHAT CHANGED IN THIS VERSION (9)
  - NEW BRAIN: two halves with a gap, winding folds, veins, the small ridged brain at the back, a stem.
    It has its own texture, Ape_Brain. Cut open it shows a grey rim, white inside and two hollows.
  - EMPTY ORGANS: lungs, heart and stomach are really hollow now, with ridges, strings and folds on the
    inside walls. The liver channels and kidney hollows are bigger. Veins are painted on the linings.
  - BLOOD IN THE BOTTOM: new part Inside_Blood. A pool in the bottom of the body, and some in the lungs,
    stomach and heart. Blood also runs down the inside walls above each pool.
  - MORE REALISTIC FLESH: a cut shows a rim of fat under the skin, then red meat with grain and marbling.
    New part Inside_Meat makes that rim; only its cut face is ever drawn.
  - Skin, eyes, hands, bones and animations did not change.
  UPDATING FROM VERSION 8 - for the game chat:
    * replace the model files, all textures and Ape_Cut_Guide.json together;
    * three new parts: Inside_Blood, Inside_Meat, Organ_BrainCore. Keep Inside_Blood and Inside_Meat
      hidden with the other insides. Parts marked "hide_surface" in the guide (Inside_Meat,
      Organ_BrainCore) sit inside another part: never draw their surface, only their cut face;
    * one tile of a cut texture now covers 0.32 m (was 0.16), the guide has the number;
    * in motion the blood moves stiffly with the body, it does not slosh.
  Ape_Headlamp.glb (separate folder) fits this ape and version 7 and 8.

CHANGED IN VERSION 7 (the one before)
  - Thinner hands (palm about 80 mm through, was 130; fingers 50 mm, were 70; slimmer wrist) and no
    fingernails. The skin and the flesh went to 18,580 triangles each, and the Ape_Body, Ape_Muscle and
    Ape_Skeleton textures changed with them.

CHANGED IN VERSION 6 (listed here in case you are coming from version 5)
  - ARM JOINTS. Shoulders, elbows and wrists bend AT the joint, over a short stretch, and the arm keeps
    its thickness (before, the whole arm bent like a rubber hose). Each finger moves only its own skin.
  - ARM AND CHEST. The shoulder is fuller where the arm runs into the chest and the back; the knot
    (a swirl) in the fur on each shoulder is gone.
  - HANDS. No lines at all (no palm lines, joint folds or knuckle wrinkles); plain tan skin, the colour
    of the face; the fur stops at the wrist in a short, even edge; the thumb sticks out a little more.
  - DEATH animation. The elbows no longer fold backwards; the ape ends flat on its back, resting on the
    ground instead of partly inside it. WAVE: the hand swings out in an arc on the way up.
  - INSIDES. Shorter point of the elbow bone, slimmer elbow knobs, the ball of the upper-arm bone sits
    on the shoulder joint, the two bone ends at each elbow give a little when it folds (see BONES);
    the flesh layer sits a few millimetres deeper under the places where the skin folds.

WHAT'S IN THE FOLDER
  Ape_Web.glb     BEST FOR A WEBSITE / BROWSER VR GAME. Everything in one file (all layers, bones,
                  animations, textures at half size). About 14 MB.
  Ape.glb         The same thing at full quality. About 24 MB.
  Ape.fbx         The model for Unity and other engines (it uses the Textures folder).
  Ape_Cut_Guide.json   for each part: which cut texture, which tint and what drawing order to use when
                  the ape is cut open (see CUTTING THE APE OPEN)
  Textures/       every texture (body 2048 x 2048, inside layers 2560 x 2048, eye and blood 1024,
                  cut textures and brain 1024)
                    Ape_Body_<Colour>.jpg   fur + skin in 9 colours: OffWhite, Black, Gray, Brown, Red,
                                            Purple, Teal, Yellow, Blue
                    Ape_Body_Normal.jpg     the surface detail of fur and skin (same for every colour)
                    Ape_Body_Rough.jpg      how shiny each spot is (green channel = roughness, the
                                            glTF way; the .glb files already use it)
                    Ape_Eye.png             the eye, four tiles: front of the eyeball, back of the
                                            eyeball, the jelly core, the lens
                    Ape_Muscle / Ape_Skeleton / Ape_Organs (+ _Normal)   the inside layers; the strip
                                            on the right of each sheet holds the new inside surfaces
                    Cut_Flesh, Cut_Fat, Cut_Organ, Cut_Lung, Cut_Brain, Cut_BrainWhite, Cut_Bone, Cut_Gut,
                                            Cut_Heart, Cut_Blood (.jpg, each
                                            with a _Normal)   seamless textures for the flat faces of
                                            a cut; one tile covers 32 cm
                    Blood_Splat_1-6.png     blood splatters with see-through background (decals)
                    Blood_Drips_1-2.png     blood running down a surface (see-through background)
                    Blood_Wet.jpg (+ _Normal)   wet blood that tiles, for pools or soaked areas
                    Flesh_Cut.png (+ _Normal)   a ready-made round stump end (skin, fat, muscle, bone)
  Textures_1024/  half-size copies of the Ape_ textures (use these for other fur colours on the web;
                  the blood and cut textures in Textures/ are already small)
  Unity/          four small helper scripts for Unity
  Previews/       pictures of the model (8_Cut_Open shows the insides; 0_Before_After shows the hands
                  of version 6 and version 7 side by side)

USING IT IN A WEBSITE GAME (three.js or similar)
  Put the Ape folder next to your game's files and load Ape_Web.glb. Brown fur is built in.
  If someone (or an AI) is building the game for you, give them this README - this is what they need:

    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
    new GLTFLoader().load('Ape/Ape_Web.glb', (gltf) => {
      const ape = gltf.scene;
      scene.add(ape);                                   // 1 unit = 1 metre, the ape faces +Z, Y is up
      // insides are separate layers: keep them hidden until something is cut open
      for (const n of ['Inside_Muscle', 'Inside_Skeleton', 'Inside_Organs', 'Inside_Blood', 'Inside_Meat', 'Ape_EyeCores'])
        ape.getObjectByName(n).visible = false;
      // animations (each clip also turns the eyes and blinks)
      const mixer = new THREE.AnimationMixer(ape);
      mixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, 'Idle')).play();
      //   ...then call mixer.update(secondsSinceLastFrame) every frame
      // another fur colour
      new THREE.TextureLoader().load('Ape/Textures_1024/Ape_Body_Blue.jpg', (t) => {
        t.flipY = false; t.colorSpace = THREE.SRGBColorSpace;
        const body = ape.getObjectByName('Ape_Body');
        body.material.map = t; body.material.needsUpdate = true;
      });
      // eyes and eyelids by hand (only if you do NOT want the clips to drive them):
      //   const body = ape.getObjectByName('Ape_Body');
      //   body.morphTargetInfluences[body.morphTargetDictionary['Blink']] = 1;   // 0 = open, 1 = shut
      //   ape.getObjectByName('LeftEye').rotation / ape.getObjectByName('RightEye').rotation
      //   (keep turns under about 14 degrees sideways and 5 degrees up/down so the iris stays in the lids)
    });

  ARMS IN VR (hands driven by the controllers): the joints are built for the way a real arm folds -
  the elbow folds forwards and inwards, never backwards. When your code works out where the elbow goes
  (two-bone arm IK), point the elbow out to the side and a little back, as the animations do. Folds up
  to 150 degrees (hand right up at the shoulder) and arms straight up, forwards, back and crossed were
  tried (see CHECKED). An elbow folded past about 135 degrees looks pinched on the outside; that is a
  limit of plain skinning, the same in every game engine.

  Tips: animated meshes can vanish at the edge of the screen in three.js - set frustumCulled = false on
  the ape's meshes if that happens. Every layer (skin, flesh, each bone, each organ, each eyeball and
  its core) is its own closed shape, and since version 8 the flesh, the skull and most organs are
  closed shapes WITH HOLLOWS in them - see CUTTING THE APE OPEN. The files were checked by reading
  them back (see CHECKED below) but have not been tried inside a browser game.

USING IT IN UNITY
  1. Drag the whole "Ape" folder into your project's Assets.
  2. Drag Ape.fbx into the scene. If Unity asks about normal maps, click "Fix now".
     If the ape shows up plain white, Unity didn't link the textures: select Ape.fbx, open the
     Materials tab, click Extract Materials, then drag each texture onto its material
     (Ape_Body_Brown onto Ape_Body, Ape_Eye onto Ape_Eye, Ape_Muscle onto Ape_Muscle, and so on).
  3. Colours: add the ApeColor script to the ape. It finds the 9 colour textures by itself and
     picks a random one each time, or untick "Random On Start" and choose one with "Colour Index".
  4. Insides: add the ApeLayers script and tick the boxes (Skin, Flesh, Skeleton, Organs, Eyes).
  5. Animations: add the ApePlayClip script, drag a clip from inside Ape.fbx into "Clip", press Play.
  6. Blinking and looking: add the ApeEyes script (drag something into "Look At" if the eyes should
     follow it). In the .fbx the clips turn the eyes but do NOT blink - the "Blink" shape is in the
     file, and this script works it. (In the .glb files the clips blink by themselves.)
  The scripts and the Unity import were written without Unity to test them in, so treat them as
  untested. Ape_Body_Rough.jpg is not wired up in the .fbx; it is optional (roughness in green).

THE LAYERS (names of the objects inside the files)
  Ape_Body          skin + fur (has the "Blink" shape)          18,580 triangles
  Ape_Eyes          the two eyeballs (closed shapes)             3,040 triangles
  Ape_EyeCores      inside of the eyes: jelly core + lens        1,904 triangles
  Inside_Muscle     thick flesh. Outside: muscles, tendons, veins. Inside: the wall of the body
                    cavity, and a hollow where the brain case is        21,780 triangles
  Inside_Skeleton   group of: Bone_Skull (with the brain case), Bone_Jaw, Bone_Spine, Bone_Ribcage,
                    Bone_Pelvis, Bone_Shoulder_L/R, Bone_Arm_L/R, Bone_Hand_L/R    32,110 triangles
  Inside_Organs     group of: Organ_Brain, Organ_OpticNerves, Organ_Heart, Organ_Lungs,
                    Organ_Windpipe, Organ_Liver, Organ_Stomach, Organ_Spleen, Organ_Pancreas,
                    Organ_Kidneys, Organ_SmallIntestine, Organ_LargeIntestine, Organ_Bladder,
                    Organ_SpinalCord, Organ_Tongue, Organ_BrainCore      37,418 triangles
  Inside_Blood      the pools of blood                             3,000 triangles
  Inside_Meat       red meat inside the fat rim (cut face only)    6,800 triangles
  Everything together is about 124,600 triangles. Only the skin and eyes (about 22,000) need to be on in
  normal play; switch the inside layers on when something is cut open. That is also the safe way to
  run it: with the insides off, nothing can ever show through the skin, however the arms are twisted.
  Still solid all the way through (no hollow): spleen, pancreas, spinal cord, tongue, optic nerves, the
  thin tubes from the kidneys, and every bone except the skull.

CUTTING THE APE OPEN (for whoever builds the game - give them this part and Ape_Cut_Guide.json)
  What the model gives you:
  - Inside_Muscle is thick, solid meat with two hollows in it: the body cavity (the organs sit in it)
    and a small one in the head, where the brain case is.
  - Bone_Skull has a hollow brain case with the brain in it.
  - 10 of the 15 organ parts have hollows: inner walls of tubes and bags, heart chambers, airways,
    channels (besides the two in the flesh and the one in the skull).
  - A hollow is a closed surface that faces INWARDS, in the same mesh and with the same material as the
    solid around it. So every part is still one closed solid - a solid with holes in it. No new objects,
    no new names.
  How to draw a cut so the insides show (this is how Previews/8_Cut_Open.jpg was made):
  1. Cut every layer with the same plane (clip it, or slice the mesh).
  2. Fill the cut face of each part ONLY where the plane is inside that part's solid, and leave the
     hollows open. With a stencil fill: add 1 for the part's back faces and take 1 away for its front
     faces, then fill where the count is not 0 (the three.js example "webgl_clipping_stencil" does
     exactly this). If you slice the mesh instead: fill between the outer outline and the outlines of
     the hollows, so the fill has holes. Do this per object: Inside_Muscle, each Bone_..., each
     Organ_...
  3. Do NOT fill the skin (Ape_Body); the flesh fill reaches almost to it. Draw the skin double-sided
     while it is cut, so its inner side shows in the thin gap between skin and flesh.
  4. All the fills lie in the same plane, so they fight each other. Draw them in the order listed in
     Ape_Cut_Guide.json ("draw_order": fat, meat, blood, bones, organs) and let the later ones win -
     for example push each one a hair (0.1 mm) further towards the viewer than the one before.
  5. Texture of each fill: Ape_Cut_Guide.json gives every part a seamless cut texture (Cut_Flesh,
     Cut_Bone, Cut_Lung ...) and a tint to multiply it with. Lay it flat on the cut plane, one tile
     = 0.32 m ("tile_size_m"), fairly shiny (roughness about 0.3). With flat colours only, the rings,
     chambers and the body cavity still show; they just have no grain.
  A cut that fills everything with one colour cannot show any of this. That is what made the organs
  look like single-colour lumps.

ANIMATIONS (30 frames per second)
  Idle (loops)   Walk (loops)   Run (loops)   Scared (loops)
  Jump   ChestBeat   Hit   Death   Wave   HandsClose
  Walk and Run stay on the spot, so move the ape yourself in the game.
  Eyes: in Idle they lead the head from side to side; in Scared they dart about; in Death they
  roll up and the lids droop. Blinks: Idle, Scared, Hit, ChestBeat, Wave (in the .glb files).

BONES
  Root > Hips > Spine > Chest > Neck > Head > LeftEye, RightEye (they turn the eyeballs only)
  Chest > LeftShoulder > LeftUpperArm > LeftLowerArm > LeftHand > LeftThumb / LeftIndex / LeftOuter
  (and the same on the right). For VR, the hands and head can be driven by the controllers and headset.
  No point of the skin is tied to more than 4 bones.
  Every piece of the skeleton follows exactly one of these bones, with one exception: the two bone ends
  at each elbow share the upper-arm and forearm bones over about 2 cm each side of the joint. Plain
  skinning pulls the skin a long way in over a tightly folded elbow, and stiff bone ends would come
  out through it; shared like this they give with the fold and stay covered.

SIZE
  About 1.5 m tall and 1.35 m wide with the hands on the ground. 1 unit = 1 metre.

CHECKED (version 9 files)
  - Ape.fbx, Ape.glb and Ape_Web.glb were opened again in an empty scene: 33 parts, 22 bones, 10 animations,
    all textures found. The two .glb files were also read number by number: no problems found.
  - In motion (every third frame of all 10 animations, 148 poses): no flesh comes out through the skin and no bone
    comes out through the flesh or the skin.
  - The chest and belly organs were checked against the body hollow in motion (every sixth frame).
  - Every inside part is a closed shape (no open edges), except one doubled edge in the skeleton.
  - The brain sits completely inside the brain case.
  - The cut pictures were made in Blender by really cutting the model with the steps above.
  NOT checked: a real browser / three.js, Unity, or a VR headset.
  Known limits: an elbow folded past about 135 degrees looks pinched; an arm straight up and pulled far back behind
    the head lets a little flesh through at the shoulder (found in version 7, not tested again); guts and brain cuts
    look a bit angular up close; Ape_Web.glb has half-size textures; the .fbx clips do not blink.
