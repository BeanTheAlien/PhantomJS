# PhantomJS
Phantom.js is a web API to simplify the webgame development proccess.\
Phantom.js is a 2D game development API with readable and simple scripting.\
Phantom.js is a side project, most of my focus is directed to [Haunted Heist](https://github.com/BeanTheAlien/HauntedHeist), so sorry for lack of attention on this. <3

# Download
Avalible with `npm`!
```
npm install @beanthealien/phantomjs
```
## Copy-install (command) (NEWLY AVAILABLE)
You can use the automatic copy-install command for PhantomJS v3.3.0:
```cmd
:: installs TypeScript file
npx @beanthealien/phantomjs cp-cmd
```
```sh
# installs TypeScript file
npx @beanthealien/phantomjs cp-sh
```
## Copy-install (manual)
You can also copy the index file into your working directory:
```cmd
:: replace with phantom2d.js for compiled file
copy ".\node_modules\@beanthealien\phantomjs\phantom2d.ts" ".\phantom2d.ts"
```
```sh
# replace with phantom2d.js for compiled file
cp ".\node_modules\@beanthealien\phantomjs\phantom2d.ts" ".\phantom2d.ts"
```
## Copy-install & Compile
To copy-install and compile the index file:
```cmd
:: replace with phantom2d.js for compiled file
copy ".\node_modules\@beanthealien\phantomjs\phantom2d.ts" ".\phantom2d.ts"
:: if TypeScript is globally installed, use tsc
npx tsc "phantom2d.ts"
```
```sh
# replace with phantom2d.js for compiled file
cp ".\node_modules\@beanthealien\phantomjs\phantom2d.ts" ".\phantom2d.ts"
# if TypeScript is globally installed, use tsc
npx tsc "phantom2d.ts"
```

# Phantom 2D v1.0.2 LEGACY
### 1.0.1
- Added PlayableCharacter.unbindAll().
### 1.0.2
- Fixed some errors of legacy usage of Scene.width(), Scene.height(), replaced with Scene.width, Scene.height.
[Docs](https://docs.google.com/document/d/1928QiduJZWzF_hCdbAx2s4jWh1d92vtkKphrdU-Qttk/edit?usp=sharing)

# Phantom 2D v2.2.13.2 Open Beta
### v1.0.1
- Open beta now open!
- Ported most legacy content
### v1.0.2
- New `Local` class.
### v1.0.3
- Added `wait`, `random`.
### v1.0.4
- Updated handling to use `PhantomEventType`/`EventType`, `PhantomEventHandle[]`/`EventHandle[]` for event stores.
- Deprecated `AudioMIME`, `Sound` now uses regular `HTMLAudioElement` (no `HTMLSourceElement`). (**Note**: you can still clarify the `mime` property to use the deprecated version)
### v1.0.5
- Adjusted `Phantom2dEntity.setPos` to have 2 overloads, `(Vector)` and `(number, number)`.
- Adjusted `Sound` to serve a constructor with `SoundOptions` and a constructor with `SoundOptionsDeprecated` (can test for deprecated opts with `SoundOptionsIsSOD`).
- Added `SceneOptions.canvas: ... | string`. Retrieves element, throws `NoCanvasError` if it does not get an element.
- Added `Phantom2dOptions`, `Preset` overloads for `Phantom2dEntity.from` calls.
- Added `ErrRoot` class.
- Enhanced `random` to add `()`, `(number)` and `(number, number)`.
### v1.0.6
- Expanded `Cooldown` to construct with `()`, `(number)`, `(boolean)` and `(number, boolean)`.
- Added `Cookies` class.
- Minor structure changes.
### v1.0.7
- Added `objIs`.
- The start to `Config` are here!
- `FilePicker`, `DirPicker` to handle picking files/dirs.
- (Most) classes have a static `is` method that runs `objIs<PARENT_CLASS_TYPE>`.
- `SceneConfig` now has `resolution`, `master`, `music` and `sfx` properties. `ImgConfig` now has `root` property.
### v1.0.8
- Minor structure changes to pickers.
- Added `ItemBox`.
- Fixed `Callback`, added `Predicate`, `CallbackBase`. Fixed descriptions accordingly.
- Implemented `Img.config.root`.
- Added `Img.rebuild(string)` to rebuild the `src`.
### v1.0.9
- Added `EventManager`, `SceneEventManager`, `PhantomEventManager` for optimization.
- Added `Scene.__listenOn(EventType, EventHandle)` and `Scene.__listenOff(EventType, EventHandle)`.
### v1.0.10
- Added `chance(number)`, `chance(number, number)`.
- Added `bin/`.
### v1.0.11
- Changed `Phantom2dEntity` to just `Entity`.
- Added `Local` and `Session` objects (derived from `StorageRoot`). Deprecated `Local` (now `LocalDeprecated`).
### v1.0.12
- Added `WallObject`. (+published)
### v1.0.13
- Added `Entity.initState`, `Entity.restoreInitState()`.
### v1.0.14
- Added `Scene.screenshot(string, string?, number?)`.
- Added `Clipboard`.
- Added `Tag`, `TagList`.
### v1.0.15
- Added further tag support (in `Scene` with `findByTag`, `hasByTag`).
- Added `Scene.some(PredicateEntity)`.
- Added `ItemBox.filter(Predicate<T>)`, `ItemBox.find(FindPredicate<T>)`, `ItemBox.some(Predicate<T>)`.
- Added `Items.find(FindPredicateEntity)`, `Items.some(PredicateEntity)`.
### v1.0.16
- Added `Vector.rotBtwn(Vector, Vector)`.
- Added `Scene.rotBtwn(Entity, Entity)`.
- Added `Scene.rotToMouse(Entity)`.
- Added `SavedState`, `Entity.saveState()`, `Entity.restoreState(SavedState)`.
- Changed `Entity.restoreInitState` (and the associated `initState`) to use a `SavedState` with `restoreState`.
- Added `shallow<T>()`.
### v1.0.17
- Added `PointAtComp`, `PointAtMouseComp`.
- Scene no longer assigns default `style="width: ...; height: ...`. (don't ask why it set it to "0px" before, I don't know)
- Fixed some translation issues, fixed some handler function references.
- Fixed an error that caused `Runtime` to not discard its proccess ID.
- Fixed an error that caused incorrect mouse position calculations.
- Fixed an error that caused the wrong angle to be returned when comparing entity-to-mouse. (originally mouse-to-entity)
- Updated documentation regarding the usage of `Sound`.
### v1.0.18
- Added `Scene.config.osnd = boolean`. Checks for off-screen position before drawing.
- Fixed an oversight in `Character` that caused: no gravity updates to occur, no strength to be assigned and the gravity speed to not be updated.
- Fixed an oversight in `Custom`.
- Need to fix an error that causes `Character`s to fall through `WallObject`s.
### v1.0.18.1
- Fixed issue #2.
### v1.0.18.2
- Fixed an oversight to properly cancel out `gravspd` when grounded.
- Added `get`/`set` property `alpha` to `Scene`.
- Updated `init` command.
### v1.0.19
- Added `onValueSet` event trigger to configs.
- Added `ErrorEvent` listener for scene.
### v1.0.20
- Fixed `Character.onGround` issues.
- Added `FloorObject`.
- Added `SceneOptions.border`.
- Updated `Scene` constructor to not assign `canvas.width` and `canvas.height` to 0 if they are not passed.
- Added `Scene.style(CSSStyleDeclaration)` to streamline adding styles.
- Added `Scene.center()`, `Scene.clientCenter()`.
### v1.0.21
- Added `PhantomDestroyedEvent`.
- `BulletObject` now fires `PhantomDestroyedEvent` upon being destroyed.
### v1.0.22
- Fixed the usage of `objIs` to properly accept a constructor.
### v1.0.23
- Added `EnhancedPhysicsComp`.
- Added `PhantomCompOptionsMap` to enforce correct `CompOptions` instead of serving the default `CompOptions`.
- Added `EnhancedPhysicsComp.fric` to dampen velocity output.
- Added cooldowns for key presses.
### v1.0.23.1
- Fixed some oversights in `PlayabaleCharacter.bindCD` handling.
### v1.0.24
- Updated some handling for components.
### v1.0.24.1
- Updated `SoundOptionsIsSOD` to use `o: SoundOptions` instead of `o: any`.
- Added `tol` property to `BulletObject`.
- Added `Scene.onScrn`.
## v1.0.25
- FIxed `PlayableCharacter.bindCD` handling.
- Published latest.
## v1.0.26
- Added `Scene.follow`, `Scene.unfollow` for camera following.
## v1.0.27
- Enhanced `BulletObject` to have its speed be reduced over time.
- TODO: have the scene's gravity direction be enacted upon objects with gravity.
- Fixed a typo in some error documentation.
## v1.0.28
- Added `GravityComp` (needs testing).
## v1.0.29
- Added `ArcMoveOrbitComp`, `ArcMoveSlingComp` for orbit and slingshot arc movement.
## v1.0.30
- Started adding UI support.
## v1.1.0
- Includes major additions to add UI support.
- Added text property getters and setters for `Scene`.
- Added support for UI children.
- Fixed an issue where text wouldn't properly receive a color.
- Fixed button color changing.
- Fixed user interactions with button firing invalid effects.
- Added `Itvl`, `FixedItvl`.
## v1.1.0.1
- Added `disabled` property to `ButtonUI`.
- Updated `Scene.on` listener attached in `ButtonUI` to check for `disabled`.
## v1.1.1
- Fixed an error in `Items` that didn't spread the passed items.
- Added `lerp`.
## v1.1.2
- Updated `Scene` to use the newer method of components and component management.
## v1.2.0
- Updated `Entity` to properly accept children.
- Started adding `SceneFont` interface for internal font management.
## v1.2.1
- Added `Scene.ray` method.
## v1.2.2
- Added `SaveFilePicker`.
- Restructured file pickers to use `FilePickerBase`.
## v1.2.3
- Started adding more aircraft support after finding an internal lack of support in the heli example.
## v1.3.0
- Added debug ray.
- Added misc rendering for `Scene`.
- Added `Renderable` interface.
- Added `Scene.rectRotd`.
- Restructured some rendering to use `rectRotd` in `Scene`.
## v1.4.0
- Added `Aircraft`.
## v1.4.0.1
- Fixed `DebugRay` to properly render no matter if there was a hit.
## v1.4.0.2
- Added support for non-primitive classes in `Config`.
## v1.4.1
- Added `Scene.frustum`, `Scene.triangle`, `Scene.cone`.
- TODO: add `External` class.
## v1.4.1.1
- Added `OpeningMode`, `OpeningModeFinalized`.
## v1.4.2
- Add `External` class. (needs testing)
## v1.4.3
- Started adding `Weapon`, `Gun`, other weapons. (for fighting/gun games)
## v1.4.3.1
- Fixed an error that caused rotation testing to not work properly.
- Continued work on `examples/tf`. Possible content port from there to the main library.
## v1.4.3.2
- Transitioned `PlayableCharacter` into using `KeyInputs`.
## v1.4.3.3
- Add `KeyInputs.binds`, `KeyInputs.unbinds`.
- Discover errors/improvements-to-be-made by working on `examples/tf`.
## v1.4.4
- Add `MultiRaycast`.
- Refactor some `Raycast` classes to use `RaycastBase`.
## v1.4.5
- Add `ConeRaycast`.
- Add `DebugConeRay`.
- Add more options for size for scene font.
## v1.4.6
- Add `Scene.post`, `Scene.postAdd`, `Vector.lerp`.
## v1.4.7
- Update `LerpDevice` handling.
- Change `Scene` and `Level` to use `ItemBox`.
## v2.0.0
- Provides a whole host of changes for `LerpDevice` and children.
- Change `Scene` to utilize an `ItemBox` of `Function`s for post-update.
- Change `Runtime.delta` to be proper deltatime.
## v2.0.1
- Implement z-index for `Entity`.
- Sort elements during pre-render by z-index.
- Change `FilePicker` to overload `{ mult: false } => string` and `{ mult: true } => string[]`.
## v2.1.0
- Dual Scene support.
## v2.1.1
- Add `KeyedTextUI`.
## v2.1.2
- Add experimental `ParamKey`.
## v2.1.2.1
- Fix a minor oversight in `ParamKey`.
## v2.2.0
- Update to add modern rotation-collision.
- Move old collision to legacy collision.
## v2.2.1
- `SceneUI` size lerp.
## v2.2.2
- Critical hotfix to fix `ArcSlingComp.launch` to use y-down coords.
## v2.2.2.1
- `Entity.expire` method.
## v2.2.3
- Add `ExpiringEntityOptions`.
- Add `Entity.constructor(ExpiringEntityOptions)`.
## v2.2.4
- Scale in `Scene`.
## v2.2.5
- Add `History` class.
- TODO: implement `History` into API, refactor `Entity` around
## v2.2.6
- `Vector.equals`, `Vector.compareTo`.
## v2.2.7
- `Entity.goTo` method.
## v2.2.8
- Add `RaycastOptions.ign` field for type ignore.
## v2.2.8.1
- Minor bug fixes.
## v2.2.9
- Add `render` function to `EntityOptions`.
- Add `render` function property to `Entity`.
## v2.2.9.1
- `Angle.roff` method.
## v2.2.10
- Add `hs`, `self` property for allow-hit-self and not-allow-hit-self on `Raycast`.
## v2.2.11
- Critical `Raycast.cast` bugfix.
## v2.2.12
- Add new `Spawner` class.
- Fix [#13](https://github.com/BeanTheAlien/PhantomJS/issues/13).
## v2.2.13
- Add `Perlin` class for generating Perlin noise.
- Add `Scene.goff` `Vector` for global offset.
- Apply previous font post-render in `TextUI`.
- Add `Angle.cv` anglestring conversion.
## v2.2.13.1
- Add `mulberry32` seeded random function.
## v2.2.13.2
- Add `FilePicker` static methods.
## v2.2.14
- Critical bugfix in `chance`. Swap `max <= random()` => `random() <= max`.
## v2.2.15
- `mulberrySeed`, `randomx`.
- `PhantomHealthCompHurtEvent` `dmg` property.
- `PhantomHealthCompHealEvent` `hp` property.
## v2.2.15.1
- `WallObject` fires `opts.collide` if present.
## v2.2.16
- `Vector` math.
## v2.2.17
- Start ragdoll implementation.
## v2.2.17.1
- `clone` function.
- `Sound.fire` method.
## v2.2.17.2 [BREAKING]
- Change `[x: string]: any` index property of `Entity` to `Entity.ct` property.
## v2.2.17.3
- Add `Scene.screenshotWith`.
## v2.2.18
- Huge additions to add fill-vs-stroke methods to scene.
- Support for stroke color in `Entity.colorsk` property.
- Support for stroke color in `SceneUI.colorsk` property.
## v2.2.19 [BREAKING]
- Huge additions with `-c` and `-sc` assume color methods.
- **Note**: The last *stable* version is v2.2.17. Only upgrade to v2.2.17+ if you trust experimental features.
- **Note**: With some method signature changes, both v2.2.17 and v2.2.19 may break projects. Upgrade with caution and fix new signature errors.
## v2.2.19.1
- Add `get Runtime.started` property.
## v2.2.20
- Add `StorageRoot.rm`.
- Change `StorageRoot.del` to return the value that was present before deleting.
## v2.2.21
- Add `PerlinTerrain1D` (access through `Perlin.terrain1D` or construction).
## v2.2.22 [HOTFIX]
- Context loss hotfix in `__detmfs`.
## v2.2.23 [HOTFIX]
- Add `get KeyedTextUI.val` because ig I never pushed or something???
## v2.2.24 [SEMI-BREAKING]
- Add some documentation.
- Change `all` => `nall` in `FilePicker`.
- Breaking for FilePicker usage; update to `nall` property. (figured it was confusing as `all`, so i changed it)
## v2.2.25 [HOTFIX]
- Hotfix `Scene.col` method to prevent collide-with-self.
## v2.2.26 [HOTFIX]
- Fix a `Perlin` generation error for swapped arguments.
## v2.3.0
- `Sound.done` method.
- `Sound.loop` method.
- `SoundQueue` class.
## v2.3.1
- Add `Color` class, replaces `Color` enum.
## v2.3.1.1
- `Color.fromHex` check for "\#" presedence before parsing.
## v2.3.1.2
- Add `Color.from` method that accepts a color or string.
## v2.3.2
- Add `Color.lerp`.
## v2.3.3
- Add `Screen` class.
## v3.0.0 [HEAVILY BREAKING]
- Some CSS for Scene UI. (FIXED IN 2781b73dc79bbf86317e10fe3cb0bd23968df96c)
- Intrinsic text (via `TextfulButtonUI`). (UNTESTED)
- `Entity.use` returns used component. (QoL fix)
- `Skeleton.jointStrength` to set all joint strengths. (QoL change)
- `Skeleton.eachJoint` to apply a callback for each joint. (QoL change)
- `Skeleton.jointProp` to apply a property to each joint. (QoL change)
- `Skeleton.jointDamp` to set all joint dampings. (QoL change)
- Add `Vector.centerIn`, `centerCIC` method. (QoL change)
- Global `Color` support (via `GFill`).
- Add `StorageRoot.get(string, string)` overload. (QoL change)
- Add support for `justifyContent` normal, start, end, center, space-evenly. (UNTESTED)
- Add support for `alignItems` normal, start, end, center. (UNTESTED)
- Change `SkeletalEntity` => `SkEnt`.
- Add `rm*x` methods to take an on removed. (QoL change)
- Add `Clean` interface for on-removed callback.
- `Temporary` interface for temporary changes (only implemented for `Scene` as of now).
- Deprecate `ItemBox`; replaced with Array.
- Add Perlin terrain generation handler. (QoL change)
- Refactor `KeyInputs` to extend new `KeyBinder` class.
- Add `GlobalInputs` const.
- Overload `mulberry32` to have a generate-seed-automatically overload.
- Change `Screen` => `ScreenUI` (prevent overshadowing of `Screen` interface).
- Add native skeletal entity (hard-body) collision support.
- Add simulated break in `SceneUI` (via `br` method).
- Add `StorageRoot.add` method. (QoL change)
## v3.0.1
- Add `TagList.has`.
- Add `TagList.add`.
## v3.1.0
- Fix `Color` class (specifically `Color.fromHex`).
## v3.1.1
- New `Color` class additions.
- `circInt` function.
## v3.1.2
- `Vector.random` method.
## v3.2.0
- `Scene.md` markdown text rendering.
## v3.2.1
- Add `StorageRoot.keep`.
## v3.2.1.1
- Add `RBool` type.
## v3.2.2
- Add smart push to `EnhancedPhysicsComp`.
## v3.3.0
- New sound classes: `BoostSound`, `SpatialSound`, `BoostSpatialSound`.
## v3.3.1
- `normal` function.
- `normUnb` function.
- Add normal unbounded properties to spatial sound.
## v3.3.2
- Add `ScreenShake`.
- Add support for `ScreenShake` in canvas.
- TODO: make local scrnshk
## v3.3.3
- Add `return this` to math methods on `Vector`.
- Add `fling` method to `EnhancedPhysicsComp`. ([#26](https://github.com/BeanTheAlien/PhantomJS/issues/26))
## v3.4.0
- Add `onDrag` to `Scene`.
- Add `sksize` to `Entity`.
- Add `renderOne`, `renderShook` methods to `Scene`.
- TODO: add stroke-with-size methods onto scene
## v3.4.1
- Add new `planetgrav` component for planetary gravity.
## v3.4.2
- Remove `planetgrav` comp requirement for gravity application (prevent attracted-to-eachother).
- Add `strength`, `falloff` properties to `planetgrav` component.
## v3.4.3
- Start adding lights.
## v3.4.4
- Lighting changes.
- Export lights.
- TODO: test lighting fx
## v3.5.0
- Add `isVisible`, `isVisibleUI`, `isVisibleMisc` to `Scene`.
- Add `visible`, `visibleUI`, `visibleMisc` to `Scene`.
- Add `drop`, `dropUI`, `dropMisc` to `Scene`.
## v3.5.1
- Add `BoundImg`.
## v3.6.0
- Start adding fluid dynamics (to come in v4).
- Add square-sized scene constructor.
- Add `canvas()` function.
## v3.6.1
- Add `draw()` method to Scene.
## v3.6.2
- Fix `Color.toHex` to return `#{hex}`.
- Add `Color.round`.
## v4.0.0
- === TODO ===
- Geom (rect, circle, etc)
- Fluid dynamics
- Particle effects
- Human ragdolls / ragdoll templates
- PSS implementaion
- === END TODO ===
- `Angle.(v)(s)(d)roff` methods.
- ColorFx additions.
- New `Entity.with`, `Entity.withAll` methods.
- New `either()` function.
- Add `PCG`.
- Change `clone` to use `structuredClone`.
- Geom Specific
    - Add support for `geom` key in entity; no scene support yuet.
    - More support, refactoring with `Scene.pass` method. No idea if anything works.

# Phantom HTML v0.0.1
### 0.0.1
