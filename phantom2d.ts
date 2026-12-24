/**
 * Various utilities.
 * @since v0.0.0
 */
class Util {
    static str(o: any, space?: number): string {
        return JSON.stringify(o, null, space);
    }
    static clamp(n: number, min: number, max: number): number {
        return Math.min(Math.max(n, min), max);
    }
    /**
     * Returns a string, given a value that may or may not be one.
     * @param o Something to be stringified.
     * @returns A string.
     */
    static strOf(o: any): string {
        return typeof o == "string" ? o : Util.str(o);
    }
}
class ArrayUtil {
    static add(arr: any[], ...items: any[]) {
        arr.push(...items);
    }
    static rm(arr: any[], ...items: any[]) {
        ArrayUtil.rmx(arr, () => {}, ...items);
    }
    static rmx(arr: any[], then: Callback<any>, ...items: any[]) {
        for(const i of items) {
            if(ArrayUtil.has(arr, i)) {
                arr.splice(arr.indexOf(i), 1);
                then(i, 0, arr);
            }
        }
    }
    static has(arr: any[], ...items: any[]): boolean {
        return items.every(i => arr.includes(i));
    }
}

/**
 * Represents custom properties to
 * be attached during creation.
 * @since v0.0.0
 */
type Custom = { [x: string]: any };
/**
 * Represents an axis.
 * 
 * Axis Map
 * 
 * --------
 * 
 * "x", 0 - x-axis
 * 
 * "y", 1 - y-axis
 * @since v0.0.0
 */
type Axis = "x" | "y" | 0 | 1;
/**
 * A simple direction.
 * 
 * 0 = x
 * 
 * 1 = y
 * @since v0.0.0
 */
type Dir = 0 | 1;
/**
 * A handle for an event.
 * 
 * Takes one argument, the event.
 * @since v0.0.0
 */
type EventHandle<E extends Event = Event> = (e: E) => void;
/**
 * An event from `HTMLElementEventMap`.
 * @see {@link HTMLElementEventMap}
 * @since v0.0.0
 */
type EventType = Key<HTMLElementEventMap>;
/**
 * The base to all callbacks, such as the ones used in `Array.prototype.forEach` and `Array.prototype.filter`.
 * 
 * The type T represents the value/array type. The type R represents the return type.
 * @since v1.0.8
 */
type CallbackBase<T, R> = (value: T, index: number, array: T[]) => R;
/**
 * The `void` callback used in methods such as `Array.prototype.forEach`.
 * @since v0.0.0
 */
type Callback<T> = CallbackBase<T, void>;
/**
 * The common `Entity` callback.
 * @since v1.0.8
 */
type CallbackEntity = Callback<Entity>;
/**
 * The `unknown` callback used in methods such as `Array.prototype.filter`.
 * @since v1.0.8
 */
type Predicate<T> = CallbackBase<T, unknown>;
/**
 * The common `Entity` predicate.
 * @since v1.0.8
 */
type PredicateEntity = Predicate<Entity>;
/**
 * The predicate used in `Array.protoype.find`.
 * @since v1.0.15
 */
type FindPredicate<T> = (value: T, index: number, obj: T[]) => value is T;
type FindPredicateEntity = FindPredicate<Entity>;
/**
 * An event in the `PhantomEventMap`.
 * @see {@link PhantomEventMap}
 * @since v0.0.0
 */
type PhantomEventType = Key<PhantomEventMap>;
/**
 * A handler for a Phantom Event.
 * 
 * Takes one argument, the event.
 * @since v0.0.0
 */
type PhantomEventHandle<E extends PhantomEvent = PhantomEvent> = (e: E) => void;
/**
 * An audio MIME type. With or without the `audio/` prepension.
 * @since v0.0.0
 * @deprecated Since v1.0.4. No longer supported.
 */
type AudioMIME = "audio/wav" | "audio/mpeg" | "audio/mp4" | "audio/webm" | "audio/ogg" | "audio/aac" | "audio/aacp" | "audio/x-caf" | "audio/flac" |
                "wav" | "mpeg" | "mp4" | "webm" | "ogg" | "aac" | "aacp" | "x-caf" | "flac";
/**
 * A handle for collisions between entities.
 * 
 * Takes one argument, the colliding object.
 * @since v0.0.0
 */
type CollisionHandle = (o: Entity) => void;
/**
 * A shorthand for `MapIterator`.
 * @see {@link MapIterator}
 * @since v0.0.0
 */
type Iter<T> = MapIterator<T>;
/**
 * An element in the `PhantomCompMap`.
 * @see {@link PhantomCompMap}
 * @since v0.0.0
 */
type PhantomCompType = Key<PhantomCompMap>;
/**
 * An element in the `PhantomSceneCompMap`.
 * @see {@link PhantomSceneCompMap}
 * @since v0.0.0
 */
type PhantomSceneCompType = Key<PhantomSceneCompMap>;
/**
 * A factory for creating component records.
 * @since v0.0.0
 */
type CompRecord<A, B, C> = Record<string, new (ent: A, opts: B) => C>;
/**
 * An element from the `GeomMap`.
 * @see {@link GeomMap}
 * @since v0.0.0
 */
type GeomType = Key<GeomMap>;
/**
 * A keyof T.
 * @since v0.0.0
 */
type Key<T> = keyof T;
type Frame = Img | undefined;
type Frames = Img[];
/**
 * The movement allowed for an entity.
 * 
 * A move mode of `fixed` will not allow any movement.
 * 
 * A move mode of `move` will alow all movement.
 * @since v1.0.15
 */
type MoveMode = "fixed" | "move";
type Constructor<T> = new (...args: any[]) => T;
type AbstractConstructor<T> = abstract new (...args: any[]) => T;
/**
 * The color (or other pattern) to fill with for the canvas.
 * @deprecated Since v3.0.0.
 */
type FillStyle = string | CanvasGradient | CanvasPattern;
/**
 * Introduced as part of v3.0.0.
 * 
 * Global Fill Style, extension of the previous (now deprecated `FillStyle`).
 * @since v3.0.0
 */
type GFill = FillStyle | Color;
type Pair<A, B> = [A, B];
type PCExecCDPair = Pair<Function, Cooldown>;
type Real<T> = Exclude<T, null | undefined>;
type Nullish<T> = T | null | undefined;
interface Equals<T = unknown> {
    equals: (obj: T) => boolean;
}
interface CompareTo<T = unknown> {
    compareTo: (obj: T) => number;
}
export type RBool<T extends boolean, A, B> = T extends true ? A : B;
/**
 * A simple, no-exec function shorthand.
 * @since v0.0.0
 */
const NoFunc: Function = (() => {});

/**
 * A simplified class for creating errors.
 * @since v1.0.5
 */
class ErrRoot extends Error {
    constructor(name: string, msg: string) {
        super(msg);
        this.name = name;
    }
}
/**
 * Thrown when `CanvasRenderingContext2D` cannot be gotten.
 * @since v0.0.0
 */
class NoContextError extends ErrRoot {
    constructor() {
        super("NoContextError", "Cannot get context 2D.");
    }
}
/**
 * Thrown when the `Scene` constructor does not receive an `HTMLCanvasElement` or `HTMLElement`.
 * @since v0.0.0
 * @example
 * ```
 * const el = document.getElementById("not-exists")
 * const scene = new Scene({ canvas: el }); // cannot convert undefined to HTMLCanvasElement
 * ```
 */
class NoCanvasError extends ErrRoot {
    constructor() {
        super("NoCanvasError", "Did not receive HTMLCanvasElement or HTMLElement in scene.");
    }
}
/**
 * Thrown when attempting to run a process while it's running.
 * @since v0.0.0
 * @example
 * ```
 * const rt = new Runtime();
 * rt.start(() => {}); // started process
 * rt.start(() => {}); // process already started
 * ```
 */
class ExistingProcessError extends ErrRoot {
    constructor() {
        super("ExistingProcessError", "A process already exists, cannot create new process.");
    }
}
/**
 * Thrown when attempting to stop a process that does not exist.
 * @since v0.0.0
 * @example
 * ```
 * const rt = new Runtime();
 * rt.stop(); // no process has been started
 * ```
 */
class NoProcessError extends ErrRoot {
    constructor() {
        super("NoProcessError", "A process does not exist.");
    }
}
/**
 * Thrown by trying to use a component that's already in use.
 * @since v0.0.0
 * @example
 * ```
 * const ent = new Entity({});
 * ent.use("health"); // use HealthComp
 * ent.use("health"); // cannot use again
 * ```
 */
class AlreadyUsingError extends ErrRoot {
    constructor() {
        super("AlreadyUsingError", "Already using this component, cannot use again.");
    }
}
/**
 * Thrown when a component requires a reference to the scene, but there is none.
 * 
 * Only thrown during `Comp.protoype.update`.
 * @since v0.0.0
 * @example
 * ```
 * const canvas = document.getElementById("canvas");
 * const scene = new Scene({ canvas });
 * const ent = new Entity({});
 * ent.use("sprite", { frames: ["frame0.jpg"] }); // no scene property
 * scene.add(ent);
 * scene.start(); // cannot render without scene
 * ```
 */
class NoSceneAvailableError extends ErrRoot {
    constructor() {
        super("NoSceneAvailableError", "A component requires a scene reference, but none was provided.");
    }
}
/**
 * Thrown when attempting to get a crucial value and failed.
 * 
 * Caused when an index exceeds the length of an array.
 * @since v0.0.0
 * @example
 * ```
 * const canvas = document.getElementById("canvas");
 * const scene = new Scene({ canvas });
 * const ent = new Entity({});
 * ent.use("sprite", { scene: canvas }); // no frames property (frames[0] is undefined)
 * scene.add(ent);
 * scene.start(); // throws error on first tick of ent
 * ```
 */
class OutOfBoundsError extends ErrRoot {
    constructor() {
        super("OutOfBoundsError", "Index exceeds length; could not get crucial value.");
    }
}
/**
 * Thrown when `Color` receives a hexadecimal value that is not a critical length.
 * @example
 * ```
 * // absurd example
 * // total length 10
 * // which is not a regular hex string
 * const color = Color.fromHex("#fffffffff");
 * ```
 */
class UnexpectedHexLengthError extends ErrRoot {
    constructor(hex: string) {
        super("UnexpectedHexLengthError", `Hex string '${hex}' has unexpected length of '${hex.length}'.`);
    }
}
class __RootBadGridError extends ErrRoot {
    constructor(name: string) {
        super("BadGridRangeError", `Value of gridTemplate${name} must be a positive number when display is grid.`);
    }
}
class BadGridColumnRangeError extends __RootBadGridError {
    constructor() {
        super("Columns");
    }
}
class BadGridRowsRangeError extends __RootBadGridError {
    constructor() {
        super("Rows");
    }
}
class NotUsingRequiredCompError extends ErrRoot {
    constructor(inName: keyof PhantomCompMap) {
        super("NotUsingRequiredCompError", `Missing depedent component '${inName}'.`);
    }
}
class MissingStopsError extends ErrRoot {
    constructor(max: number) {
        super("MissingStopsError", `Missing stops in stops or alpha stops (max length received '${max}').`);
    }
}
class InvalidStackLengthError extends ErrRoot {
    constructor() {
        super("InvalidStackLengthError", "Stack length is less or equal 0. Expected stack length for PCG.");
    }
}

/**
 * A storage for items.
 * @since v0.0.0
 * @deprecated Since v3.0.0.
 */
class Store<TI, TO> {
    store: Map<TI, TO>;
    constructor() {
        this.store = new Map();
    }
    /**
     * Retrieves an entry.
     * @param key The key to get.
     * @returns The entry (or nothing).
     * @since v0.0.0
     */
    get(key: TI): TO | undefined {
        return this.store.get(key);
    }
    /**
     * Sets an entry.
     * @param key The key to set.
     * @param value The value of the new entry.
     * @since v0.0.0
     */
    set(key: TI, value: TO) {
        this.store.set(key, value);
    }
    /**
     * Returns whether this store contains an item.
     * @param key The key to get.
     * @returns If this item is contained.
     * @since v0.0.0
     */
    has(key: TI): boolean {
        return this.store.has(key);
    }
    /**
     * Removes an entry from this storage.
     * @param key The key to delete.
     * @returns If the key was deleted.
     * @since v0.0.0
     */
    del(key: TI): boolean {
        return this.store.delete(key);
    }
    /**
     * Returns an iterator for this keys.
     * @returns The iterator.
     * @since v0.0.0
     */
    keys(): Iter<TI> {
        return this.store.keys();
    }
    /**
     * Returns an iterator for this values.
     * @returns The iterator.
     * @since v0.0.0
     */
    values(): Iter<TO> {
        return this.store.values();
    }
    /**
     * Returns an iterator for this entries.
     * @returns The iterator.
     * @since v0.0.0
     */
    items(): Iter<[TI, TO]> {
        return this.store.entries();
    }
}
/**
 * A metaphorical "box" of items.
 * 
 * Useful for array-based classes.
 * @since v1.0.8
 * @deprecated Since v3.0.0. Replaced with arrays.
 */
class ItemBox<T> {
    stuff: T[];
    constructor() {
        this.stuff = [];
    }
    add(...stuff: T[]) {
        ArrayUtil.add(this.stuff, ...stuff);
    }
    rm(...stuff: T[]) {
        ArrayUtil.rm(this.stuff, ...stuff);
    }
    rmx(then: Callback<T>, ...stuff: T[]) {
        ArrayUtil.rmx(this.stuff, then, ...stuff);
    }
    forEach(cb: Callback<T>) {
        this.stuff.forEach(cb);
    }
    has(...stuff: T[]): boolean {
        return ArrayUtil.has(this.stuff, ...stuff);
    }
    find(cb: FindPredicate<T>): T | undefined {
        return this.stuff.find(cb);
    }
    filter(cb: Predicate<T>): T[] {
        return this.stuff.filter(cb);
    }
    some(cb: Predicate<T>): boolean {
        return this.stuff.some(cb);
    }
}

/**
 * The general options for a `Entity`.
 * @since v0.0.0
 */
interface EntityOptions {
    /**
     * The handler for a collision.
     * @since v0.0.0
     */
    collide?: CollisionHandle;
    /**
     * The x-coordinate.
     * @since v0.0.0
     */
    x?: number;
    /**
     * The y-coordinate.
     * @since v0.0.0
     */
    y?: number;
    z?: number;
    /**
     * The rotation (in radians).
     * @since v0.0.0
     */
    rot?: number;
    /**
     * The width.
     * @since v0.0.0
     */
    width?: number;
    /**
     * The height.
     * @since v0.0.0
     */
    height?: number;
    /**
     * Custom properties.
     * @since v0.0.0
     */
    custom?: Custom;
    /**
     * An update to be ran during this update.
     * @since v0.0.0
     */
    upd?: Function;
    /**
     * The display color.
     * 
     * Changed to `GFill` in v3.0.0.
     * @since v0.0.0
     */
    color?: GFill;
    /**
     * The outline (stroke) color.
     * 
     * Changed to `GFill` in v3.0.0.
     * @since v2.2.18
     */
    colorsk?: GFill;
    /**
     * The stroked line width.
     * @since v3.4.0.
     */
    sksize?: number;
    /**
     * The movement mode.
     * @since v1.0.4
     */
    moveMode?: MoveMode;
    /**
     * If legacy collisions should be used.
     * @since v2.2.0
     */
    legCol?: boolean;
    /**
     * A custom rendering function to be used.
     * @since v2.2.9
     */
    render?: Function;
    geom?: keyof typeof Geom4Map;
}
interface ExpiringEntityOptions extends EntityOptions {
    expr: number;
    scene: Scene;
}
/**
 * The options for a `StaticObject`.
 * @since v0.0.0
 */
interface StaticObjectOptions extends EntityOptions {
    /**
     * The display shape.
     * @since v0.0.0
     */
    shape: GeomType;
}
/**
 * The options for a `PhysicsObject`.
 * @since v0.0.0
 */
interface PhysicsObjectOptions extends EntityOptions {
    /**
     * The strength of gravity.
     * @since v0.0.0
     */
    strength: number;
}
/**
 * Requires extent values for left, right, top and bottom.
 * @since v0.0.0
 */
interface Extent {
    /**
     * The min x value.
     * @since v0.0.0
     */
    extLeft: number;
    /**
     * The max x value.
     * @since v0.0.0
     */
    extRight: number;
    /**
     * The max y value.
     * @since v0.0.0
     */
    extBtm: number;
    /**
     * The min y value.
     * @since v0.0.0
     */
    extTop: number;
}
/**
 * The options for a `MovingObject`.
 * @since v0.0.0
 */
interface MovingObjectOptions extends EntityOptions, Extent {
    /**
     * The direction to start in. (for x)
     * @since v0.0.0
     */
    dirX: Dir;
    /**
     * The direction to start in. (for y)
     * @since v0.0.0
     */
    dirY: Dir;
    /**
     * If this should bounce on the event of the extent being reached.
     * @since v0.0.0
     */
    bouncy: boolean;
    /**
     * The movement speed.
     * @since v0.0.0
     */
    spd: number;
}
/**
 * The options for a `BulletObject`.
 * @since v0.0.0
 */
interface BulletObjectOptions extends EntityOptions, Extent {
    /**
     * The movement speed.
     * @since v0.0.0
     */
    spd: number;
    rot: number;
    /**
     * A reference to the `Scene`.
     * @since v0.0.0
     */
    scene: Scene;
    onDest?: PhantomEventHandle;
    tol?: number;
    /**
     * The rate of decay (to simulate a bullet's loss of speed over time).
     * 
     * A decay rate of 0 would never decay.
     * @since v1.0.27
     */
    decay?: number;
}
/**
 * Base scene options.
 * 
 * Introduced with the `sqr` option on newer Scenes (>=v3.6.0).
 */
interface __BaseSceneOptions {
    /**
     * The actual canvas.
     * 
     * Or, the element id (>=v1.0.5).
     * @since v0.0.0
     */
    canvas: HTMLCanvasElement | HTMLElement | string | null;
    /**
     * A border to be applied.
     * 
     * It's good practice to add a border to prevent canvas collapse on load.
     * @since v1.0.20
     */
    border?: CSSStyleDeclaration["border"];
    fit?: FittingMode;
}
/**
 * The options for a `Scene`.
 * @since v0.0.0
 */
interface SceneOptions extends __BaseSceneOptions {
    /**
     * The px width.
     * @since v0.0.0
     */
    w?: number;
    /**
     * The px height.
     * @since v0.0.0
     */
    h?: number;
    /**
     * The display width.
     * @since v0.0.0
     * @deprecated Use `w` and `h` instead.
     */
    cssW?: string;
    /**
     * The display height.
     * @since v0.0.0
     * @deprecated Use `w` and `h` instead.
     */
    cssH?: string;
}
interface SquareSceneOptions extends __BaseSceneOptions {
    /**
     * The width and height size of the scene.
     * @since v3.6.0
     */
    sqr?: number;
}
interface WallObjectOptions extends EntityOptions {}
/**
 * Synthetic events.
 * @since v0.0.0
 */
interface PhantomEventMap {
    /**
     * The `PhantomAliveEvent`.
     * @see {@link PhantomAliveEvent}
     * @since v0.0.0
     */
    alive: PhantomAliveEvent;
    /**
     * The `PhantomAddedEvent`.
     * @see {@link PhantomAddedEvent}
     * @since v0.0.0
     */
    added: PhantomAddedEvent;
    /**
     * The `PhantomRemovedEvent`.
     * @see {@link PhantomRemovedEvent}
     * @since v0.0.0
     */
    removed: PhantomRemovedEvent;
    /**
     * The `HealthComp`'s `HurtEvent`.
     * @see {@link PhantomHealthCompHurtEvent}
     * @since v0.0.0
     */
    hurt: PhantomHealthCompHurtEvent;
    /**
     * The `HealthComp`'s `DieEvent`.
     * @see {@link PhantomHealthCompDieEvent}
     * @since v0.0.0
     */
    die: PhantomHealthCompDieEvent;
    /**
     * The `HealthComp`'s `HealEvent`.
     * @see {@link PhantomHealthCompHealEvent}
     * @since v0.0.0
     */
    heal: PhantomHealthCompHealEvent;
    /**
     * The `DestroyedEvent`.
     * @see {@link PhantomDestroyedEvent}
     * @since v1.0.21
     */
    destroyed: PhantomDestroyedEvent;
}
/**
 * The options for a `Save`.
 * @since v0.0.0
 */
interface SaveOptions {
    /**
     * The filename.
     * @since v0.0.0
     */
    file: string;
    /**
     * The MIME type.
     * @since v0.0.0
     */
    mime: string;
    /**
     * The file extension.
     * @since v0.0.0
     */
    ext: string;
}
/**
 * The options for a `Sound`.
 * @since v0.0.0
 */
interface SoundOptions {
    /**
     * The source of the sound.
     * @since v0.0.0
     */
    src: string;
}
/**
 * The older options for `Sound`.
 * @since v1.0.4
 */
interface SoundOptionsDeprecated extends SoundOptions {
    /**
     * The MIME type of the sound.
     * @since v0.0.0
     * @deprecated Since v1.0.4. No longer supported.
     */
    mime: AudioMIME;
}
/**
 * The options for a `Character`.
 * @since v0.0.0
 */
interface CharacterOptions extends PhysicsObjectOptions {}
/**
 * The options for a `PlayableCharacter`.
 * @since v0.0.0
 */
interface PlayableCharacterOptions extends CharacterOptions {
    /**
     * The keybinds.
     * @since v0.0.0
     */
    binds?: Store<KeyCode, Function>;
}
/**
 * The options for a `Raycast`.
 * @since v0.0.0
 */
interface RaycastOptions {
    /**
     * The origin position of the ray.
     * @since v0.0.0
     */
    origin: Vector;
    /**
     * The angle to travel at.
     * @since v0.0.0
     */
    angle: number;
    /**
     * The maximum distance the ray can travel.
     * @since v0.0.0
     */
    dist: number;
    /**
     * The `Scene`.
     * @since v0.0.0
     */
    scene: Scene;
    ign?: Constructor<unknown>[];
}
interface NoHitSelfRaycastOptions extends RaycastOptions {
    self: Entity;
}
/**
 * The map for `Comp`.
 * @since v0.0.0
 */
interface PhantomCompMap {
    /**
     * The `HealthComp`.
     * @see {@link HealthComp}
     * @since v0.0.0
     */
    health: HealthComp;
    /**
     * The `InvComp`.
     * @see {@link InvComp}
     * @since v0.0.0
     */
    inv: InvComp;
    /**
     * The `SpriteComp`.
     * @see {@link SpriteComp}
     * @since v0.0.0
     */
    sprite: SpriteComp;
    /**
     * The `PointAtComp`.
     * @see {@link PointAtComp}
     * @since v1.0.17
     */
    pointat: PointAtComp;
    /**
     * The `PointAtMouseComp`.
     * @see {@link PointAtMouseComp}
     * @since v1.0.17
     */
    pointatmouse: PointAtMouseComp;
    /**
     * The `EnhancedPhysicsComp`.
     * @see {@link EnhancedPhysicsComp}
     * @since v1.0.23
     */
    enhancedphys: EnhancedPhysicsComp;
    /**
     * The `GravityComp`.
     * @see {@link GravityComp}
     * @since v1.0.28
     */
    grav: GravityComp;
    arcmoveorbit: ArcMoveOrbitComp;
    arcmovesling: ArcMoveSlingComp;
    planetgrav: PlanetGravComp;
}
/**
 * The map for `SceneComp`.
 * @since v0.0.0
 */
interface PhantomSceneCompMap {
    /**
     * The `SceneTilesComp`.
     * @see {@link SceneTilesComp}
     * @since v0.0.0
     */
    tiles: SceneTilesComp;
}
/**
 * The options for a `Comp`.
 * @since v0.0.0
 */
interface CompOptions {}
interface CompUseScene {
    scene?: Scene;
}
/**
 * The options for a `HealthComp`.
 * @since v0.0.0
 */
interface HealthCompOptions extends CompOptions {
    /**
     * The health points.
     * @since v0.0.0
     */
    hp?: number;
    /**
     * The maximum health points.
     * @since v0.0.0
     */
    mhp?: number;
    /**
     * A handle for the hurt event.
     * 
     * Default to consuming the `PhantomHealthCompHurtEvent`.
     * @since v0.0.0
     */
    onHurt?: PhantomEventHandle<PhantomHealthCompHurtEvent>;
    /**
     * A handle for the die event.
     * 
     * Default to consuming the `PhantomHealthCompDieEvent`.
     * @since v0.0.0
     */
    onDie?: PhantomEventHandle<PhantomHealthCompDieEvent>;
    /**
     * A handle for the heal event.
     * 
     * Default to consuming the `PhantomHealthCompHealEvent`.
     * @since v0.0.0
     */
    onHeal?: PhantomEventHandle<PhantomHealthCompHealEvent>;
}
/**
 * The options for a `InvComp`.
 * @since v0.0.0
 */
interface InvCompOptions extends CompOptions {
    /**
     * The max size of the inv.
     * @since v0.0.0
     */
    size?: number;
}
interface SpriteCompOptions extends CompOptions, CompUseScene {
    frames?: string[];
}
interface PointAtCompBaseOptions extends CompOptions, CompUseScene {}
interface PointAtCompOptions extends PointAtCompBaseOptions {
    point?: Entity;
}
interface PointAtMouseCompOptions extends PointAtCompBaseOptions {}
interface EnhancedPhysicsOptions extends CompOptions, CompUseScene {
    vx?: number;
    vy?: number;
    ax?: number;
    ay?: number;
    fric?: number;
}
interface GravityCompOptions extends CompOptions {
    strength?: number;
    gspd?: number;
}
interface ArcMoveOptions extends CompOptions {}
interface ArcMoveOrbitOptions extends ArcMoveOptions {
    origin?: Entity | Vector;
    spd?: number;
    angle?: number;
    rad?: number;
}
interface ArcMoveSlingOptions extends ArcMoveOptions {
    strength?: number;
}
interface EntityVisionOptions extends CompOptions {
    scene?: Scene;
    len?: number;
    clrrt?: number;
}
/**
 * The options for a `SceneComp`.
 * @since v0.0.0
 */
interface SceneCompOptions {}
/**
 * The options for a `SceneTilesComp`.
 * @since v0.0.0
 */
interface SceneTilesCompOptions extends SceneCompOptions {
    /**
     * The size (WxH) of the tile.
     * @since v0.0.0
     */
    size?: number;
    /**
     * The nth tile's color.
     * @since v0.0.0
     */
    nth?: { [x: number]: string };
}
/**
 * The map for `Geom`.
 * @since v0.0.0
 */
interface GeomMap {
    /**
     * The basic `Geom`.
     * @see {@link Geom}
     * @since v0.0.0
     */
    geom: Geom;
    /**
     * The `GeomRect`.
     * @see {@link GeomRect}
     * @since v0.0.0
     */
    rect: GeomRect;
    /**
     * The `GeomCircle`.
     * @see {@link GeomCircle}
     * @since v0.0.0
     */
    circle: GeomCircle;
}
/**
 * The synthetic event class.
 * @since v0.0.0
 */
class PhantomEvent {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
}
/**
 * Fired when this first constructs.
 * @since v0.0.0
 */
class PhantomAliveEvent extends PhantomEvent { constructor() { super("alive"); } }
/**
 * Fired when this ent is added to the scene.
 * @since v0.0.0
 */
class PhantomAddedEvent extends PhantomEvent { constructor() { super("added"); } }
/**
 * Fired when this ent is removed from the scene.
 * @since v0.0.0
 */
class PhantomRemovedEvent extends PhantomEvent { constructor() { super("removed"); } }
/**
 * Fired when this ent takes damage.
 * @since v0.0.0
 */
class PhantomHealthCompHurtEvent extends PhantomEvent { dmg: number; constructor(dmg: number) { super("hurt"); this.dmg = dmg; } }
/**
 * Fired when this ent dies.
 * @since v0.0.0
 */
class PhantomHealthCompDieEvent extends PhantomEvent { constructor() { super("die"); } }
/**
 * Fired when this ent heals.
 * @since v0.0.0
 */
class PhantomHealthCompHealEvent extends PhantomEvent { hp: number; constructor(hp: number) { super("heal"); this.hp = hp; } }
class PhantomDestroyedEvent extends PhantomEvent { constructor() { super("destroyed"); } }
/**
 * The component class.
 * @since v0.0.0
 */
class Comp {
    ent: Entity;
    constructor(ent: Entity) {
        this.ent = ent;
    }
    /**
     * Consumes an event.
     * @param k The event type.
     * @param e The event.
     * @since v0.0.0
     */
    consume(k: PhantomEventType, e: PhantomEvent) {
        this.ent.consume(k, e);
    }
    /**
     * The updater for this component.
     * 
     * Called during `update`.
     * @since v0.0.0
     */
    upd() {}
}
/**
 * A simple health component.
 * @since v0.0.0
 */
class HealthComp extends Comp {
    hp: number; mhp?: number;
    onHurt?: PhantomEventHandle<PhantomHealthCompHurtEvent>;
    onDie?: PhantomEventHandle<PhantomHealthCompDieEvent>;
    onHeal?: PhantomEventHandle<PhantomHealthCompHealEvent>;
    constructor(ent: Entity, opts: HealthCompOptions) {
        super(ent);
        this.hp = opts.hp ?? 0;
        this.mhp = opts.mhp;
        this.onHurt = opts.onHurt;
        this.onDie = opts.onDie;
        this.onHeal = opts.onHeal;
    }
    /**
     * Hurts this entity.
     * @param dmg The damage to receive.
     * @since v0.0.0
     */
    hurt(dmg: number) {
        this.hp -= dmg;
        this.#consume(this.onHurt as any, "hurt", new PhantomHealthCompHurtEvent(dmg));
        if(this.hp <= 0) this.die();
    }
    /**
     * Kills this entity.
     * @since v0.0.0
     */
    die() {
        this.#consume(this.onDie, "die", new PhantomHealthCompDieEvent());
    }
    /**
     * Heals this entity.
     * @param hp The health to heal.
     * @since v0.0.0
     */
    heal(hp: number) {
        this.hp += hp;
        if(this.mhp) this.hp = Math.min(this.hp, this.mhp);
        this.#consume(this.onHeal as any, "heal", new PhantomHealthCompHealEvent(hp));
    }
    /**
     * If the handle exists, use the handle.
     * 
     * Else, consume the event.
     * @param fn The handle.
     * @param k The event type.
     * @param e The event.
     * @since v0.0.0
     */
    #consume(fn: PhantomEventHandle | undefined, k: PhantomEventType, e: PhantomEvent) {
        if(fn) fn(e);
        else this.consume(k, e);
    }
}
/**
 * A simple inventory system.
 * @since v0.0.0
 */
class InvComp extends Comp {
    size?: number;
    inv: any[];
    constructor(ent: Entity, opts: InvCompOptions) {
        super(ent);
        this.size = opts.size;
        this.inv = [];
    }
    /**
     * Adds new items.
     * @param items The items to add.
     * @since v0.0.0
     */
    add(...items: any[]) {
        ArrayUtil.add(this.inv, ...items);
        if(this.size && this.inv.length > this.size) this.inv.length = this.size;
    }
    /**
     * Removes items.
     * @param items The items to remove.
     * @since v0.0.0
     */
    rm(...items: any[]) {
        ArrayUtil.rm(this.inv, ...items);
    }
    /**
     * Tests if this inventory contains the items passed.
     * @param items The items to check.
     * @returns If it contains all the items.
     * @since v0.0.0
     */
    has(...items: any[]): boolean {
        return ArrayUtil.has(this.inv, ...items);
    }
    /**
     * Returns the index of an item.
     * @param i The item.
     * @returns The index.
     * @since v0.0.0
     */
    idxOf(i: any): number {
        return this.inv.indexOf(i);
    }
    /**
     * Returns the length of the inventory.
     * @returns The length.
     * @since v0.0.0
     */
    len(): number {
        return this.inv.length;
    }
    /**
     * Returns an item at the index.
     * @param i The index.
     * @returns The item.
     * @since v0.0.0
     */
    at(i: number): any {
        return this.inv[i];
    }
}
/**
 * A displayable sprite, packages multiple image frames to use.
 * @since v0.0.0
 */
class SpriteComp extends Comp {
    frames: Frames;
    scene?: Scene;
    idx: number;
    constructor(ent: Entity, opts: SpriteCompOptions) {
        super(ent);
        this.frames = (opts.frames ?? []).map(Img.from);
        this.scene = opts.scene;
        this.idx = 0;
    }
    frame(idx: number) {
        this.idx = idx;
    }
    at(idx: number): Frame {
        return this.frames[idx];
    }
    cur(): Frame {
        return this.at(this.idx);
    }
    add(...items: Frames) {
        ArrayUtil.add(this.frames, ...items);
    }
    rm(...items: Frames) {
        ArrayUtil.rm(this.frames, ...items);
    }
    upd() {
        if(!this.scene) throw new NoSceneAvailableError();
        const c = this.cur();
        if(!c) throw new OutOfBoundsError();
        this.scene.img(c, this.ent.x, this.ent.y, this.ent.width, this.ent.height);
    }
}
class PointAtCompBase extends Comp {
    scene?: Scene;
    constructor(ent: Entity, opts: PointAtCompBaseOptions) {
        super(ent);
        this.scene = opts.scene;
    }
}
class PointAtComp extends PointAtCompBase {
    point?: Entity;
    constructor(ent: Entity, opts: PointAtCompOptions) {
        super(ent, opts);
        this.point = opts.point;
    }
    link(ent: Entity) {
        this.point = ent;
    }
    unlink() {
        this.point = undefined;
    }
    upd() {
        if(!this.scene) throw new NoSceneAvailableError();
        if(!this.point) return console.warn("No linked entity! Please add a link.");
        this.ent.setRot(this.scene.rotBtwn(this.ent, this.point));
    }
}
class PointAtMouseComp extends PointAtCompBase {
    constructor(ent: Entity, opts: PointAtMouseCompOptions) {
        super(ent, opts);
    }
    upd() {
        if(!this.scene) throw new NoSceneAvailableError();
        this.ent.setRot(this.scene.rotToMouse(this.ent));
    }
}
class EnhancedPhysicsComp extends Comp {
    scene?: Scene;
    vx: number; vy: number;
    ax: number; ay: number;
    fric: number;
    constructor(ent: Entity, opts: EnhancedPhysicsOptions) {
        super(ent);
        this.scene = opts.scene;
        // represent inital velocity and acceleration
        // recommended to remain at 0
        this.vx = opts.vx ?? 0;
        this.vy = opts.vy ?? 0;
        this.ax = opts.ax ?? 0;
        this.ay = opts.ay ?? 0;
        this.fric = opts.fric ?? 0.95;
    }
    addForce(fx: number, fy: number) {
        this.ax += fx;
        this.ay += fy;
    }
    addForceX(fx: number) {
        this.addForce(fx, 0);
    }
    addForceY(fy: number) {
        this.addForce(0, fy);
    }
    upd() {
        if(!this.scene) throw new NoSceneAvailableError();
        // add accl
        this.vx += this.ax;
        this.vy += this.ay;
        // dampen velocity with friction
        this.vx *= this.fric;
        this.vy *= this.fric;
        // add vel to pos
        this.ent.x += this.vx;
        this.ent.y += this.vy;
        // clear accl
        this.ax = 0;
        this.ay = 0;
    }
    /**
     * Applies a smart "push" to this physics component.
     * 
     * When the value of `this.vx + forceX` has a sign of 1, applies the force. (same for y channel)
     * 
     * When the value of `this.vx` has a sign of 1, makes the new velocity 0. (same for y channel)
     * 
     * Otherwise, when the value of `this.vx` has a sign of -1, applies the *backwards* force. (same for y channel)
     * @param forceX The amount of force to be applied on the x axis.
     * @param forceY The amount of force to be applied on the y axis.
     */
    push(forceX: number, forceY: number) {
        const app = (channel: "x" | "y", force: number) => {
            const v = this[`v${channel}`];
            const af = this[`addForce${channel.toUpperCase() as "X" | "Y"}`];
            if(Math.sign(v + force) == 1) {
                af(force);
            } else if(Math.sign(v) == 1) {
                this[`v${channel}`] = 0;
            } else if(Math.sign(v) == -1) {
                af(-force);
            }
        }
        app("x", forceX);
        app("y", forceY);
    }
    /**
     * Applies a smart "push" to this physics component.
     * 
     * When the value of `this.vx + forceX` has a sign of 1, applies the force.
     * 
     * When the value of `this.vx` has a sign of 1, makes the new velocity 0.
     * 
     * Otherwise, when the value of `this.vx` has a sign of -1, applies the *backwards* force.
     * @param force The amount of force to be applied on the x axis.
     */
    pushX(force: number) {
        this.push(force, 0);
    }
    /**
     * Applies a smart "push" to this physics component.
     * 
     * When the value of `this.vy + forceY` has a sign of 1, applies the force.
     * 
     * When the value of `this.vy` has a sign of 1, makes the new velocity 0.
     * 
     * Otherwise, when the value of `this.vy` has a sign of -1, applies the *backwards* force.
     * @param force The amount of force to be applied on the x axis.
     */
    pushY(force: number) {
        this.push(0, force);
    }
    fling(minAngle: number, maxAngle: number, velocity: number, lerpTime: number) {
        if(!this.scene) throw new NoSceneAvailableError();
        const dir = Angle.toVector(Angle.rad(random(minAngle, maxAngle)));
        dir.scale(random(-velocity, velocity+1));
        dir.add(this.ent.getPos());
        this.ent.lerp("pos", this.scene, dir, "once", lerpTime);
    }
}
class GravityComp extends Comp {
    strength: number;
    gspd: number;
    constructor(ent: Entity, opts: GravityCompOptions) {
        super(ent);
        this.strength = opts.strength ?? 0;
        this.gspd = opts.gspd ?? 0;
    }
    upd() {
        this.gspd += this.strength;
        const vec = Angle.toVector(Scene.config.get("gravdir") ?? Angle.rad(270));
        this.ent.x += vec.x * this.gspd;
        this.ent.y += vec.y * this.gspd;
    }
}
class ArcMoveOrbitComp extends Comp {
    origin: Entity | Vector;
    spd: number;
    angle: number;
    rad: number;
    constructor(ent: Entity, opts: ArcMoveOrbitOptions) {
        super(ent);
        this.origin = opts.origin ?? new Vector(0, 0);
        this.spd = opts.spd ?? 0;
        this.angle = opts.angle ?? 0;
        this.rad = opts.rad ?? 0;
    }
    upd() {
        // calculate angular velocity
        const ang = this.spd / this.rad;
        this.angle += ang;
        // update transform
        this.ent.x = this.origin.x + this.rad * Math.cos(this.angle);
        this.ent.y = this.origin.y + this.rad * Math.sin(this.angle);
    }
}
class ArcMoveSlingComp extends Comp {
    strength: number;
    vx: number;
    vy: number;
    constructor(ent: Entity, opts: ArcMoveSlingOptions) {
        super(ent);
        this.strength = opts.strength ?? 0;
        this.vx = 0;
        this.vy = 0;
    }
    launch(spd: number, angle: number) {
        this.vx = spd * Math.cos(angle);
        this.vy = spd * Math.sin(angle);
    }
    upd() {
        this.vy += this.strength;
        this.ent.x += this.vx;
        this.ent.y += this.vy;
    }
}
class EntityVisionComp extends Comp {
    scene: Scene;
    len: number;
    entList: Entity[];
    constructor(ent: Entity, opts: EntityVisionOptions) {
        super(ent);
        this.scene = opts.scene ?? shallow<Scene>();
        this.len = opts.len ?? 0;
        this.entList = [];
        if(opts.clrrt) setInterval(this.clear, opts.clrrt);
    }
    upd() {
        this.scene.items.forEach(i => {
            const c = (new Raycast({ scene: this.scene, origin: this.ent.getPos(), angle: this.ent.rot, dist: this.len })).cast();
            if(c && !this.entList.includes(c.obj)) this.entList.push(c.obj);
        });
    }
    clear() {
        this.entList = [];
    }
    get seesEnt() {
        return !!this.entList.length;
    }
    get sees() {
        return this.entList;
    }
}
interface PlanetGravCompOptions extends CompOptions {
    mass?: number;
    rad?: number;
    scene?: Scene;
    strength?: number;
    falloff?: number;
}
class PlanetGravComp extends Comp {
    static readonly Grav = 6.67 * (10 ** -11);
    mass: number;
    radius: number;
    scene: Scene;
    strength: number;
    /**
     * The maximum distance before gravity will not be applied (albeit, at high distances
     * gravity application will eventually reach practical 0).
     * 
     * This just prevents gravity from being applied (even tiny amounts) at a certain distance.
     * 
     * If the value is less than 0 (the default being -1), gravity will never stop being applied.
     */
    falloff: number;
    constructor(entity: Entity, opts: PlanetGravCompOptions) {
        super(entity);
        this.mass = opts.mass ?? 1;
        this.radius = opts.rad ?? 1;
        this.scene = opts.scene ?? shallow<Scene>();
        this.strength = opts.strength ?? 1;
        this.falloff = opts.falloff ?? -1;
    }
    dist(ent: Entity) {
        return this.radius + Vector.dist(this.ent.getPos(), ent.getPos());
    }
    /**
     * Calculates the gravitational force between this planetary object and
     * a target entity, using the inverse-square formula:
     * 
     * ```
     * Fg = G * M / r^2
     * ```
     * 
     * The radius used is this own radius plus the distance
     * between this and the target entity.
     * 
     * Note that the `grav` method does not scale the resulting
     * gravitational force with the `strength` property;
     * however, the resulting force IS scaled during update (`upd`).
     * @param ent The target entity.
     * @returns The resulting gravitational force.
     */
    grav(ent: Entity) {
        return (PlanetGravComp.Grav * this.mass) / (this.dist(ent) ** 2);
    }
    upd() {
        if(!this.scene) throw new NoSceneAvailableError();
        this.scene.filter(x => x.uses("enhancedphys")).forEach(x => {
            const dist = this.radius + Vector.dist(this.ent.getPos(), x.getPos());
            const v = Vector.sub(this.ent.getPos(), x.getPos());
            // prevent extreme forces
            // or divide by zero
            if(dist < 1 || (this.falloff >= 0 && dist >= this.falloff)) return;
            x.comp("enhancedphys").addForce(((v.x / dist) * this.grav(x)) * this.strength, ((v.y / dist) * this.grav(x)) * this.strength); 
        });
    }
}
/**
 * The record used to create components.
 * @since v0.0.0
 */
const PhantomCompRecord: CompRecord<Entity, CompOptions, Comp> = {
    health: HealthComp,
    inv: InvComp,
    sprite: SpriteComp,
    pointat: PointAtComp,
    pointatmouse: PointAtMouseComp,
    enhancedphys: EnhancedPhysicsComp,
    grav: GravityComp,
    arcmoveorbit: ArcMoveOrbitComp,
    arcmovesling: ArcMoveSlingComp,
    vis: EntityVisionComp,
    planetgrav: PlanetGravComp
};
/**
 * Maps components to their respective option interface.
 * @since v1.0.23
 */
interface PhantomCompOptionsMap {
    health: HealthCompOptions;
    inv: InvCompOptions;
    sprite: SpriteCompOptions;
    pointat: PointAtCompOptions;
    pointatmouse: PointAtMouseCompOptions;
    enhancedphys: EnhancedPhysicsOptions;
    grav: GravityCompOptions;
    arcmoveorbit: ArcMoveOrbitOptions;
    arcmovesling: ArcMoveSlingOptions;
    vis: EntityVisionOptions;
    planetgrav: PlanetGravCompOptions;
}
/**
 * The class used for creating components for the scene.
 * @since v0.0.0
 */
class SceneComp {
    scene: Scene;
    constructor(scene: Scene) {
        this.scene = scene;
    }
}
/**
 * A simple tile display for the scene.
 * @since v0.0.0
 */
class SceneTilesComp extends SceneComp {
    size: number;
    nth?: { [x: number]: string }
    constructor(scene: Scene, opts: SceneTilesCompOptions) {
        super(scene);
        this.size = opts.size ?? 0;
        this.nth = opts.nth;
    }
}
interface PhantomSceneCompOptionsMap {
    tiles: SceneTilesCompOptions;
}
/**
 * The record used to create scene components.
 * @since v0.0.0
 */
const PhantomSceneCompRecord: CompRecord<Scene, SceneCompOptions, SceneComp> = {
    tiles: SceneTilesComp
};
/**
 * A map of shorthands to browser keys.
 * @since v0.0.0
 */
const KeyCodeMap = {
    "a": "KeyA", "b": "KeyB", "c": "KeyC", "d": "KeyD", "e": "KeyE", "f": "KeyF",
    "g": "KeyG", "h": "KeyH", "i": "KeyI", "j": "KeyJ", "k": "KeyK", "l": "KeyL",
    "m": "KeyM", "n": "KeyN", "o": "KeyO", "p": "KeyP", "q": "KeyQ", "r": "KeyR",
    "s": "KeyS", "t": "KeyT", "u": "KeyU", "v": "KeyV", "w": "KeyW", "x": "KeyX",
    "y": "KeyY", "z": "KeyZ",
    "1": "Digit1", "2": "Digit2", "3": "Digit3", "4": "Digit4", "5": "Digit5",
    "6": "Digit6", "7": "Digit7", "8": "Digit8", "9": "Digit9",
    "shift": ["ShiftLeft", "ShiftRight"], "lshift": "ShiftLeft", "rshift": "ShiftRight",
    "ctrl": ["ControlLeft", "ControlRight"], "lctrl": "ControlLeft", "rctrl": "ControlRight",
    "alt": ["AltLeft", "AltRight"], "lalt": "AltLeft", "ralt": "AltRight",
    "f1": "F1", "f2": "F2", "f3": "F3", "f4": "F4", "f5": "F5", "f6": "F6", "f7": "F7",
    "f8": "F8", "f9": "F9", "f10": "F10", "f11": "F11", "f12": "F12",
    "esc": "Escape", "tab": "Tab", "back": "Backspace", "bkquote": "Backquote", "quote": "Quote",
    "comma": "Comma", "dot": "Period", "fslash": "Slash", "bslash": "Backslash",
    "caps": "CapsLock", "ctx": "ContextMenu", "meta": ["MetaLeft", "MetaRight"],
    "lmeta": "MetaLeft", "rmeta": "MetaRight", "ent": "Enter", "ins": "Insert",
    "del": "Delete", "home": "Home", "pgu": "PageUp", "pgd": "PageDown", "numlk": "NumLock",
    "end": "End", "pause": "Pause", "scrlk": "ScrollLock", "ndiv": "NumpadDivide",
    "nmult": "NumpadMultiply", "nsub": "NumpadSubtract", "nadd": "NumpadAdd",
    "nent": "NumpadEnter", "ndel": "NumpadDecimal",
    "n7": "Numpad7", "n8": "Numpad8", "n9": "Numpad9", "n4": "Numpad4", "n5": "Numpad5",
    "n6": "Numpad6", "n1": "Numpad1", "n2": "Numpad2", "n3": "Numpad3", "n0": "Numpad0",
    "space": "Space", "arw": ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"],
    "arwl": "ArrowLeft", "arwr": "ArrowRight", "arwu": "ArrowUp", "arwd": "ArrowDown"
};
/**
 * The reverse map of browser keys to shorthands.
 * @since v0.0.0
 */
const KeyCodeMapReverse: { [k: string]: string } = {};
for(const [k, v] of Object.entries(KeyCodeMap)) {
    if(Array.isArray(v)) continue;
    KeyCodeMapReverse[v] = k;
}
/**
 * A shorthand key.
 * @since v0.0.0
 */
type KeyCode = keyof typeof KeyCodeMap;
type EntityLerp = "pos" | "rot";
type XYAxis = "x" | "y";
interface Bound<T extends XYAxis = XYAxis> {
    min: number;
    max: number;
    axis: T;
}
interface BoundX extends Bound<"x"> {}
interface BoundY extends Bound<"y"> {}
interface Boundaries {
    bounds: Bound[];
    bound(boundary: Bound): void;
    unbound(boundary: Bound): void;
}
type ColorChannel = "r" | "g" | "b" | "a";
class Color {
    static invis = "rgba(0, 0, 0, 0)" as const;
    r: number;
    g: number;
    b: number;
    a: number;
    constructor();
    constructor(r: number, g: number, b: number);
    constructor(r: number, g: number, b: number, a: number);
    constructor(r?: number, g?: number, b?: number, a?: number) {
        this.r = r ?? 0;
        this.g = g ?? 0;
        this.b = b ?? 0;
        this.a = a ?? 255;
    }
    toHex() {
        return "#" + [this.r, this.g, this.b, this.a]
            .map(channel => channel.toString(16).padStart(2, "0"))
            .join("");
    }
    __rgb(pre: string, then: string) {
        return `rgb${pre}(${this.r}, ${this.g}, ${this.b}${then})`;
    }
    toRGB() {
        return this.__rgb("", "");
    }
    toRGBA() {
        return this.__rgb("a", `, ${this.a}`);
    }
    static from(value: Color | string) {
        if(objIs(value, Color)) {
            // then simply return the value
            return value;
        } else {
            // then we can return it from a hex string
            return Color.fromHex(value);
        }
    }
    static fromHex(hexString: string): Color {
        const hex = hexString.startsWith("#") ? hexString.slice(1) : hexString;
        if(![3, 4, 6, 8].includes(hex.length)) {
            throw new UnexpectedHexLengthError(hexString);
        }
        if (!/^[\da-f]+$/i.test(hex)) {
            throw new TypeError(`Hex string '${hexString}' contains non-hexadecimal characters.`);
        }
        const expanded = hex.length <= 4
            ? [...hex].map(channel => channel.repeat(2)).join("")
            : hex;
        const rgba = expanded.length == 6 ? `${expanded}FF` : expanded;
        return new Color(
            parseInt(rgba.slice(0, 2), 16),
            parseInt(rgba.slice(2, 4), 16),
            parseInt(rgba.slice(4, 6), 16),
            parseInt(rgba.slice(6, 8), 16)
        );
    }
    static __baseFromRGB(rgb: string, t3 = false) {
        if(!rgb.startsWith("rgb")) throw new TypeError(`Non-rgb string '${rgb}'`);
        const chunk = rgb.slice(rgb.indexOf("(") + 1, rgb.indexOf(")")).split(", ").map(s => s.trim());
        const b = new Color(Number(chunk[0]), Number(chunk[1]), Number(chunk[2]));
        if(t3) return b.with("a", Number(chunk[3]));
        return b;
    }
    static fromRGB(rgbString: string) {
        return Color.__baseFromRGB(rgbString);
    }
    static fromRGBA(rgbaString: string) {
        return Color.__baseFromRGB(rgbaString, true);
    }
    static lerp(a: Color | string, b: Color | string, time: number): Color;
    static lerp(a: Color | string, b: Color | string, time: number, roundChannels: boolean): Color;
    static lerp(a: Color | string, b: Color | string, time: number, rc?: boolean) {
        const cl = (channel: ColorChannel, c1: Color, c2: Color) => {
            // C1 + (C2 - C1) * t
            return c1[channel] + (c2[channel] - c1[channel]) * time;
        };
        // convert to colors
        const c1 = Color.from(a);
        const c2 = Color.from(b);
        const r = (c: number) => (rc ?? false) ? Math.round(c) : c;
        // run on each channel (r, g, b, a)
        return new Color(
            r(cl("r", c1, c2)),
            r(cl("g", c1, c2)),
            r(cl("b", c1, c2)),
            r(cl("a", c1, c2))
        );
    }
    with(channel: ColorChannel, newChannelValue: number) {
        const n = (c: ColorChannel) => channel == c ? newChannelValue : this[c];
        return new Color(n("r"), n("g"), n("b"), n("a"));
    }
    withAll(...channelPairs: [ColorChannel, number][]) {
        let c: Color = this;
        channelPairs.forEach(p => c = c.with(p[0], p[1]));
        return c;
    }
    /**
     * Rounds every channel to the nearest integer.
     */
    round() {
        this.r = Math.round(this.r);
        this.g = Math.round(this.g);
        this.b = Math.round(this.b);
        this.a = Math.round(this.a);
        return this;
    }
    /**
     * Returns the average of all 3 color channels.
     * @returns The average.
     */
    avg() {
        return (this.r + this.g + this.b) / 3;
    }
    /**
     * (ColorFx) Converts this
     * color to grayscale.
     * @returns This Color.
     */
    gray() {
        this.r = 0.2126 * this.r;
        this.g = 0.7152 * this.g;
        this.b = 0.0722 * this.b;
        return this;
    }
    /**
     * (ColorFx) Converts this
     * color to the inversion color.
     * @returns This Color.
     */
    invert() {
        this.r = 255 - this.r;
        this.g = 255 - this.g;
        this.b = 255 - this.b;
        return this;
    }
    sepia() {
        this.r = 0.393 * this.r + 0.769 * this.g + 0.189 * this.b;
        this.g = 0.349 * this.r + 0.686 * this.g + 0.168 * this.b;
        this.b = 0.272 * this.r + 0.534 * this.g + 0.131 * this.b;
        return this;
    }
    brighten(factor: number) {
        this.r += factor;
        this.g += factor;
        this.b += factor;
        return this;
    }
    contrast(factor: number) {
        this.r = factor * (this.r - 128) + 128;
        this.g = factor * (this.g - 128) + 128;
        this.b = factor * (this.b - 128) + 128;
        return this;
    }
    alpComp(other: Color) {
        const run = (c: ColorChannel) => (other.a * other[c]) + ((1 - other[c]) * this[c]);
        this.r = run("a");
        this.g = run("g");
        this.b = run("b");
        return this;
    }
    mult(other: Color) {
        this.r *= other.r;
        this.g *= other.g;
        this.b *= other.b;
        return this;
    }
    screen(other: Color) {
        const run = (c: ColorChannel) => 1 - ((1 - this[c]) * (1 - other[c]));
        this.r = run("r");
        this.g = run("g");
        this.b = run("b");
        return this;
    }
    add(other: Color) {
        this.r = Math.min(1, this.r + other.r);
        this.g = Math.min(1, this.g + other.g);
        this.b = Math.min(1, this.b + other.b);
        return this;
    }
}
/**
 * Phantom Style Sheets.
 * 
 * Introduced as part of Phantom 4.
 * @since v4.0.0
 */
interface PSS {
    /**
     * The DISPLAY width.
     * 
     * Does **NOT** affect the literal width.
     */
    width: number;
    /**
     * The DISPLAY height.
     * 
     * Does **NOT** affect the literal height.
     */
    height: number;
}
/**
 * PSS Declaration Source.
 * 
 * Used in `Entity`, among other places.
 * @since v4.0.0
 */
type PSSSrc = Partial<PSS>;
/**
 * The root class of all entities, providing base functionality.
 * @since v0.0.0
 */
class Entity implements Boundaries {
    static defaults: EntityDefaults;
    /**
     * Fired when this object collides with another.
     * @since v0.0.0
     */
    collide: CollisionHandle;
    /**
     * A special function that is called during `update`.
     * @since v0.0.0
     */
    upd: Function;
    /**
     * The x-coordinate.
     * @since v0.0.0
     */
    x: number;
    /**
     * The y-coordinate.
     * @since v0.0.0
     */
    y: number;
    z: number;
    /**
     * The rotation, in radians.
     * @since v0.0.0
     */
    rot: number;
    /**
     * The displayed width, in pixels.
     * @since v0.0.0
     */
    width: number;
    /**
     * The displayed height, in pixels.
     * @since v0.0.0
     */
    height: number;
    /**
     * The display color.
     * @since v0.0.0
     */
    color: GFill;
    /**
     * The outline (stroke) color.
     * @since v2.2.18
     */
    colorsk: GFill;
    /**
     * The stroke width.
     * @since v3.4.0
     */
    sksize: number;
    /**
     * The storage for listeners for events.
     * @since v0.0.0
     */
    evStore: Store<PhantomEventType, PhantomEventHandle[]>;
    comps: Store<PhantomCompType, Comp>;
    moveMode: MoveMode;
    evMng: PhantomEventManager;
    initState: SavedState;
    tags: TagList;
    child: Entity[];
    /**
     * Whether legacy collision is enabled.
     * 
     * Note: only runs collisions on other legacy objects.
     * @since v2.2.0
     * @default false
     */
    legCol: boolean;
    render: Function;
    bounds: Bound<XYAxis>[];
    ct: Custom;
    geom: keyof typeof Geom4Map;
    constructor();
    constructor(opts: EntityOptions);
    constructor(opts: ExpiringEntityOptions);
    constructor(opts?: EntityOptions | ExpiringEntityOptions) {
        this.collide = opts?.collide ?? ((o: Entity) => {});
        this.upd = opts?.upd ?? NoFunc;
        this.x = opts?.x ?? Entity.defaults.get("x") ?? 0;
        this.y = opts?.y ?? Entity.defaults.get("y") ?? 0;
        this.z = opts?.z ?? Entity.defaults.get("z") ?? 0;
        this.rot = opts?.rot ?? Entity.defaults.get("rot") ?? 0;
        this.width = opts?.width ?? Entity.defaults.get("width") ?? 0;
        this.height = opts?.height ?? Entity.defaults.get("height") ?? 0;
        this.evStore = new Store();
        this.color = opts?.color ?? Entity.defaults.get("color") ?? "#fff";
        this.colorsk = opts?.color ?? Entity.defaults.get("color") ?? Color.invis;
        this.ct = {};
        if(opts?.custom) for(const [k, v] of Object.entries(opts.custom)) {
            this.ct[k] = v;
        }
        this.comps = new Store();
        this.moveMode = opts?.moveMode ?? "move";
        this.evMng = new PhantomEventManager(this, this.evStore);
        this.tags = new TagList();
        this.initState = new SavedState(this, "The state this object was in, at the time of construction.");
        this.child = [];
        this.legCol = opts?.legCol ?? false;
        if(opts && "expr" in opts) {
            this.expire(opts.expr, opts.scene);
        }
        this.render = opts?.render ?? NoFunc;
        this.bounds = [];
        this.sksize = opts?.sksize ?? 0;
        this.geom = opts?.geom ?? "rect";
    }
    /**
     * Sets the position, based on a `Vector`.
     * @param vec The `Vector` position.
     * @since v0.0.0
     */
    setPos(vec: Vector): void;
    /**
     * Sets the position, based on x and y coordinates.
     * @param x The x-coord.
     * @param y The y-coord.
     * @since v0.0.0
     */
    setPos(x: number, y: number): void;
    setPos(x: number, y: number, z: number): void;
    setPos(x: number | Vector, y?: number, z?: number) {
        if(typeof x == "number" && typeof y == "number") {
            this.x = x;
            this.y = y;
            if(z) this.z = z;
        } else if(x instanceof Vector) {
            this.x = x.x;
            this.y = x.y;
        }
    }
    /**
     * Sets the rotation.
     * @param rad The new rotation.
     * @since v0.0.0
     */
    setRot(rad: number) {
        this.rot = rad;
    }
    /**
     * Sets the width.
     * @param w The new width.
     * @since v0.0.0
     */
    setWidth(w: number) {
        this.width = w;
    }
    /**
     * Sets the height.
     * @param h The new height.
     * @since v0.0.0
     */
    setHeight(h: number) {
        this.height = h;
    }
    /**
     * Returns a `Vector` object of the forward vector.
     * @returns {Vector} The forward vector.
     * @since v0.0.0
     */
    getFVec(): Vector {
        const dx = Math.cos(this.rot);
        const dy = Math.sin(this.rot);
        return new Vector(dx, dy);
    }
    /**
     * Moves a distance on an axis.
     * @param dist The distance to move.
     * @param axis The axis to move on.
     * @since v0.0.0
     */
    move(dist: number, axis: Axis) {
        if(this.moveMode == "fixed") return console.warn("Cannot move this entity, because it has a 'fixed' move mode.");
        if(axis == "x" || axis == 0) this.x += dist;
        else if(axis == "y" || axis == 1) this.y += dist;
    }
    /**
     * Moves a distance on the x-axis.
     * @param dist The distance to move.
     * @since v0.0.0
     */
    moveX(dist: number) {
        this.move(dist, "x");
    }
    /**
     * Moves a distance on the y-axis.
     * @param dist The distance to move.
     * @since v0.0.0
     */
    moveY(dist: number) {
        this.move(dist, "y");
    }
    /**
     * Clamps this position to a range.
     * @param min The min value.
     * @param max The max value.
     * @param axis The axis to clamp.
     * @since v0.0.0
     */
    clampPos(min: number, max: number, axis: Axis) {
        if(axis == "x" || axis == 0) this.x = Util.clamp(this.x, min, max);
        else if(axis == "y" || axis == 1) this.y = Util.clamp(this.y, min, max);
    }
    /**
     * Clamps this x position to a range.
     * @param min The min value.
     * @param max The max value.
     * @since v0.0.0
     */
    clampPosX(min: number, max: number) {
        this.clampPos(min, max, "x");
    }
    /**
     * Clamps this y position to a range.
     * @param min The min value.
     * @param max The max value.
     * @since v0.0.0
     */
    clampPosY(min: number, max: number) {
        this.clampPos(min, max, "y");
    }
    /**
     * Returns a `Vector` representing this position.
     * @returns {Vector} This position.
     * @since v0.0.0
     */
    getPos(): Vector {
        return new Vector(this.x, this.y, this.z);
    }
    /**
     * Returns the x-coordinate.
     * @returns {number} This x-coordinate.
     * @since v0.0.0
     */
    getPosX(): number {
        return this.x;
    }
    /**
     * Returns the y-coordinate.
     * @returns {number} The y-coordinate.
     * @since v0.0.0
     */
    getPosY(): number {
        return this.y;
    }
    getPosZ(): number {
        return this.z;
    }
    /**
     * Sets this x-coordinate.
     * @param x The new x.
     * @since v0.0.0
     */
    setPosX(x: number) {
        this.x = x;
    }
    /**
     * Sets this y-coordinate.
     * @param y The new y.
     * @since v0.0.0
     */
    setPosY(y: number) {
        this.y = y;
    }
    setPosZ(z: number) {
        this.z = z;
    }
    /**
     * Applies a listener for an event.
     * @param event The event type.
     * @param handle The handle.
     * @since v0.0.0
     */
    on<E extends PhantomEventType, H extends PhantomEventMap[E]>(event: E, handle: PhantomEventHandle<H>) {
        this.evMng.on(event, handle as PhantomEventHandle);
    }
    /**
     * Removes a listener for an event.
     * @param event The event type.
     * @param handle The event handle (or nothing, to remove all handles).
     * @since v0.0.0
     */
    off<E extends PhantomEventType, H extends PhantomEventMap[E]>(event: E, handle?: PhantomEventHandle<H>) {
        this.evMng.off(event, handle as PhantomEventHandle | undefined);
    }
    /**
     * Consumes an event.
     * @param title The event type.
     * @param event The actual event.
     * @since v0.0.0
     */
    consume(title: PhantomEventType, event: PhantomEvent) {
        const handles = this.evStore.get(title);
        if(handles) {
            handles.forEach(h => h(event));
        }
    }
    /**
     * Returns this width.
     * @returns The width.
     * @since v0.0.0
     */
    getWidth(): number {
        return this.width;
    }
    /**
     * Returns this height.
     * @returns The height.
     * @since v0.0.0
     */
    getHeight(): number {
        return this.height;
    }
    /**
     * Called every frame, calls the update function.
     * 
     * Also calls `Comp.prototype.upd` for every component.
     * @since v0.0.0
     */
    update() {
        this.upd();
        for(const c of this.comps.values()) {
            c.upd();
        }
        this.bounds.forEach(b => {
            if(b.axis == "x") {
                this.clampPosX(b.min, b.max);
            } else {
                this.clampPosY(b.min, b.max);
            }
        });
    }
    /**
     * Returns the string representation of this object.
     * @returns This, as a string.
     * @since v0.0.0
     */
    toString(): string {
        return Util.str(this);
    }
    /**
     * Applies a preset.
     * @param preset The preset to apply.
     * @since v0.0.0
     */
    apply(preset: Preset) {
        preset.apply(this);
    }
    /**
     * Returns a new `Preset` from this.
     * @returns This, as a `Preset`.
     * @since v0.0.0
     */
    preset(): Preset {
        return new Preset(this);
    }
    /**
     * Returns the center coordinate.
     * @returns The center coordinate.
     * @since v0.0.0
     */
    center(): Vector {
        return new Vector(this.x + this.width / 2, this.y + this.height / 2);
    }
    /**
     * Returns the real screen position (accounting for width and height).
     * @returns The screen position.
     * @since v0.0.0
     */
    scrPos(): Vector {
        return new Vector(this.x + this.width, this.y + this.height);
    }
    /**
     * Returns the real screen x (accounting for width).
     * @returns The screen x.
     * @since v0.0.0
     */
    scrX(): number {
        return this.scrPos().x;
    }
    /**
     * Retunrs the real screen y (accounting for height).
     * @returns The screen y.
     * @since v0.0.0
     */
    scrY(): number {
        return this.scrPos().y;
    }
    /**
     * Uses a component.
     * @param c The component type.
     * @param opts The arguments for the component.
     * @see {@link PhantomCompMap}
     * @since v0.0.0
     * @throws {AlreadyUsingError} If this component is already in use.
     */
    use<K extends PhantomCompType>(c: K, opts?: PhantomCompOptionsMap[K]) {
        if(this.uses(c)) throw new AlreadyUsingError();
        const _opts = (opts ?? {}) as CompOptions;
        this.comps.set(c, new (PhantomCompRecord[c])(this, _opts));
        return this.comp(c);
    }
    /**
     * Removes a component.
     * @param c The component type.
     * @see {@link PhantomCompMap}
     * @since v0.0.0
     */
    unuse(c: PhantomCompType) {
        this.comps.del(c);
    }
    /**
     * Returns whether this uses a component or not.
     * @param c The component type.
     * @returns If it is in use.
     * @since v0.0.0
     */
    uses(...c: PhantomCompType[]): boolean {
        return c.every(_ => this.comps.has(_));
    }
    /**
     * Returns a reference to this component.
     * @param c The component type.
     * @returns The component (or `undefined`, if it's not in use).
     * @since v0.0.0
     */
    comp<K extends PhantomCompType, T extends PhantomCompMap[K]>(c: K): T {
        return this.comps.get(c) as T;
    }
    getMoveMode(): MoveMode {
        return this.moveMode;
    }
    setMoveMode(m: MoveMode) {
        this.moveMode = m;
    }
    /**
     * Restores a saved state to this entity.
     * @param state The state to be restored.
     * @since v1.0.16
     * @example
     * ```
     * const ent = new Entity({ ... });
     * const state = ent.saveState();
     * ent.setPos(random(), random()); // assume pos is needed to stay the same
     * ent.restoreState(state); // back to normal
     * // note: this example also works with restoreInitState
     * ```
     */
    restoreState(state: SavedState) {
        state.restore(this);
    }
    /**
     * Restores this `Entity` to the state it was in at the time of construction.
     * @since v1.0.13
     * @example
     * ```
     * const ent = new Entity({ ... });
     * messUpEnt(ent); // assuming this would mess up the entity in some way
     * ent.restoreInitState(); // back to normal
     * ```
     */
    restoreInitState() {
        this.restoreState(this.initState);
    }
    /**
     * Creates a saved state of this entity, which can be later restored.
     * @param desc The extended, optional description.
     * @returns A saved state of this entity.
     * @since v1.0.16
     */
    saveState(desc?: string): SavedState {
        return new SavedState(this, desc);
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: EntityOptions): Entity;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): Entity;
    static from(opts: EntityOptions | Preset): Entity {
        if(opts instanceof Preset) {
            const ent = new Entity({});
            opts.apply(ent);
            return ent;
        }
        return new Entity(opts);
    }
    /**
     * Returns whether the object passed is an `Entity`.
     * @param obj The object to test.
     * @returns Whether it is an entity.
     */
    static is(obj: any): obj is Entity {
        return objIs(obj, Entity);
    }
    lerp(use: "pos", scene: Scene, to: Vector, mode?: LerpDeviceLerpMode, rate?: number): EntityLerpDevice;
    lerp(use: "rot", scene: Scene, to: number, angleMode?: AngularMeasurementName, mode?: LerpDeviceLerpMode, rate?: number): EntityRotationLerpDevice;
    lerp(use: EntityLerp, scene: Scene, to: Vector | number, angleMode?: AngularMeasurementName | LerpDeviceLerpMode, modeOrRate?: LerpDeviceLerpMode | number, rate?: number) {
        if(use == "pos" && objIs(to, Vector)) return new EntityLerpDevice(scene, this, this.getPos(), to, angleMode as LerpDeviceLerpMode | undefined, modeOrRate as number | undefined);
        else return new EntityRotationLerpDevice(scene, this, this.rot, to as number, angleMode as AngularMeasurementName, modeOrRate as LerpDeviceLerpMode, rate);
    }
    /**
     * Delays for `time` time before popping itself from scenespace.
     * @param time The time to delay.
     * @param scene The `Scene` reference.
     */
    expire(time: number, scene: Scene) {
        setTimeout(() => scene.rm(this), time);
    }
    goTo(tg: Entity, spd = 1) {
        const dx = tg.x - this.x;
        const dy = tg.y - this.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        this.x += (dx / d) * spd;
        this.y += (dy / d) * spd;
    }
    bound(boundary: Bound): void {
        ArrayUtil.add(this.bounds, boundary);
    }
    unbound(boundary: Bound): void {
        ArrayUtil.rm(this.bounds, boundary);
    }
    /**
     * Returns a new `Entity`, where
     * the supplied key-value pair
     * is replaced, with this
     * entity as a source.
     */
    with<K extends keyof Entity>(key: K, value: Entity[K]) {
        const e = clone(this) as Entity;
        return Object.assign(e, {
            [key]: value
        });
    }
    /**
     * Returns a new `Entity`, where
     * all supplied key-value pairs
     * are replaced, with this entity
     * as a source.
     */
    withAll(pairs: [keyof Entity, Entity[keyof Entity]][]) {
        const e = clone(this) as Entity;
        pairs.forEach(p => Object.assign(e, { [p[0]]: p[1] }));
        return e;
    }
}
/**
 * A simple object that is primarily used for scenery.
 * 
 * This object has no special attributes.
 * @since v0.0.0
 */
class StaticObject extends Entity {
    constructor(opts: StaticObjectOptions) {
        super(opts);
        // requires an enforced fixed move mode
        this.setMoveMode("fixed");
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: StaticObjectOptions): StaticObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): StaticObject;
    static from(opts: StaticObjectOptions | Preset): StaticObject {
        if(opts instanceof Preset) {
            const ent = new StaticObject({ shape: "geom" });
            opts.apply(ent);
            return ent;
        }
        return new StaticObject(opts);
    }
    static is(obj: any): obj is StaticObject {
        return objIs(obj, StaticObject);
    }
}
/**
 * A simple object that uses physics.
 * @since v0.0.0
 */
class PhysicsObject extends Entity {
    strength: number; gravspd: number;
    constructor(opts: PhysicsObjectOptions) {
        super(opts);
        this.strength = opts.strength;
        this.gravspd = 0;
    }
    update() {
        this.gravspd += this.strength;
        this.y += this.gravspd;
        super.update();
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: PhysicsObjectOptions): PhysicsObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): PhysicsObject;
    static from(opts: PhysicsObjectOptions | Preset): PhysicsObject {
        if(opts instanceof Preset) {
            const ent = new PhysicsObject({ strength: 0 });
            opts.apply(ent);
            return ent;
        }
        return new PhysicsObject(opts);
    }
    static is(obj: any): obj is PhysicsObject {
        return objIs(obj, PhysicsObject);
    }
}
/**
 * An object that moves in both x and y directions.
 * 
 * Optionally, it can bounce on extent reached.
 * @since v0.0.0
 */
class MovingObject extends Entity {
    dirX: Dir; dirY: Dir;
    extLeft: number; extRight: number; extBtm: number; extTop: number;
    spd: number;
    bouncy: boolean;
    constructor(opts: MovingObjectOptions) {
        super(opts);
        this.dirX = opts.dirX;
        this.dirY = opts.dirY;
        this.extLeft = opts.extLeft;
        this.extRight = opts.extRight;
        this.extBtm = opts.extBtm;
        this.extTop = opts.extTop;
        this.spd = opts.spd;
        this.bouncy = opts.bouncy;
    }
    update() {
        if(this.extLeft >= this.x && this.bouncy && this.dirX == 0) {
            this.x += this.spd;
            this.dirX = 1;
        } else if(this.extRight <= this.x && this.bouncy && this.dirX == 1) {
            this.x -= this.spd;
            this.dirX = 0;
        } else if(this.extLeft < this.x && !this.bouncy && this.dirX == 0) {
            this.x -= this.spd;
        } else if(this.extRight > this.x && this.bouncy && this.dirX == 1) {
            this.x += this.spd;
        }
        if(this.extBtm >= this.y && this.bouncy && this.dirY == 0) {
            this.y += this.spd;
            this.dirY = 1;
        } else if(this.extBtm <= this.y && this.bouncy && this.dirY == 1) {
            this.y -= this.spd;
            this.dirY = 0;
        } else if(this.extTop < this.y && !this.bouncy && this.dirY == 0) {
            this.y -= this.spd;
        } else if(this.extTop > this.y && !this.bouncy && this.dirY == 1) {
            this.y += this.spd;
        }
        super.update();
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: MovingObjectOptions): MovingObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): MovingObject;
    static from(opts: MovingObjectOptions | Preset): MovingObject {
        if(opts instanceof Preset) {
            const ent = new MovingObject({ dirX: 0, dirY: 0, extBtm: 0, extLeft: 0, extRight: 0, extTop: 0, spd: 0, bouncy: false });
            opts.apply(ent);
            return ent;
        }
        return new MovingObject(opts);
    }
    static is(obj: any): obj is MovingObject {
        return objIs(obj, MovingObject);
    }
}
/**
 * Similar to a moving object, this will fly across the screen.
 * 
 * Will automatically destroy itself when reaching an extent.
 * @since v0.0.0
 */
class BulletObject extends Entity {
    extLeft: number; extRight: number; extBtm: number; extTop: number;
    spd: number;
    scene: Scene;
    onDest?: PhantomEventHandle<PhantomDestroyedEvent>;
    tol: number;
    decay: number;
    initSpd: number;
    constructor(opts: BulletObjectOptions) {
        super(opts);
        this.rot = opts.rot;
        this.extLeft = opts.extLeft;
        this.extRight = opts.extRight;
        this.extBtm = opts.extBtm;
        this.extTop = opts.extTop;
        this.spd = opts.spd;
        this.scene = opts.scene;
        this.onDest = opts.onDest;
        this.tol = opts.tol ?? 15;
        this.decay = opts.decay ?? 0;
        this.initSpd = this.spd;
    }
    update() {
        // decay the speed by using exponential decay formula
        // y = a(1-r)^t
        // a = inital; r = decay rate; t = time
        this.spd *= Math.pow(1 - this.decay, this.scene.delta);
        const fVec = this.getFVec();
        fVec.scale(this.spd);
        this.x += fVec.x;
        this.y += fVec.y;
        // test if its on-screen
        // tolerance of 15px (or tol)
        const x = this.scrX();
        const y = this.scrY();
        const w = this.scene.width;
        const h = this.scene.height;
        if (
            x + this.tol < 0 ||
            x - this.tol > w ||
            y + this.tol < 0 ||
            y - this.tol > h
        ) {
            this.scene.rm(this);
            if(this.onDest) this.onDest(new PhantomDestroyedEvent());
        }
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: BulletObjectOptions): BulletObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): BulletObject;
    static from(opts: BulletObjectOptions | Preset): BulletObject {
        if(opts instanceof Preset) {
            const ent = new BulletObject({ rot: 0, extBtm: 0, extLeft: 0, extRight: 0, extTop: 0, spd: 0, scene: shallow<Scene>() });
            opts.apply(ent);
            return ent;
        }
        return new BulletObject(opts);
    }
    static is(obj: any): obj is BulletObject {
        return objIs(obj, BulletObject);
    }
}
/**
 * Acts as a barrier to other entities.
 * @since v1.0.12
 */
class WallObject extends Entity {
    constructor(opts: WallObjectOptions) {
        super(opts);
        this.collide = (e: Entity) => {
            // left vs right pen
            const xl = e.x + e.width - this.x;
            const xr = this.x + this.width - e.x;
            const mx = Math.min(xl, xr);
            // top vs btm pen
            const yt = e.y + e.height - this.y;
            const yb = this.y + this.height - e.y;
            const my = Math.min(yt, yb);
            const ec = e.center();
            const wc = this.center();
            // is a floor
            const isf = this.tags.some(t => t.test("floor"));
            if(mx < my) {
                if(ec.x < wc.x) {
                    // push left
                    e.x = this.x - e.width;
                } else {
                    // push right
                    e.x = this.x + this.width;
                }
                if(e instanceof Character) {
                    // if its colliding on the left,
                    // then its not on ground
                    // (not on the top of object)
                    e.onGround = false;
                }
            } else {
                if(ec.y < wc.y) {
                    // push up
                    e.y = this.y - e.height;
                    // test if its a character
                    // and has "floor" tag
                    if(isf && e instanceof Character) {
                        // ...then we set onGround to true
                        e.onGround = true;
                    }
                } else {
                    // push down
                    e.y = this.y + this.height;
                    if(e instanceof Character) {
                        // not on ground (on bottom)
                        e.onGround = false;
                    }
                }
            }
            opts?.collide?.(e);
        }
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: WallObjectOptions): WallObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): WallObject;
    static from(opts: WallObjectOptions | Preset): WallObject {
        if(opts instanceof Preset) {
            const ent = new WallObject({});
            opts.apply(ent);
            return ent;
        }
        return new WallObject(opts);
    }
    static is(obj: any): obj is WallObject {
        return objIs(obj, WallObject);
    }
}
/**
 * Simple `WallObject` extension.
 * 
 * Auto-adds "floor" tag.
 * @since v1.0.20
 */
class FloorObject extends WallObject {
    constructor(opts: WallObjectOptions) {
        super(opts);
        ArrayUtil.add(this.tags, new Tag("floor"));
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: WallObjectOptions): FloorObject;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): FloorObject;
    static from(opts: WallObjectOptions | Preset): FloorObject {
        if(opts instanceof Preset) {
            const ent = new FloorObject({});
            opts.apply(ent);
            return ent;
        }
        return new WallObject(opts);
    }
    static is(obj: any): obj is FloorObject {
        return objIs(obj, FloorObject);
    }
}
/**
 * The root class for other character-like classes.
 * 
 * Provides functionality for characters; uses physics.
 * @since v0.0.0
 */
class Character extends Entity {
    gspd: number;
    strength: number;
    onGround: boolean;
    constructor(opts: CharacterOptions) {
        super(opts);
        this.gspd = 0;
        this.strength = opts.strength;
        this.onGround = false;
    }
    setGSpd(spd: number) {
        this.gspd = spd;
    }
    getGSpd(): number {
        return this.gspd;
    }
    jump(h: number) {
        this.gspd = -(h);
        this.onGround = false;
    }
    update() {
        if(!this.onGround) {
            this.gspd += this.strength;
            this.y += this.gspd;
        } else {
            this.gspd = 0;
        }
        super.update();
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: CharacterOptions): Character;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): Character;
    static from(opts: CharacterOptions | Preset): Character {
        if(opts instanceof Preset) {
            const ent = new Character({ strength: 0 });
            opts.apply(ent);
            return ent;
        }
        return new Character(opts);
    }
    static is(obj: any): obj is Character {
        return objIs(obj, Character);
    }
}
/**
 * A character that also has bindings.
 * 
 * Automatically listens for `keydown` and `keyup` events.
 * @since v0.0.0
 */
class PlayableCharacter extends Character {
    static QBind = {
        Move: {
            __core: (t: PlayableCharacter, set: [KeyCode, KeyCode, KeyCode] | [KeyCode, KeyCode, KeyCode, KeyCode], spd: number) => {
                t.bind(set[0], () => t.moveX(-spd));
                t.bind(set[1], () => t.moveX(spd));
                t.bind(set[2], () => t.moveY(-spd));
                if(set[3]) t.bind(set[3], () => t.moveY(-spd));
            },
            WASD: (t: PlayableCharacter, spd: number) => this.QBind.Move.__core(t, ["w", "a", "s", "d"], spd),
            WAS: (t: PlayableCharacter, spd: number) => this.QBind.Move.__core(t, ["w", "a", "s"], spd)
        }
    } as const;
    key: KeyInputs;
    // binds: Store<KeyCode, Function>;
    // keys: Store<string, boolean>;
    // bindCD: Store<KeyCode, PCExecCDPair>;
    constructor(opts: PlayableCharacterOptions) {
        super(opts);
        this.key = new KeyInputs();
        // this.binds = opts.binds ?? new Store();
        // this.keys = new Store();
        // this.bindCD = new Store();
        // window.addEventListener("keydown", (e) => {
        //     this.keys.set(e.code, true);
        // });
        // window.addEventListener("keyup", (e) => {
        //     this.keys.set(e.code, false);
        // });
    }
    bind(code: KeyCode, exec: Function): void;
    bind(code: KeyCode, exec: Function, cd: number): void;
    bind(code: KeyCode, exec: Function, cd?: number) {
        //this.key.bind(code, exec, cd);
        if(cd == undefined) {
            this.key.bind(code, exec);
            // this.binds.set(code, exec);
        } else {
            this.key.bind(code, exec, cd);
            // this.bindCD.set(code, [exec, new Cooldown(cd)]);
        }
    }
    binds(...binds: Binding[]) {
        this.key.binds(...binds);
    }
    unbind(code: KeyCode) {
        this.key.unbind(code);
        // this.binds.del(code);
        // this.bindCD.del(code);
    }
    unbinds(...codes: KeyCode[]) {
        this.key.unbinds(...codes);
    }
    isBind(code: KeyCode): boolean {
        return this.key.isBind(code);
        // return this.binds.has(code);
    }
    isBindCD(code: KeyCode): boolean {
        return this.key.isBindCD(code);
        // return this.bindCD.has(code);
    }
    bindOf(code: KeyCode): Function | undefined {
        return this.key.bindOf(code);
        // return this.binds.get(code);
    }
    bindCDOf(code: KeyCode): PCExecCDPair | undefined {
        return this.key.bindCDOf(code);
        // return this.bindCD.get(code);
    }
    update() {
        // for(const [k, v] of this.keys.items()) {
        //     if(v) {
        //         const _k = KeyCodeMapReverse[k] as KeyCode;
        //         const exec = this.binds.get(_k);
        //         const cdExec = this.bindCD.get(_k);
        //         if(exec) {
        //             exec();
        //         } else if(cdExec) {
        //             if(cdExec[1].ready) {
        //                 cdExec[0]();
        //                 cdExec[1].consume();
        //             }
        //         }
        //     }
        // }
        this.key.update();
        super.update();
    }
    /**
     * Returns a new entity, based on options.
     * @param opts The options to use.
     * @returns The new entity.
     * @since v0.0.0
     */
    static from(opts: PlayableCharacterOptions): PlayableCharacter;
    /**
     * Returns a new entity, based on a preset.
     * @param preset The preset to use.
     * @returns The new entity.
     * @since v1.0.5
     */
    static from(preset: Preset): PlayableCharacter;
    static from(opts: PlayableCharacterOptions | Preset): PlayableCharacter {
        if(opts instanceof Preset) {
            const ent = new PlayableCharacter({ strength: 0 });
            opts.apply(ent);
            return ent;
        }
        return new PlayableCharacter(opts);
    }
    static is(obj: any): obj is PlayableCharacter {
        return objIs(obj, PlayableCharacter);
    }
}
type KeyBinds = Store<KeyCode, Function>;
type KeyBindsCD = Store<KeyCode, PCExecCDPair>;
type Binding = [KeyCode, Function] | [KeyCode, Function, number];
class KeyBinder {
    kbinds: KeyBinds;
    bindCD: KeyBindsCD;
    constructor(binds: KeyBinds | undefined, keyDown: (e: KeyboardEvent) => void, keyUp: (e: KeyboardEvent) => void) {
        this.kbinds = binds ?? new Store();
        this.bindCD = new Store();
        window.addEventListener("keydown", keyDown);
        window.addEventListener("keyup", keyUp);
    }
    bind(code: KeyCode, exec: Function): void;
    bind(code: KeyCode, exec: Function, cd: number): void;
    bind(code: KeyCode, exec: Function, cd?: number) {
        this.__createBinding(code, exec, cd);
    }
    binds(...binds: Binding[]) {
        binds.forEach(b => this.__createBinding(b[0], b[1], b[2]));
    }
    __createBinding(code: KeyCode, exec: Function, cd?: number) {
        if(cd == undefined) {
            this.kbinds.set(code, exec);
        } else {
            this.bindCD.set(code, [exec, new Cooldown(cd)]);
        }
    }
    unbind(code: KeyCode) {
        this.kbinds.del(code);
        this.bindCD.del(code);
    }
    unbinds(...codes: KeyCode[]) {
        codes.forEach(c => this.unbind(c));
    }
    isBind(code: KeyCode): boolean {
        return this.kbinds.has(code);
    }
    isBindCD(code: KeyCode): boolean {
        return this.bindCD.has(code);
    }
    bindOf(code: KeyCode): Function | undefined {
        return this.kbinds.get(code);
    }
    bindCDOf(code: KeyCode): PCExecCDPair | undefined {
        return this.bindCD.get(code);
    }
    exec(key: KeyCode) {
        const e = this.kbinds.get(key);
        const ce = this.bindCD.get(key);
        if(e) {
            e();
        } else if(ce && ce[1].ready) {
            ce[0]();
            ce[1].consume();
        }
    }
}
class KeyInputs extends KeyBinder {
    keys: Store<string, boolean>;
    constructor(binds?: KeyBinds) {
        super(binds, (e) => this.keys.set(e.code, true), (e) => this.keys.set(e.code, false));
        this.keys = new Store();
    }
    update() {
        for(const [k, v] of this.keys.items()) {
            if(v) this.exec(KeyCodeMapReverse[k] as KeyCode);
        }
    }
    isDown(key: string) {
        return !!this.keys.get(key);
    }
    isUp(key: string) {
        return !this.isDown(key);
    }
}
const GlobalInputs = new KeyBinder(undefined, (e) => GlobalInputs.exec(e.code as KeyCode), () => {});
interface AircraftOptions extends EntityOptions {
    scene: Scene;
    wing: number;
    grav: number;
    drag: number;
    stall?: number;
    air: number;
    mass: number;
    thrust?: number;
}
class Aircraft extends Entity {
    thrust: number;
    drag: number;
    lift: number;
    scene: Scene;
    vx: number;
    vy: number;
    wing: number;
    grav: number;
    stall: number;
    air: number;
    mass: number;
    constructor(opts: AircraftOptions) {
        super(opts);
        this.thrust = opts.thrust ?? 0;
        this.drag = opts.drag;
        this.lift = 0;
        this.scene = opts.scene;
        this.vx = 0;
        this.vy = 0;
        this.wing = opts.wing;
        this.grav = opts.grav;
        this.stall = opts.stall ?? 0.3;
        this.air = opts.air;
        this.mass = opts.mass;
    }
    update() {
        const d = Math.min(this.scene.delta / 1000, 0.05);
        const fvec = this.getFVec();
        fvec.scale(this.thrust);
        fvec.scale(d);
        // apply thrust based on forward vector
        this.vx += fvec.x / this.mass;
        this.vy += fvec.y / this.mass;
        const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        const velocityAngle = Math.atan2(this.vy, this.vx);
        let aoa = this.rot - velocityAngle; // Difference between nose and path
        aoa = Math.atan2(Math.sin(aoa), Math.cos(aoa));
        // Lift is perpendicular to velocity
        this.lift = this.liftCoefficent(aoa) * 0.5 * this.air * spd * spd * this.wing * 0.0001;
        //this.lift = Math.min(this.lift, this.mass * this.grav * 2);
        this.vx += Math.cos(velocityAngle + Math.PI / 2) * (this.lift / this.mass) * d;
        this.vy += Math.sin(velocityAngle + Math.PI / 2) * (this.lift / this.mass) * d;
        this.vy += this.grav * d;
        const dragOut = 1 / (1 + this.drag * d);
        this.vx *= dragOut;
        this.vy *= dragOut;
        this.x += this.vx * d;
        this.y += this.vy * d;
        super.update();
    }
    liftCoefficent(aoa: number): number {
        let CL = 2 * Math.PI * aoa;
        if(Math.abs(aoa) > this.stall) {
            CL *= 0.5;
        }
        return Math.max(-1.5, Math.min(1.5, CL));
    }
    angleOfAttack(): number {
        const velocityAngle = Math.atan2(this.vy, this.vx);
        let aoa = this.rot - velocityAngle; // Difference between nose and path
        aoa = Math.atan2(Math.sin(aoa), Math.cos(aoa));
        return aoa;
    }
    addThrust(thrust: number) {
        this.thrust += thrust;
    }
}
interface Positioned {
    x: number;
    y: number;
}
interface Container {
    width: number;
    height: number;
}
interface PositionedContainer extends Container, Positioned {}
interface RangeX {
    x0: number;
    x1: number;
}
interface RangeY {
    y0: number;
    y1: number;
}
interface Range extends RangeX, RangeY {}
/**
 * A 2D vector.
 * 
 * Part of the broader vector ecosystem.
 * @since v0.0.0
 */
class Vector {
    /**
     * Left-facing vector.
     * 
     * Literal: (-1, 0)
     */
    static readonly left = new Vector(-1, 0);
    /**
     * Right-facing vector.
     * 
     * Literal: (1, 0)
     */
    static readonly right = new Vector(1, 0);
    /**
     * Up-facing vector.
     * 
     * Literal: (0, -1)
     * 
     * Note that -1 is the correct y-coord
     * for game space (upwards is negative).
     */
    static readonly up = new Vector(0, -1);
    /**
     * Down-facing vector.
     * 
     * Literal: (0, 1)
     * 
     * Note that 1 is the correct y-coord
     * for game space (upwards is negative).
     */
    static readonly down = new Vector(0, 1);
    /**
     * A collection of all vector directions.
     */
    static readonly dir = [Vector.left, Vector.right, Vector.up, Vector.down] as const;
    x: number; y: number; z: number;
    constructor();
    constructor(x: number, y: number);
    constructor(x: number, y: number, z: number);
    constructor(x?: number, y?: number, z?: number) {
        this.x = x ?? 0;
        this.y = y ?? 0;
        this.z = z ?? 1;
    }
    scale(fx: number, fy: number): Vector;
    scale(factor: number): Vector;
    scale(fx: number, fy?: number) {
        this.x *= fx;
        this.y *= fy ?? fx;
        return this;
    }
    static rotBtwn(a: Vector, b: Vector): number {
        return Math.atan2(b.y - a.y, b.x - a.x);
    }
    rotate(rad: number) {
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const nx = this.x * cos - this.y * sin;
        const ny = this.x * sin + this.y * cos;
        this.x = nx; this.y = ny;
    }
    static dist(a: Vector, b: Vector): number {
        return Math.hypot(b.x - a.x, b.y - a.y);
    }
    static inRect(source: Vector, rectPos: Vector, rectW: number, rectH: number): boolean {
        const sx = source.x; const sy = source.y; const rx = rectPos.x; const ry = rectPos.y;
        const w = rectW; const h = rectH;
        return sx >= rx && sx <= rx + w && sy >= ry && sy <= ry + h;
    }
    get mag(): number {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    lerp(scene: Scene, to: Vector): VectorLerpDevice;
    lerp(scene: Scene, to: Vector, lerpMode: LerpDeviceLerpMode): VectorLerpDevice;
    lerp(scene: Scene, to: Vector, lerpMode: LerpDeviceLerpMode = "once") {
        return new VectorLerpDevice(scene, this, this, to, lerpMode);
    }
    near(vec: Vector, tolerance: number) {
        const dx = vec.x - this.x;
        const dy = vec.y - this.y;
        return Math.sqrt(dx * dx + dy * dy) < tolerance;
    }
    dot(vec: Vector) {
        return this.x * vec.x + this.y * vec.y;
    }
    /**
     * Returns whether `this == vec`.
     * @param vec The other `Vector` to test.
     * @returns Whether they are equivalent.
     */
    equals(vec: Vector) {
        return this.x == vec.x && this.y == vec.y;
    }
    /**
     * Returns the distance between `this` and `vec`.
     * @param vec The other `Vector` to test.
     * @returns The distance between them.
     */
    compareTo(vec: Vector) {
        return Math.hypot(vec.x - this.x, vec.y - this.y);
    }
    set(vec: Vector) {
        this.x = vec.x;
        this.y = vec.y;
    }
    static add(v0: Vector, v1: Vector) {
        return new Vector(v0.x + v1.x, v0.y + v1.y);
    }
    add(vec: Vector) {
        this.set(Vector.add(this, vec));
        return this;
    }
    static sub(v0: Vector, v1: Vector) {
        return new Vector(v0.x - v1.x, v0.y - v1.y);
    }
    sub(vec: Vector) {
        this.set(Vector.sub(this, vec));
        return this;
    }
    static mult(v0: Vector, v1: Vector) {
        return new Vector(v0.x * v1.x, v0.y * v1.y);
    }
    mult(vec: Vector) {
        this.set(Vector.mult(this, vec));
        return this;
    }
    static div(v0: Vector, v1: Vector) {
        return new Vector(v0.x / v1.x, v0.y / v1.y);
    }
    div(vec: Vector) {
        this.set(Vector.div(this, vec));
        return this;
    }
    div2(vec: Vector) {
        this.set(Vector.div(vec, this));
        return this;
    }
    /**
     * Generates a new `Joint` from this position.
     * @param strength The gravity strength to use.
     * @returns A new `Joint`.
     */
    trace(strength?: number) {
        return new Joint(this.x, this.y, strength);
    }
    centerIn(container: Container) {
        this.x = this.x - (container.width / 2);
        this.y = this.y - (container.height / 2);
    }
    static random(range: Range): Vector;
    static random(range: Range, parent: Entity, ...noCollide: Entity[]): Vector;
    static random(rg: Range, src?: Entity, ...nc: Entity[]) {
        const v = new Vector();
        // generate random
        // while colliding
        do {
            v.x = random(rg.x0, rg.x1);
            v.y = random(rg.y0, rg.y1);
        } while(src && nc.some(x => isCol(src, x)));
        return v;
    }
    toString() {
        return `Vector(${this.x}, ${this.y}, ${this.z})`;
    }
}
/**
 * Used for ragdoll bone joints.
 */
class Joint extends Vector {
    ox: number;
    oy: number;
    strength: number;
    damp: number;
    vx: number;
    vy: number;
    constructor(x: number, y: number);
    constructor(x: number, y: number, strength: number);
    constructor(x: number, y: number, strength?: number);
    constructor(x: number, y: number, strength: number, damp: number);
    constructor(x: number, y: number, strength?: number, damp?: number) {
        super(x, y);
        this.ox = x;
        this.oy = y;
        this.strength = strength ?? 0;
        this.damp = damp ?? 0.99;
        this.vx = 0;
        this.vy = 0;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx = 0;
        this.vy = 0;
        // slight damping
        const vx = (this.x - this.ox) * this.damp;
        const vy = (this.y - this.oy) * this.damp;
        this.ox = this.x;
        this.oy = this.y;
        this.x += vx;
        this.y += vy + this.strength;
    }
}
/**
 * Ragdoll bone constaint for 2 joints.
 */
class Bone {
    j1: Joint;
    j2: Joint;
    len: number;
    constructor(j1: Joint, j2: Joint, len?: number) {
        this.j1 = j1;
        this.j2 = j2;
        this.len = len ?? Math.hypot(j2.x - j1.x, j2.y - j1.y);
    }
    resolve() {
        const dx = this.j2.x - this.j1.x;
        const dy = this.j2.y - this.j1.y;
        const dist = Math.hypot(dx, dy);
        if(dist == 0) {
            if(this.len == 0) return;
            const offset = this.len / 2;
            this.j1.x -= offset;
            this.j2.x += offset;
            this.j1.ox -= offset;
            this.j2.ox += offset;
            return;
        }
        const diff = (this.len - dist) / dist * 0.5;
        const ox = dx * diff;
        const oy = dy * diff;
        this.j1.x -= ox;
        this.j1.y -= oy;
        this.j2.x += ox;
        this.j2.y += oy;
    }
    update() {
        this.j1.update();
        this.j2.update();
    }
}
interface SkeletonOptions {
    pass?: number;
    soft?: boolean;
    bn: Bone[];
    bc: string;
    jc: string;
    bw: number;
    jr: number;
    scene: Scene;
}
class Skeleton implements Renderable, Boundaries {
    bn: Bone[];
    joints: Joint[];
    /**
     * The skeleton's rigid constraints for rigidbody skeleton.
     */
    rig: Bone[];
    pass: number;
    /**
     * Whether this skeleton should be simulating rigidbody or softbody physics.
     */
    soft: boolean;
    bc: string;
    jc: string;
    bw: number;
    jr: number;
    scene: Scene;
    bounds: Bound[];
    constructor(opts: SkeletonOptions) {
        this.bn = opts.bn;
        this.joints = [];
        this.rig = [];
        this.#syncJoints();
        this.pass = opts.pass ?? 5;
        this.soft = opts.soft ?? false;
        this.bc = opts.bc;
        this.jc = opts.jc;
        this.bw = opts.bw;
        this.jr = opts.jr;
        this.scene = opts.scene;
        this.bounds = []
    }
    setSoft(enabled = true) {
        this.soft = enabled;
    }
    #syncJoints() {
        const joints = new Set<Joint>();
        this.bn.forEach(b => {
            joints.add(b.j1);
            joints.add(b.j2);
        });
        if(this.joints.length == joints.size && this.joints.every(j => joints.has(j))) return;
        this.joints = Array.from(joints);
        this.rig = [];
        for(let i = 0; i < this.joints.length; i++) {
            for(let j = i + 1; j < this.joints.length; j++) {
                this.rig.push(new Bone(this.joints[i], this.joints[j]));
            }
        }
    }
    render() {
        // draw bones
        this.scene.ctx.lineWidth = this.bw;
        this.bn.forEach(b => this.scene.lnsk([b.j1, b.j2], this.bc));
        // draw joints
        this.bn.map(j => [j.j1, j.j2]).forEach(j => j.forEach(jj => this.scene.circ(jj.x, jj.y, this.jr, this.jc)));
    }
    update() {
        this.#syncJoints();
        this.joints.forEach(j => j.update());
        const constraints = this.soft ? this.bn : this.rig;
        for(let i = 0; i < this.pass; i++) {
            constraints.forEach(b => b.resolve());
        }
        this.bounds.forEach(b => {
            const next = (k: "x" | "y") => {
                const lx = Math.max(...(k == "x" ? this.jx : this.jy));
                if(lx <= b.max) return;
                const o = b.max - lx;
                this.joints.forEach(j => {
                    if(this.soft) {
                        if(j[k] > b.max) {
                            j[k] = b.max;
                            j[k == "x" ? "ox" : "oy"] = b.max;
                        }
                    } else {
                        j[k] += o;
                        j[k == "x" ? "ox" : "oy"] += o;
                    }
                });
            }
            if(b.axis == "x") {
                next("x");
            } else {
                next("y");
            }
        });
    }
    get jy() {
        return this.joints.map(j => j.y);
    }
    get jx() {
        return this.joints.map(j => j.x);
    }
    bound(boundary: Bound) {
        ArrayUtil.add(this.bounds, boundary);
    }
    unbound(boundary: Bound) {
        ArrayUtil.rm(this.bounds, boundary);
    }
    jointProp<K extends keyof Joint, V extends Joint[K]>(k: K, v: V): void;
    jointProp<K extends keyof Joint, V extends Joint[K]>(k: K, v: (old: V) => V): void;
    jointProp<K extends keyof Joint, V extends Joint[K]>(k: K, v: V | ((old: V) => V)) {
        this.eachJoint(j => (typeof v == "function") ? (v as any)(j[k]) : v);
    }
    jointStrength(newStrength: number) {
        this.jointProp("strength", newStrength);
    }
    jointDamp(newDamp: number) {
        this.jointProp("damp", newDamp);
    }
    eachJoint(callback: Callback<Joint>) {
        this.joints.forEach(callback);
    }
}
interface Clean {
    clean(): void;
}
interface SkEntCollidingStruct {
    src: SkEnt[];
    boss: Entity;
    scene: Scene;
}
interface SkEntOptions extends EntityOptions {
    sk: Skeleton;
    colStruct?: SkEntCollidingStruct;
}
class SkEnt extends Entity {
    sk: Skeleton;
    colStruct?: SkEntCollidingStruct;
    constructor(opts: SkEntOptions) {
        super(opts);
        this.sk = opts.sk;
        const x = opts.x ?? 0;
        const y = opts.y ?? 0;
        this.sk.joints.forEach(j => {
            j.x += x;
            j.ox += x;
            j.y += y;
            j.oy += y;
        });
        this.upd = () => this.syncBounds();
        this.syncBounds();
        this.colStruct = opts.colStruct;
        this.collide = () => {
            if(this.colStruct) {
                const b = this.colStruct.boss;
                const s = this.colStruct.src;
                const scene = this.colStruct.scene;
                const leftEdge = b.x - scene.width / 2 - this.width * 2;
                for(let i = s.length - 1; i >= 0; i--) {
                    const x = s[i];
                    if(x && (!scene.has(x) || x.x + x.width < leftEdge)) {
                        scene.rm(x);
                        scene.rmMisc(x.sk);
                        s.splice(i, 1);
                    }
                }
                for(let i = 0; i < s.length; i++) {
                    const a = s[i];
                    if(!a || !scene.has(a)) continue;
                    for(let j = i + 1; j < s.length; j++) {
                        const q = s[j];
                        if(!q || !scene.has(q)) continue;
                        a.syncBounds();
                        q.syncBounds();
                        const moveBox = (box: SkEnt, x: number, y: number) => {
                            box.sk.joints.forEach(j => {
                                j.x += x;
                                j.ox += x;
                                j.y += y;
                                j.oy += y;
                            });
                            box.syncBounds();
                        }
                        const overlapX = Math.min(a.x + a.width, q.x + q.width) - Math.max(a.x, q.x);
                        const overlapY = Math.min(a.y + a.height, q.y + q.height) - Math.max(a.y, q.y);
                        if(overlapX <= 0 || overlapY <= 0) continue;
                        const horizontal = overlapX < overlapY;
                        const normalX = horizontal ? (q.x + q.width / 2 < a.x + a.width / 2 ? -1 : 1) : 0;
                        const normalY = horizontal ? 0 : (q.y + q.height / 2 < a.y + a.height / 2 ? -1 : 1);
                        const overlap = horizontal ? overlapX : overlapY;
                        moveBox(a, -normalX * overlap / 2, -normalY * overlap / 2);
                        moveBox(q, normalX * overlap / 2, normalY * overlap / 2);

                        const averageVelocity = (box: SkEnt, axis: "x" | "y") =>
                            box.sk.joints.reduce((sum, joint) => sum + joint[axis] - joint[axis == "x" ? "ox" : "oy"], 0) / box.sk.joints.length;
                        const relativeVelocity = (averageVelocity(q, "x") - averageVelocity(a, "x")) * normalX
                            + (averageVelocity(q, "y") - averageVelocity(a, "y")) * normalY;
                        if(relativeVelocity < 0) {
                            const impulse = -(1.1 * relativeVelocity) / 2;
                            a.sk.joints.forEach(j => {
                                j.ox += impulse * normalX;
                                j.oy += impulse * normalY;
                            });
                            q.sk.joints.forEach(j => {
                                j.ox -= impulse * normalX;
                                j.oy -= impulse * normalY;
                            });
                        }
                    }
                }
            }
        }
    }
    syncBounds() {
        const xs = this.sk.joints.map(j => j.x);
        const ys = this.sk.joints.map(j => j.y);
        const minX = Math.min(...xs);
        const minY = Math.min(...ys);
        this.x = minX;
        this.y = minY;
        this.width = Math.max(...xs) - minX;
        this.height = Math.max(...ys) - minY;
    }
}
type LerpDeviceLerpMode = "once" | "bounce";
abstract class DualLerpDevice<P, T> {
    scene: Scene;
    alpha: number;
    tg: P;
    from: T;
    to: T;
    post: Function;
    dir: number;
    constructor(scene: Scene, tg: P, from: T, to: T, mode: LerpDeviceLerpMode = "once", rate = 1) {
        this.scene = scene;
        this.alpha = 0;
        this.tg = tg;
        this.from = from;
        this.to = to;
        this.dir = 1;
        this.post = () => {
            const d = this.scene.delta / rate;
            if(this.dir == 1) this.alpha += d;
            else this.alpha -= d;
            if(this.alpha < 0 || this.alpha > 1) {
                this.alpha = this.dir == 1 ? 1 : 0;
                this.upd();
                //this.end();
                if(mode == "once") this.destroy();
                else this.dir *= -1;
                return;
            }
            this.upd();
        }
        this.scene.postAdd(this.post);
    }
    destroy() {
        this.scene.postRm(this.post);
    }
    abstract upd(): void;
    abstract end(): void;
}
abstract class LerpDevice<T> extends DualLerpDevice<T, T> {}
type AngularPos2D = Entity | SceneUI;
type Pos2D = Vector | AngularPos2D;
class VectorBasedLerpDevice<P extends Pos2D> extends DualLerpDevice<P, Vector> {
    upd() {
        this.tg.x = lerp(this.from.x, this.to.x, this.alpha);
        this.tg.y = lerp(this.from.y, this.to.y, this.alpha);
    }
    end() {
        this.tg.x = this.to.x;
        this.tg.y = this.to.y;
    }
}
class VectorLerpDevice extends VectorBasedLerpDevice<Vector> {}
class EntityLerpDevice extends VectorBasedLerpDevice<Entity> {}
class SceneUILerpDevice extends VectorBasedLerpDevice<SceneUI> {}
type AngularMeasurementName = "deg" | "rad";
class AngleBasedLerpDevice<P extends AngularPos2D> extends DualLerpDevice<P, number> {
    mode: AngularMeasurementName;
    constructor(scene: Scene, tg: P, from: number, to: number, mode: AngularMeasurementName = "rad", lerpMode: LerpDeviceLerpMode = "once", rate = 1) {
        super(scene, tg, from, to, lerpMode, rate);
        this.mode = mode;
    }
    upd() {
        this.tg.rot = lerp(this.mode == "rad" ? this.from : Angle.rad(this.from), this.mode == "rad" ? this.to : Angle.rad(this.to), this.alpha);
    }
    end() {
        this.tg.rot = this.mode == "rad" ? this.to : Angle.rad(this.to);
    }
}
class EntityRotationLerpDevice extends AngleBasedLerpDevice<Entity> {}
class SceneUIRotationLerpDevice extends AngleBasedLerpDevice<SceneUI> {}
class ProgressUIValueLerpDevice extends DualLerpDevice<ProgressUI, number> {
    upd() {
        this.tg.val = lerp(this.from, this.to, this.alpha);
    }
    end() {}
}
class SizeBasedLerpDevice<P extends AngularPos2D> extends DualLerpDevice<P, [number, number]> {
    constructor(scene: Scene, tg: P, to: [number, number], lerpMode: LerpDeviceLerpMode = "once", rate = 1) {
        super(scene, tg, [tg.width, tg.height], to, lerpMode, rate);
    }
    upd() {
        this.tg.width = lerp(this.from[0], this.to[0], this.alpha);
        this.tg.height = lerp(this.from[1], this.to[1], this.alpha);
    }
    end() {}
}
class WidthBasedLerpDevice<P extends AngularPos2D> extends DualLerpDevice<P, number> {
    constructor(scene: Scene, tg: P, to: number, lerpMode: LerpDeviceLerpMode = "once", rate = 1) {
        super(scene, tg, tg.width, to, lerpMode, rate);
    }
    upd() {
        this.tg.width = lerp(this.from, this.to, this.alpha);
    }
    end() {}
}
class HeightBasedLerpDevice<P extends AngularPos2D> extends DualLerpDevice<P, number> {
    constructor(scene: Scene, tg: P, to: number, lerpMode: LerpDeviceLerpMode = "once", rate = 1) {
        super(scene, tg, tg.height, to, lerpMode, rate);
    }
    upd() {
        this.tg.height = lerp(this.from, this.to, this.alpha);
    }
    end() {}
}
class EntitySizeLerpDevice extends SizeBasedLerpDevice<Entity> {}
class SceneUISizeLerpDevice extends SizeBasedLerpDevice<SceneUI> {}
class EntityWidthLerpDevice extends WidthBasedLerpDevice<Entity> {}
class SceneUIWidthLerpDevice extends WidthBasedLerpDevice<SceneUI> {}
class EntityHeightLerpDevice extends HeightBasedLerpDevice<Entity> {}
class SceneUIHeightLerpDevice extends HeightBasedLerpDevice<SceneUI> {}
/**
 * A pixel.
 * @since v0.0.0
 */
class Pixel {
    r: number; g: number; b: number; a: number;
    constructor(pxl: { r: number, g: number, b: number, a: number }) {
        this.r = pxl.r;
        this.g = pxl.g;
        this.b = pxl.b;
        this.a = pxl.a;
    }
    static from(data: ImageData | ImageDataArray): Pixel {
        if(data instanceof ImageData) {
            return Pixel.from(data.data);
        } else {
            return new Pixel({ r: data[0], g: data[1], b: data[2], a: data[3] });
        }
    }
}
function SoundOptionsIsSOD(o: SoundOptions): o is SoundOptionsDeprecated {
    return "mime" in o;
}
/**
 * An audio source.
 * 
 * Used to play a variety of sounds.
 * @since v0.0.0
 */
class Sound {
    src: string; mime?: AudioMIME; aud: HTMLAudioElement;
    /**
     * The constructor for sounds.
     * 
     * This is the newer constructor (>=v1.0.4).
     * @param opts The options for this `Sound`.
     */
    constructor(opts: SoundOptions);
    /**
     * The constructor for sounds.
     * 
     * This is the older constructor (<=v1.0.3).
     * @param opts The options for this `Sound`.
     * @deprecated Since v1.0.4. No longer supported.
     */
    constructor(opts: SoundOptionsDeprecated);
    constructor(opts: SoundOptions) {
        this.src = opts.src;
        this.aud = new Audio();
        if(SoundOptionsIsSOD(opts)) {
            this.mime = opts.mime;
            const source = document.createElement("source");
            source.src = this.src;
            source.type = this.mime.startsWith("audio") ? this.mime : `audio/${this.mime}`;
            this.aud.appendChild(source);
        } else {
            this.aud.src = this.src;
        }
    }
    play() {
        this.aud.play();
    }
    stop() {
        this.aud.pause();
    }
    /**
     * Fires a one-shot player for this sound.
     * 
     * Creates a clone of this `Sound` object and plays it.
     */
    fire() {
        clone(this).play();
    }
    pause() {
        this.aud.pause();
    }
    get time(): number {
        return this.aud.currentTime;
    }
    set time(t: number) {
        this.aud.currentTime = t;
    }
    get len(): number {
        return this.aud.duration;
    }
    static from(opts: SoundOptions): Sound {
        return new Sound(opts);
    }
    get vol(): number {
        return this.aud.volume;
    }
    set vol(vol: number) {
        this.aud.volume = vol;
    }
    /**
     * Promises a new `Promise` that is automatically resolved when `aud` is completed.
     * @returns A `Promise` that resolves on end.
     */
    done() {
        return new Promise((resolve) => {
            const e = () => {
                this.aud.removeEventListener("ended", e);
                resolve(null);
            }
            this.aud.addEventListener("ended", e);
        });
    }
    /**
     * Loops this `Sound` for the specified amount of times.
     * 
     * Returns a `SoundLoop` controller.
     * 
     * When `count` is a non-finite value (such as `Infinity`), it does not subtract from the
     * continued looping count. Instead, it continues looping indefinitely.
     * @param count The amount of times to repeat (may be non-finite, like `Infinity`).
     * @returns A `SoundLoop` controller.
     */
    loop(count: number) {
        return new SoundLoop(this, count);
    }
    static boost(opts: SoundOptions) {
        return new BoostSound(opts);
    }
    static spatial(opts: SoundOptions, atc: Entity, rec: Entity) {
        return new SpatialSound(new Sound(opts), atc, rec);
    }
}
/**
 * Boosted (gain-enhanced) sound.
 * 
 * Connects directly into the volume controls with a `GainNode`.
 */
class BoostSound extends Sound {
    gain: GainNode;
    ctx: AudioContext;
    track: MediaElementAudioSourceNode;
    constructor(opts: SoundOptions) {
        super(opts);
        this.ctx = new AudioContext();
        this.gain = this.ctx.createGain();
        this.track = this.ctx.createMediaElementSource(this.aud);
        this.track.connect(this.gain);
        this.gain.connect(this.ctx.destination);
    }
    get vol() {
        return this.gain.gain.value;
    }
    set vol(newVolume: number) {
        this.gain.gain.value = newVolume;
    }
    play() {
        this.ctx.resume();
    }
    stop() {
        this.ctx.suspend();
    }
    pause() {
        this.stop();
    }
}
/**
 * An implementation of spatialized sound.
 * 
 * When the update is called, the sound's volume is changed, such that it is equal
 * to the distance between the attached entity and the observing (receiver) entity.
 * 
 * The sound's volume is clamped to 0-1.
 */
class SpatialSound implements Renderable {
    src: Sound;
    atc: Entity;
    rec: Entity;
    method: UnboundedNormalCalcMethod;
    scale?: number;
    /**
     * Constructs a spatialized sound.
     * @param src The source sound.
     * @param attached The entity that this is attached to.
     * @param receiver The entity that will be listening for the sound.
     * @param method The method to use for calculating unbounded normal. (default "tanh")
     * @param scale The scale to be passed into the calculation for unbounded normal. (default undefined)
     */
    constructor(src: Sound, attached: Entity, receiver: Entity, method?: UnboundedNormalCalcMethod, scale?: number) {
        this.src = src;
        this.atc = attached;
        this.rec = receiver;
        this.method = method ?? "tanh";
        this.scale = scale;
    }
    update() {
        this.src.vol = clamp(normUnb(Vector.dist(this.atc.getPos(), this.rec.getPos()), this.method, this.scale), 0, 1);
    }
    render() {}
}
/**
 * An extention of spatialized sound.
 * 
 * When the update is called, the sound's volume is changed, such that it is equal
 * to the distance between the attached entity and the observing (receiver) entity.
 * 
 * The sound's volume is left unclamped.
 */
class BoostSpatialSound implements Renderable {
    src: BoostSound;
    atc: Entity;
    rec: Entity;
    /**
     * Constructs a spatialized sound.
     * @param src The source sound.
     * @param attached The entity that this is attached to.
     * @param receiver The entity that will be listening for the sound.
     */
    constructor(src: BoostSound, attached: Entity, receiver: Entity) {
        this.src = src;
        this.atc = attached;
        this.rec = receiver;
    }
    update() {
        this.src.vol = Vector.dist(this.atc.getPos(), this.rec.getPos());
    }
    render() {}
}
class SoundLoop {
    count: number;
    pre: boolean;
    tgs: Sound;
    constructor(tgs: Sound, count: number) {
        this.count = count;
        this.pre = false;
        this.tgs = tgs;
    }
    /**
     * Kills (aborts) the active loop.
     */
    kill() {
        this.pre = true;
    }
    loop() {
        if(this.pre || this.count <= 0) return;
        if(Number.isFinite(this.count)) {
            this.count--;
        }
        this.tgs.play();
        this.tgs.done().then(() => this.loop());
    }
}
class SoundQueue extends Array<Sound> {
    active: boolean;
    cur?: Sound;
    constructor() {
        super();
        this.active = false;
        this.cur = undefined;
    }
    add(...sounds: Sound[]): void;
    add(sound: Sound, count: number): void;
    add(sound: Sound, count?: number | Sound, ...sounds: Sound[]) {
        if(typeof count == "number") {
            for(let i = 0; i < count; i++) {
                super.push(sound);
            }
        } else {
            super.push(sound);
            if(count) super.push(count);
            super.push(...sounds);
        }
    }
    async play() {
        if(this.active) return;
        this.active = true;
        while(this.active && this.length > 0) {
            // Peek at the first sound in the queue
            this.cur = this[0];
            this.cur.play();
            await this.cur.done();
            // If stopped while playing, break out before removing
            if(!this.active) break;
            // Remove the completed sound from the front of the queue
            const c = this.shift(); 
            if(c) {
                ArrayUtil.rm(this, c);
            }
        }
        this.cur = undefined;
        this.active = false;
    }
    stop() {
        this.active = false;
        if(this.cur) {
            this.cur.stop();
            this.cur = undefined;
        }
    }
}
/**
 * An image.
 * 
 * Shorthand for `HTMLImageElement`.
 * @since v0.0.0
 */
class Img {
    static config: ImgConfig;
    img: HTMLImageElement;
    constructor(src: string) {
        this.img = new Image();
        this.rebuild(src);
    }
    rebuild(src: string) {
        this.img.src = this.#realSrc(src);
    }
    #realSrc(src: string): string {
        const root = Img.config.get("root");
        if(!root || root.length == 0) return src;
        return `${root}${root.endsWith("/") ? "" : "/"}${src}`;
    }
    static from(src: string): Img {
        return new Img(src);
    }
    get w() {
        return this.img.width;
    }
    get h() {
        return this.img.height;
    }
}
class BoundImg extends Img implements Renderable {
    weld: Entity;
    scene: Scene;
    constructor(welding: Entity, scene: Scene, src: string) {
        super(src);
        this.weld = welding;
        this.scene = scene;
    }
    update() {}
    render() {
        this.scene.img(this, this.weld.x, this.weld.y, this.weld.width, this.weld.height);
    }
}
/**
 * A component to store various elements.
 * @since v0.0.0
 */
class Items {
    items: Entity[];
    constructor() {
        this.items = [];
    }
    add(...items: Entity[]) {
        this.items.push(...items);
        items.forEach(i => i.consume("added", new PhantomAddedEvent()));
    }
    rm(...items: Entity[]) {
        for(const item of items) {
            if(this.has(item)) {
                this.items.splice(this.idxOf(item), 1);
                item.consume("removed", new PhantomRemovedEvent());
            }
        }
    }
    has(...items: Entity[]): boolean {
        return ArrayUtil.has(this.items, ...items);
    }
    idxOf(item: Entity): number {
        return this.items.indexOf(item);
    }
    filter(cb: PredicateEntity): Entity[] {
        return this.items.filter(cb);
    }
    forEach(cb: CallbackEntity) {
        this.items.forEach(cb);
    }
    at(i: number): Entity | undefined {
        return this.items[i];
    }
    find(cb: FindPredicateEntity): Entity | undefined {
        return this.items.find(cb);
    }
    some(cb: PredicateEntity): boolean {
        return this.items.some(cb);
    }
}
type FontSizeAbsolute = "xx-small" | "x-small" | "small" | "medium" | "large" | "x-large" | "xx-large" | "xxx-large";
type FontSizeRelative = "larger" | "smaller";
type RelativeSizeUnit<U extends string> = `${number}${U}`;
type RelativeSizeUnitCap = RelativeSizeUnit<"cap">;
type RelativeSizeUnitCh = RelativeSizeUnit<"ch">;
type RelativeSizeUnitEm = RelativeSizeUnit<"em">;
type RelativeSizeUnitEx = RelativeSizeUnit<"ex">;
type RelativeSizeUnitIc = RelativeSizeUnit<"ic">;
type RelativeSizeUnitLh = RelativeSizeUnit<"lh">;
type RelativeSizeUnitRcap = RelativeSizeUnit<"rcap">;
type RelativeSizeUnitRch = RelativeSizeUnit<"rch">;
type RelativeSizeUnitRem = RelativeSizeUnit<"rem">;
type RelativeSizeUnitRex = RelativeSizeUnit<"rex">;
type RelativeSizeUnitRic = RelativeSizeUnit<"ric">;
type RelativeSizeUnitRlh = RelativeSizeUnit<"rlh">;
type RelativeSizeFont = RelativeSizeUnitCap | RelativeSizeUnitCh | RelativeSizeUnitEm |
    RelativeSizeUnitEx | RelativeSizeUnitIc | RelativeSizeUnitLh |
    RelativeSizeUnitRcap | RelativeSizeUnitRch | RelativeSizeUnitRem |
    RelativeSizeUnitRex | RelativeSizeUnitRic | RelativeSizeUnitRlh;
type RelativeViewportSizeUnitVh = RelativeSizeUnit<"vh">;
type RelativeViewportSizeUnitVw = RelativeSizeUnit<"vw">;
type RelativeViewportSizeUnitVmax = RelativeSizeUnit<"vmax">;
type RelativeViewportSizeUnitVmin = RelativeSizeUnit<"vmin">;
type RelativeViewportSizeUnitVb = RelativeSizeUnit<"vb">;
type RelativeViewportSizeUnitVi = RelativeSizeUnit<"vi">;
type RelativeSizeViewport = RelativeViewportSizeUnitVh | RelativeViewportSizeUnitVw | RelativeViewportSizeUnitVmax |
    RelativeViewportSizeUnitVmin | RelativeViewportSizeUnitVb | RelativeViewportSizeUnitVi;
type RelativeContainerSizeUnitCqw = RelativeSizeUnit<"cqw">;
type RelativeContainerSizeUnitCqh = RelativeSizeUnit<"cqh">;
type RelativeContainerSizeUnitCqi = RelativeSizeUnit<"cqi">;
type RelativeContainerSizeUnitCqb = RelativeSizeUnit<"cqb">;
type RelativeContainerSizeUnitCqmim = RelativeSizeUnit<"cqmin">;
type RelativeContainerSizeUnitCqmax = RelativeSizeUnit<"cqmax">;
type RelativeSizeContainer = RelativeContainerSizeUnitCqw | RelativeContainerSizeUnitCqh | RelativeContainerSizeUnitCqi |
    RelativeContainerSizeUnitCqb | RelativeContainerSizeUnitCqmim | RelativeContainerSizeUnitCqmax;
type AbsoluteSizeUnitPx = RelativeSizeUnit<"px">;
type AbsoluteSizeUnitCm = RelativeSizeUnit<"cm">;
type AbsoluteSizeUnitMm = RelativeSizeUnit<"mm">;
type AbsoluteSizeUnitQ = RelativeSizeUnit<"Q">;
type AbsoluteSizeUnitIn = RelativeSizeUnit<"in">;
type AbsoluteSizeUnitPc = RelativeSizeUnit<"pc">;
type AbsoluteSizeUnitPt = RelativeSizeUnit<"pt">;
type AbsoluteSize = AbsoluteSizeUnitPx | AbsoluteSizeUnitCm | AbsoluteSizeUnitMm |
    AbsoluteSizeUnitQ | AbsoluteSizeUnitIn | AbsoluteSizeUnitPc |
    AbsoluteSizeUnitPt;
type RelativeSize = RelativeSizeFont | RelativeSizeViewport | RelativeSizeContainer | AbsoluteSize;
interface SceneFont {
    style?: "normal" | "italic" | "oblique";
    variant?: CanvasFontVariantCaps;
    weight?: "normal" | "bold" | "lighter" | "bolder" | number;
    stretch?: CanvasFontStretch;
    /**
     * The size of the font.
     * 
     * A number will be converted to Npx.
     * @since v1.2.0
     */
    size: FontSizeAbsolute | FontSizeRelative | RelativeSize | number;
    lineHeight?: "normal" | number;
    family: string;
}
type FontStyle = SceneFont["style"];
type FontVariant = SceneFont["variant"];
type FontWeight = SceneFont["weight"];
type FontStretch = SceneFont["stretch"];
type FontSize = SceneFont["size"];
type FontLineHeight = SceneFont["lineHeight"];
type FontFamily = SceneFont["family"];
type FittingMode = "none" | "shrink" | "grow" | "fill";
/**
 * A generic identifier for `Entity`-type, `SceneUI`-type or `Renderable`-type.
 */
type GenericIdentifier = "ent" | "ui" | "rend";
type DrawMethod = "f" | "s";
/**
 * Dictates a temporary value change, cleaned up afterwards to the original value.
 */
interface Temporary<T, K extends keyof T> {
    /**
     * What key is being assigned to.
     */
    key: K;
    /**
     * The original value (prior the assignment of the new value).
     */
    old: T[K];
    /**
     * Takes and assumes a new value for the key-value pair referenced by the key
     * and returns a reference to this `Temporary` implementation.
     * 
     * Either done during construction (such as by `Scene`) or following return;
     * see specific implementation documentation for details.
     * @param newValue The new value to be assigned onto the parent.
     * @returns A reference to this `Temporary`.
     */
    take(newValue: T[K]): Temporary<T, K>;
    /**
     * Completes an action, passing the parent taking the action in as a parameter
     * and returning a reference to this `Temporary` implementation.
     * @param thenRun The function to run, taking the parent that is managing the temporary change.
     * @returns A reference to this `Temporary`.
     */
    then(thenRun: (parent: T) => void): Temporary<T, K>;
    /**
     * Completes the temporary exchange and swaps the new value
     * with the previous, old value.
     */
    done(): void;
}
interface WrapHandle<T extends Event> {
    event: T;
}
// handles down-up simulated drag
interface DragWrapHandle extends WrapHandle<MouseEvent> {
    pos0: Vector;
    pos1: Vector;
    diff: Vector;
}
type WrapHandler<E extends Event, T extends WrapHandle<E>> = (handler: T) => void;
type GCO = CanvasRenderingContext2D["globalCompositeOperation"];
interface RenderingHints {
    next: Vector;
    view: boolean;
}
/**
 * The root canvas to display content.
 * 
 * Since v2.2.18, methods that end in `""` *fill*,
 * and methods that end in `"s"` *stroke*.
 * 
 * Since v2.2.19, methods that end in `"c"` assume the
 * last color applied, such that the color is `this.color`.
 * @since v0.0.0
 * @example Fill vs Stroke methods.
 * ```
 * const scene = new Scene({ canvas: "hello" });
 * // rect will be at (0, 0), 10px wide, 10px tall and red
 * // filling a rect
 * scene.rect(0, 0, 10, 10, "red");
 * // stroking a rect
 * scene.rects(0, 0, 10, 10, "red");
 * ```
 * @example Color-assuming method.
 * ```
 * const scene = new Scene({ canvas: "hello" });
 * // apply a red color
 * scene.color = "red";
 * // rect will be at (0, 0), 10px wide, 10px tall and red
 * // filling a rect (assuming color)
 * scene.rectc(0, 0, 10, 10);
 * // stroking a rect (assuming color)
 * scene.rectsc(0, 0, 10, 10);
 * ```
 */
class Scene {
    static config: SceneConfig;
    /**
     * This was used in v1.0.18.2 briefly.
     * 
     * It was used to determine whether an unload listener already existed.
     * 
     * It has been since replaced.
     * @since v1.0.18.2
     * @deprecated Since v1.0.19. Opted to using `Config.get` instead.
     */
    static unloadListenerCreated: boolean = false;
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    items: Entity[];
    evStore: Store<EventType, EventHandle[]>;
    lvlStore: Store<string, Level>;
    mousePos: Vector;
    runtime: Runtime;
    comps: Store<PhantomSceneCompType, SceneComp>;
    evMng: SceneEventManager;
    fol?: Entity;
    ui: SceneUI[];
    fontControl: SceneFont;
    misc: Renderable[];
    post: Function[];
    dualRuntime: Runtime;
    scaleX: number;
    scaleY: number;
    /**
     * Controls the global offset.
     * 
     * Assigning an offset value would shift everything `goff.x` right
     * and `goff.y` down.
     */
    goff: Vector;
    scrnshk?: ScreenShake;
    light: Light[];
    /**
     * The preferred `Scene` constructor.
     * 
     * Takes the still-in-use `SceneOptions` interface.
     * @param opts The options.
     * @since v0.0.0
     */
    constructor(opts: SceneOptions);
    /**
     * The less preferred `Scene` constructor.
     * 
     * Takes the new `SquareSceneOptions` interface.
     * @param opts The options.
     * @since v3.6.0
     */
    constructor(opts: SquareSceneOptions);
    constructor(opts: SceneOptions | SquareSceneOptions) {
        if(typeof opts.canvas == "string") {
            opts.canvas = document.getElementById(opts.canvas);
        }
        if(!opts.canvas) throw new NoCanvasError();
        this.canvas = opts.canvas instanceof HTMLCanvasElement ? opts.canvas : opts.canvas as HTMLCanvasElement;
        if("w" in opts && opts.w) this.canvas.width = opts.w;
        if("h" in opts && opts.h) this.canvas.height = opts.h;
        if("cssW" in opts && opts.cssW) this.canvas.style.width = opts.cssW;
        if("cssH" in opts && opts.cssH) this.canvas.style.height = opts.cssH;
        if("sqr" in opts && opts.sqr) {
            this.canvas.width = opts.sqr;
            this.canvas.height = opts.sqr;
        }
        if(opts.border) this.canvas.style.border = opts.border;
        const ctx = this.canvas.getContext("2d");
        if(!ctx) throw new NoContextError();
        this.ctx = ctx;
        this.items = [];
        this.evStore = new Store();
        this.lvlStore = new Store();
        this.mousePos = new Vector(0, 0);
        window.addEventListener("mousemove", (e) => {
            this.mousePos = this.mouseAt(e);
        });
        this.runtime = new Runtime();
        this.comps = new Store();
        this.evMng = new SceneEventManager(this, this.evStore);
        this.ui = [];
        this.fontControl = {
            size: 10,
            family: "sans-serif"
        };
        this.misc = [];
        this.post = [];
        this.dualRuntime = new Runtime();
        this.scaleX = 1;
        this.scaleY = 1;
        this.goff = new Vector();
        this.light = [];
    }
    get width(): number {
        return this.canvas.width;
    }
    set width(w: number) {
        this.canvas.width = w;
    }
    get cssWidth(): string {
        return this.canvas.style.width;
    }
    set cssWidth(w: string) {
        this.canvas.style.width = w;
    }
    get height(): number {
        return this.canvas.height;
    }
    set height(h: number) {
        this.canvas.height = h;
    }
    get cssHeight(): string {
        return this.canvas.style.height;
    }
    set cssHeight(h: string) {
        this.canvas.style.height = h;
    }
    add(...items: Entity[]) {
        ArrayUtil.add(this.items, ...items);
    }
    addIf(predicate: PredicateEntity, ...items: Entity[]) {
        ArrayUtil.add(this.items, ...items.filter(predicate));
    }
    addIfNotHas(...items: Entity[]) {
        this.addIf(i => !this.has(i), ...items);
    }
    addUI(...items: SceneUI[]) {
        ArrayUtil.add(this.ui, ...items);
    }
    addUIIf(predicate: Predicate<SceneUI>, ...items: SceneUI[]) {
        ArrayUtil.add(this.ui, ...items.filter(predicate));
    }
    addUIIfNotHas(...items: SceneUI[]) {
        this.addUIIf(u => !this.hasUI(u), ...items);
    }
    addLight(...items: Light[]) {
        ArrayUtil.add(this.light, ...items);
    }
    addLightIf(predicate: Predicate<Light>, ...items: Light[]) {
        ArrayUtil.add(this.light, ...items.filter(predicate));
    }
    addLightIfNotHas(...items: Light[]) {
        this.addLightIf(i => !this.hasLight(i), ...items);
    }
    isClean(value: any): value is Clean {
        return "clean" in value && typeof value.clean == "function";
    }
    __globalOnRemove<T extends Entity | SceneUI | Light | Renderable>(init: T, then?: Callback<T>, index?: number, src?: T[]) {
        if(this.isClean(init)) {
            init.clean();
        }
        if(then && index && src) {
            then(init, index, src);
        }
    }
    rm(...items: Entity[]) {
        this.rmx(() => {}, ...items);
    }
    rmx(removed: Callback<Entity>, ...items: Entity[]) {
        ArrayUtil.rmx(this.items, (e, i, a) => {
            this.__globalOnRemove(e, removed, i, a);
        }, ...items);
    }
    rmUI(...items: SceneUI[]) {
        this.rmUIx(() => {}, ...items);
    }
    rmUIx(removed: Callback<SceneUI>, ...items: SceneUI[]) {
        ArrayUtil.rmx(this.ui, (e, i, a) => {
            this.__globalOnRemove(e, removed, i, a);
        }, ...items);
    }
    rmLight(...items: Light[]) {
        this.rmLightx(() => {}, ...items);
    }
    rmLightx(removed: Callback<Light>, ...items: Light[]) {
        ArrayUtil.rmx(this.light, (e, i, a) => {
            this.__globalOnRemove(e, removed, i, a);
        }, ...items);
    }
    has(...items: Entity[]): boolean {
        return ArrayUtil.has(this.items, ...items);
    }
    hasUI(...items: SceneUI[]): boolean {
        return ArrayUtil.has(this.ui, ...items);
    }
    hasLight(...items: Light[]) {
        return ArrayUtil.has(this.light, ...items);
    }
    idxOf(item: Entity): number {
        return this.items.indexOf(item);
    }
    idxOfUI(item: SceneUI): number {
        return this.ui.indexOf(item);
    }
    idxOfLight(item: Light) {
        return this.light.indexOf(item);
    }
    filter(cb: PredicateEntity): Entity[] {
        return this.items.filter(cb);
    }
    filterByComp(...comps: PhantomCompType[]) {
        return this.filter(x => x.uses(...comps));
    }
    deepFilter(cb: PredicateEntity) {
        this.items = this.filter(cb);
    }
    filterUI(cb: Predicate<SceneUI>): SceneUI[] {
        return this.ui.filter(cb);
    }
    deepFilterUI(cb: Predicate<SceneUI>) {
        this.ui = this.filterUI(cb);
    }
    filterMisc(cb: Predicate<Renderable>) {
        return this.misc.filter(cb);
    }
    deepFilterMisc(cb: Predicate<Renderable>) {
        this.misc = this.filterMisc(cb);
    }
    filterLight(cb: Predicate<Light>) {
        return this.light.filter(cb);
    }
    on<K extends EventType, E extends HTMLElementEventMap[K]>(name: K, handle: (event: E) => void) {
        this.evMng.on(name, handle as EventHandle);
    }
    off<K extends EventType, E extends HTMLElementEventMap[K]>(name: K, handle?: (event: E) => void) {
        this.evMng.off(name, handle as EventHandle);
    }
    getImgData(pos: Vector): ImageData {
        return this.ctx.getImageData(pos.x, pos.y, 1, 1);
    }
    setImgData(pos: Vector, data: ImageData) {
        this.ctx.putImageData(data, pos.x, pos.y);
    }
    getPixel(pos: Vector): Pixel {
        return Pixel.from(this.getImgData(pos));
    }
    setPixel(pos: Vector, rgba: Pixel) {
        const d = this.getImgData(pos);
        d.data[0] = rgba.r;
        d.data[1] = rgba.g;
        d.data[2] = rgba.b;
        d.data[3] = rgba.a;
        this.setImgData(pos, d);
    }
    forEach(cb: CallbackEntity) {
        this.items.forEach(cb);
    }
    forEachUI(cb: Callback<SceneUI>) {
        this.ui.forEach(cb);
    }
    getLvl(lvlName: string): Level | undefined {
        return this.lvlStore.get(lvlName);
    }
    setLvl(lvlName: string, lvl: Level) {
        this.lvlStore.set(lvlName, lvl);
    }
    hasLvl(lvlName: string): boolean {
        return this.lvlStore.has(lvlName);
    }
    delLvl(lvlName: string) {
        this.lvlStore.del(lvlName);
    }
    loadLvl(lvlName: string) {
        const lvl = this.lvlStore.get(lvlName);
        if(lvl) this.items = lvl.items;
    }
    lvl(): Level {
        const lvl = new Level();
        lvl.items = this.items;
        return lvl;
    }
    demote(color: GFill): FillStyle {
        return objIs(color, Color) ? color.toHex() : color;
    }
    get color(): FillStyle {
        return this.ctx.fillStyle;
    }
    set color(color: GFill) {
        // reduce color to hex
        // if it is a Color
        this.ctx.fillStyle = this.demote(color);
    }
    get colorsk(): FillStyle {
        return this.ctx.strokeStyle;
    }
    set colorsk(color: GFill) {
        this.ctx.strokeStyle = this.demote(color);
    }
    get sksize() {
        return this.ctx.lineWidth;
    }
    set sksize(size: number) {
        this.ctx.lineWidth = size;
    }
    get alpha(): number {
        return this.ctx.globalAlpha;
    }
    set alpha(alpha: number) {
        this.ctx.globalAlpha = alpha;
    }
    img(img: HTMLImageElement | Img, x: number, y: number, w: number, h: number) {
        this.draw(objIs(img, HTMLImageElement) ? img : img.img, x, y, w, h);
    }
    drawImg(path: string, x: number, y: number, w: number, h: number) {
        this.img(new Img(path), x, y, w, h);
    }
    /**
     * The more generic version of an image draw.
     * 
     * Does not explicity take an image, but rather a `CanvasImageSource`.
     * @param src The source of the image.
     * @param x The x coord.
     * @param y The y coord.
     * @param w The width.
     * @param h The height.
     */
    draw(src: CanvasImageSource, x: number, y: number, w: number, h: number) {
        this.ctx.drawImage(src, x, y, w, h);
    }
    __detm(m: DrawMethod, f1: Function, f2: Function) {
        if(m == "f") f1();
        else f2();
    }
    __detmc(m: DrawMethod, c1: GFill, c2: GFill, f1: Function, f2: Function) {
        this.__detm(m, () => {
            this.color = c1;
            f1();
        }, () => {
            this.colorsk = c2;
            f2();
        });
    }
    __detmcr(m: DrawMethod, c: GFill, f1: Function, f2: Function) {
        this.__detmc(m, c, c, f1, f2);
    }
    __detmfs(m: DrawMethod, c: GFill) {
        this.__detmcr(m, c, () => this.ctx.fill(), () => this.ctx.stroke());
    }
    __rect(x: number, y: number, w: number, h: number, c: GFill, m: DrawMethod) {
        this.__detmcr(m, c, () => this.ctx.fillRect(x, y, w, h), () => this.ctx.strokeRect(x, y, w, h));
    }
    /**
     * Fills a rect at `(x, y)` with dimensions `w`x`h`.
     * 
     * Filled color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param w The width.
     * @param h The height.
     * @param color The fill color.
     */
    rect(x: number, y: number, w: number, h: number, color: GFill) {
        this.__rect(x, y, w, h, color, "f");
    }
    /**
     * Fills a rect at `(x, y)` with dimensions `w`x`h`.
     * 
     * Filled color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param w The width.
     * @param h The height.
     */
    rectc(x: number, y: number, w: number, h: number) {
        this.rect(x, y, w, h, this.color);
    }
    /**
     * Strokes a rect at `(x, y)` with dimensions `w`x`h`.
     * 
     * Stroked color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param w The width.
     * @param h The height.
     * @param color The stroke color.
     */
    rects(x: number, y: number, w: number, h: number, color: GFill) {
        this.__rect(x, y, w, h, color, "s");
    }
    /**
     * Strokes a rect at `(x, y)` with dimensions `w`x`h`.
     * 
     * Stroked color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param w The width.
     * @param h The height.
     * @param color The stroke color.
     */
    rectsc(x: number, y: number, w: number, h: number) {
        this.rects(x, y, w, h, this.color);
    }
    bg(color: GFill) {
        this.rect(0, 0, this.width, this.height, color);
    }
    ray(origin: Vector, angle: number, dist: number, color: GFill) {
        this.colorsk = color;
        this.ctx.beginPath();
        this.ctx.moveTo(origin.x, origin.y);
        this.ctx.lineTo(origin.x + Math.cos(angle) * dist, origin.y + Math.sin(angle) * dist);
        this.ctx.stroke();
    }
    lnTo(pos: Vector, color: GFill): void;
    lnTo(x: number, y: number, color: GFill): void;
    lnTo(xp: number | Vector, yc: number | GFill, c?: GFill) {
        if(c) this.color = c;
        else if(typeof yc != "number") this.color = yc;
        this.lncTo(xp as any, yc as any);
    }
    lncTo(pos: Vector): void;
    lncTo(x: number, y: number): void;
    lncTo(xp: number | Vector, y?: number) {
        if(objIs(xp, Vector)) {
            this.ctx.lineTo(xp.x, xp.y);
        } else if(typeof y == "number") {
            this.ctx.lineTo(xp, y);
        }
    }
    ln(points: Vector[], color: GFill) {
        this.color = color;
        this.ctx.beginPath();
        this.ctx.moveTo(points[0].x, points[0].y);
        for(let i = 1; i < points.length; i++) this.ctx.lineTo(points[i].x, points[i].y);
        this.ctx.stroke();
    }
    lnsk(points: Vector[], color: GFill) {
        this.colorsk = color;
        this.ctx.beginPath();
        this.ctx.moveTo(points[0].x, points[0].y);
        for(let i = 1; i < points.length; i++) this.ctx.lineTo(points[i].x, points[i].y);
        this.ctx.stroke();
    }
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }
    update() {
        if(this.scrnshk) this.scrnshk.update();
        this.forEach(i => i.update());
        this.forEachUI(u => u.update());
        this.misc.forEach(m => m.update());
        this.testCols();
    }
    testCols() {
        const len = this.items.length;
        for(let i = 0; i < len; i++) {
            for(let j = 0; j < len; j++) {
                if(i == j) continue;
                const a = this.items[i];
                const b = this.items[j];
                // if both a and b are using legacy
                // collision detection, then run legacy
                // instead of modern
                // (only works if both using)
                if(a && b) if((a.legCol && b.legCol) ? isColLegacy(a, b) : isCol(a, b)) a.collide(b);
            }
        }
    }
    __applyScrnshk() {
        if(this.scrnshk) {
            this.goto(this.width / 2 + this.scrnshk.x, this.height / 2 + this.scrnshk.y);
            this.rot(this.scrnshk.rot);
            this.goto(-this.width / 2, -this.height / 2);
        }
    }
    renderOne(i: Entity) {
        this.rectRotd(i.x, i.y, i.width, i.height, i.rot, i.color, i.colorsk, i.sksize);
        i.child.forEach(c => {
            this.rectRotd(c.x, c.y, c.width, c.height, c.rot, c.color, c.colorsk, i.x, i.y);
        });
    }
    renderShook(i: Entity) {
        this.save();
        this.__applyScrnshk();
        this.renderOne(i);
        this.res();
    }
    __renderEnts() {
        this.save();
        this.__applyScrnshk();
        this.items.forEach(i => {
            this.rectRotd(i.x, i.y, i.width, i.height, i.rot, i.color, i.colorsk, i.sksize);
            i.child.forEach(c => {
                this.rectRotd(c.x, c.y, c.width, c.height, c.rot, c.color, c.colorsk, i.sksize, i.x, i.y);
            });
        });
        this.res();
    }
    __renderUI() {
        // UI will be rendered in a fixed position
        this.ui.forEach(u => {
            // test if it should also render a rectangle (true, by default)
            if(u.rendRect) {
                this.ctx.save();
                const w2 = u.width / 2;
                const h2 = u.height / 2;
                this.ctx.translate(u.x + w2, u.y + h2);
                this.ctx.rotate(u.rot);
                this.alpha = u.alpha;
                this.rect(-w2, -h2, u.width, u.height, u.color);
                this.rects(-w2, -h2, u.width, u.height, u.colorsk);
                this.ctx.restore();
            }
            // for other rendering (other than a core rectangle)
            // call the UI's render method
            u.render();
        });
    }
    __renderMisc() {
        // render misc items
        this.misc.forEach(m => m.render());
    }
    __renderBake() {
        // bake lights
        this.light.forEach(l => l.render());
    }
    render() {
        this.__renderBake();
        this.__renderEnts();
        this.__renderUI();
        this.__renderMisc();
    }
    /**
     * Supplies the offset position as a rendering hint.
     * @returns The offset position.
     */
    offHint(obj: Entity, offEx = new Vector()) {
        let ox = 0;
        let oy = 0;
        if(this.fol) {
            const fx = this.fol.x + this.fol.width / 2;
            const fy = this.fol.y + this.fol.height / 2;
            ox = this.width / 2 - fx;
            oy = this.height / 2 - fy;
        }
        const dx = obj.x + ox + offEx.x + this.goff.x;
        const dy = obj.y + oy + offEx.y + this.goff.y;
        return new Vector(dx, dy);
    }
    /**
     * Runs a rendering pass.
     * 
     * Adapted from the now deprecated `rectRotd`.
     * @param obj The object to source.
     * @param offEx Additional offset.
     */
    pass(obj: Entity, offEx = new Vector()) {
        this.save();
        this.objRot(obj, obj.rot, offEx);
        const nx = -obj.width / 2;
        const ny = -obj.height / 2;
        this.scale(this.scaleX, this.scaleY);
        Geom4Map[obj.geom].render(obj.withAll([["x", nx], ["y", ny]]), this);
        this.res();
    }
    objRot(obj: Entity, rot: number, offEx = new Vector()) {
        const { x, y } = this.offHint(obj, offEx);
        this.goto(x + obj.width / 2, y + obj.height / 2);
        this.rot(rot);
    }
    /**
     * Test for OSND (Off-Screen No-Draw).
     */
    osnd(obj: Entity, offEx = new Vector()) {
        const { x, y } = this.offHint(obj, offEx);
        if(Scene.config.get("osnd") === true) {
            const sw = obj.width * Math.abs(this.scaleX);
            const sh = obj.height * Math.abs(this.scaleY);
            const cos = Math.abs(Math.cos(obj.rot));
            const sin = Math.abs(Math.sin(obj.rot));
            const bw = sw * cos + sh * sin;
            const bh = sw * sin + sh * cos;
            const cx = x + obj.width / 2;
            const cy = y + obj.height / 2;
            // off-screen no draw check
            // if the x-coord is less than 0 or more than width
            // or the y-coord is less than 0 or more than height
            // then it is not on the canvas
            if (
                cx + bw / 2 < 0 ||
                cx - bw / 2 > this.width ||
                cy + bh / 2 < 0 ||
                cy - bh / 2 > this.height
            ) {
                return this.res();
            }
        }
    }
    rectRotd(ex: number, ey: number, w: number, h: number, rot: number, color: GFill, colorsk: GFill, sksize: number, offX: number = 0, offY: number = 0) {
        let ox = 0;
        let oy = 0;
        if(this.fol) {
            const fcx = this.fol.x + this.fol.width / 2;
            const fcy = this.fol.y + this.fol.height / 2;
            ox = this.width / 2 - fcx;
            oy = this.height / 2 - fcy;
        }
        const dx = ex + ox + offX + this.goff.x;
        const dy = ey + oy + offY + this.goff.y;
        this.ctx.save();
        const w2 = w / 2;
        const h2 = h / 2;

        this.ctx.translate(dx + w2, dy + h2);
        this.ctx.rotate(rot);

        const nx = -w2;
        const ny = -h2;

        // Off-screen check
        if(Scene.config.get("osnd") == true) {
            const sw = w * Math.abs(this.scaleX);
            const sh = h * Math.abs(this.scaleY);

            const cos = Math.abs(Math.cos(rot));
            const sin = Math.abs(Math.sin(rot));

            const bw = sw * cos + sh * sin;
            const bh = sw * sin + sh * cos;

            const cx = dx + w2;
            const cy = dy + h2;

            // off-screen no draw check
            // if the x-coord is less than 0 or more than width
            // or the y-coord is less than 0 or more than height
            // then it is not on the canvas
            if (
                cx + bw / 2 < 0 ||
                cx - bw / 2 > this.width ||
                cy + bh / 2 < 0 ||
                cy - bh / 2 > this.height
            ) {
                return this.ctx.restore();
            }
        }

        this.ctx.scale(this.scaleX, this.scaleY);
        this.rect(nx, ny, w, h, color);
        this.sksize = sksize;
        this.rects(nx, ny, w, h, colorsk);
        this.ctx.restore();
    }
    __appendPost(func?: Function) {
        if(func) this.postAdd(func);
    }
    __getAbsoluteUpdater() {
        return () => {
            this.update();
            this.clear();
            this.__runPostFuncs();
            this.__sortByLayer();
            this.render();
        }
    }
    __getDualUpdaterPrimary() {
        return () => {
            this.update();
            this.__runPostFuncs();
        }
    }
    __getDualUpdaterSecondary() {
        return () => {
            this.clear();
            this.__sortByLayer();
            this.render();
        }
    }
    __startRuntime(fn: Function, postUpd?: Function) {
        this.__appendPost(postUpd);
        this.runtime.start(fn);
    }
    start(postUpd?: Function) {
        this.__startRuntime(this.__getAbsoluteUpdater(), postUpd);
    }
    __startDualSecondary() {
        this.dualRuntime.start(this.__getDualUpdaterSecondary());
    }
    /**
     * Starts a dual runtime process.
     * 
     * Initates the primary `runtime` with the updating function.
     * 
     * Runs a background process on `dualRuntime` to re-render.
     * @param postUpd A post-update function.
     */
    startDual(postUpd?: Function) {
        this.__startRuntime(this.__getDualUpdaterPrimary(), postUpd);
        this.__startDualSecondary();
    }
    __fixedRuntime(fn: Function, intervalTiming: number, postUpd?: Function) {
        this.__appendPost(postUpd);
        this.runtime.fixed(fn, intervalTiming);
    }
    fixed(intervalTiming: number, postUpd?: Function) {
        this.__fixedRuntime(this.__getAbsoluteUpdater(), intervalTiming, postUpd);
    }
    /**
     * Runs a dual runtime process.
     * 
     * Starts an updating process on the fixed channel, as denoted by `intervalTiming`.
     * 
     * Runs a background re-rendering process process on `dualRuntime`.
     * 
     * Used to prevent the "laggy" effect that comes with a fixed update, per rendering not being able to update fast enough.
     * 
     * Runs the re-render process every frame.
     * @param intervalTiming The update timing.
     * @param postUpd A post-update function.
     */
    fixedDual(intervalTiming: number, postUpd?: Function) {
        this.__fixedRuntime(this.__getDualUpdaterPrimary(), intervalTiming, postUpd);
        this.__startDualSecondary();
    }
    __runPostFuncs() {
        this.post.forEach(f => f());
    }
    stop() {
        this.runtime.stop();
    }
    stopDual() {
        this.stop();
        this.dualRuntime.stop();
    }
    save() {
        this.ctx.save();
    }
    res() {
        this.ctx.restore();
    }
    goto(x: number, y: number): void;
    goto(newPosition: Vector): void;
    goto(xp: number | Vector, yx?: number) {
        const x = objIs(xp, Vector) ? xp.x : xp;
        const y = objIs(xp, Vector) ? xp.y : yx as number;
        this.ctx.translate(x, y);
    }
    rot(rotation: number) {
        this.ctx.rotate(rotation);
    }
    saveScene(file: string) {
        const s = new SaveJSON(file);
        s.save(this, 4);
    }
    saveLvl(lvlName: string, file: string) {
        const s = new SaveJSON(file);
        s.save(this.getLvl(lvlName), 4);
    }
    fScrOn() {
        this.canvas.requestFullscreen();
    }
    fScrOff() {
        document.exitFullscreen();
    }
    pLockOn() {
        this.canvas.requestPointerLock();
    }
    pLockOff() {
        document.exitPointerLock();
    }
    get delta(): number {
        return this.runtime.delta;
    }
    use<K extends PhantomSceneCompType, T extends PhantomSceneCompOptionsMap[K]>(c: K, opts?: T) {
        if(this.uses(c)) throw new AlreadyUsingError();
        const _opts = opts ?? {};
        this.comps.set(c, new (PhantomSceneCompRecord[c])(this, _opts));
    }
    unuse(c: PhantomSceneCompType) {
        this.comps.del(c);
    }
    uses(c: PhantomSceneCompType): boolean {
        return this.comps.has(c);
    }
    comp<K extends PhantomSceneCompType, T extends PhantomSceneCompMap[K]>(c: K): T {
        return this.comps.get(c) as T;
    }
    bounds(): DOMRect {
        return this.canvas.getBoundingClientRect();
    }
    mouseAt(e: MouseEvent): Vector {
        const rect = this.bounds();
        const sx = this.width / rect.width;
        const sy = this.height / rect.height;
        return new Vector((e.clientX - rect.left) * sx, (e.clientY - rect.top) * sy);
    }
    clickFScrOn() {
        this.on("click", () => this.fScrOn());
    }
    clickFScrOff() {
        this.off("click", () => this.fScrOn());
    }
    clickPLockOn() {
        this.on("click", () => this.pLockOn());
    }
    clickPLockOff() {
        this.off("click", () => this.pLockOn());
    }
    __listenOn(e: EventType, h: EventHandle) {
        this.canvas.addEventListener(e, h);
    }
    __listenOff(e: EventType, h: EventHandle) {
        this.canvas.removeEventListener(e, h);
    }
    toDataURL(format: string = "image/png", quality: number = 1): string {
        return this.canvas.toDataURL(format, quality);
    }
    /**
     * Creates a screenshot of the canvas.
     * 
     * Uses the canvas's content as the image content.
     * @param file The file name.
     * @param format The image format to use.
     * @param quality The quality (if avaliable) to use.
     */
    screenshot(file: string, format: string = "image/png", quality: number = 1) {
        const save = new Save({
            mime: format,
            file,
            ext: format.split("/")[1]
        });
        save.trigger(this.toDataURL(format, quality));
    }
    /**
     * Creates a screenshot of the canvas.
     * 
     * Uses the canvas's content (filtering elements of types present in `hideList`) as the image content.
     * 
     * Creates a clone, removing elements of type present in `hideList` off-screen, then orphans the clone.
     * @param file The file name.
     * @param hideList Elements to be hidden from the final screenshot.
     * @param format The image format to use.
     * @param quality The quality (if avaliable) to use.
     */
    screenshotWith(file: string, hideList: GenericIdentifier[] = [], format = "image/png", quality = 1) {
        const orphan = clone(this);
        // lose elements of type
        // since deepFilter with false
        // with filter everything
        // we lose all objects
        if(hideList.includes("ent")) orphan.deepFilter(() => false);
        if(hideList.includes("ui")) orphan.deepFilterUI(() => false);
        if(hideList.includes("rend")) orphan.deepFilterMisc(() => false);
        // force another render pass
        orphan.render();
        orphan.screenshot(file, format, quality);
    }
    find(cb: FindPredicateEntity): Entity | undefined {
        return this.items.find(cb);
    }
    #tagTest(ent: Entity, tagName: Tag | string): boolean {
        if(objIs(tagName, Tag)) {
            return ArrayUtil.has(ent.tags, tagName);
        } else {
            return ent.tags.some((t) => t.test(tagName));
        }
    }
    findByTag(tagName: Tag | string): Entity | undefined {
        return this.find((e): e is Entity => this.#tagTest(e, tagName));
    }
    hasByTag(tagName: Tag | string): boolean {
        return this.some((e) => this.#tagTest(e, tagName));
    }
    some(cb: PredicateEntity) {
        return this.items.some(cb);
    }
    /**
     * Returns the rotation between two entites.
     * 
     * Utilizes `Vector.rotBtwn` to calculate.
     * @param a The first entity.
     * @param b The second entity.
     * @returns The rotation between the two.
     * @since v1.0.16
     */
    rotBtwn(a: Entity, b: Entity): number {
        return Vector.rotBtwn(a.getPos(), b.getPos());
    }
    /**
     * Returns the rotation between the specified entity and the mouse.
     * @param ent The entity to test.
     * @returns The rotation from the entity to the mouse.
     */
    rotToMouse(ent: Entity): number {
        const pos = ent.getPos();
        const dir = new Vector(this.mousePos.x, this.mousePos.y);
        return Math.atan2(dir.y - pos.y, dir.x - pos.x);
    }
    style(styles: CSSStyleDeclaration) {
        Object.assign(this.canvas.style, styles);
    }
    center(): Vector {
        return new Vector(this.width / 2, this.height / 2);
    }
    clientCenter(): Vector {
        return new Vector(this.canvas.clientWidth / 2, this.canvas.clientHeight / 2);
    }
    onScrn(vec: Vector, w: number, h: number) {
        const x = vec.x + w;
        const y = vec.y + h;
        return x >= 0 && x <= this.width && y >= 0 && y <= this.height;
    }
    follow(ent: Entity) {
        this.fol = ent;
    }
    unfollow() {
        this.fol = undefined;
    }
    __text(text: string, x: number, y: number, color: GFill, m: DrawMethod, maxWidth?: number) {
        this.__detmcr(m, color, () => this.ctx.fillText(text, x, y, maxWidth), () => this.ctx.strokeText(text, x, y, maxWidth));
    }
    /**
     * Fills text at `(x, y)` with a max width of `maxWidth` (if specified).
     * 
     * Filled color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param color The fill color.
     * @param maxWidth The maximum width.
     */
    text(text: string, x: number, y: number, color: GFill, maxWidth?: number) {
        this.__text(text, x, y, color, "f", maxWidth);
    }
    /**
     * Fills text at `(x, y)` with a max width of `maxWidth` (if specified).
     * 
     * Filled color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param maxWidth The maximum width.
     */
    textc(text: string, x: number, y: number, maxWidth?: number) {
        this.text(text, x, y, this.color, maxWidth);
    }
    /**
     * Strokes text at `(x, y)` with a max width of `maxWidth` (if specified).
     * 
     * Stroked color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param color The stroke color.
     * @param maxWidth The maximum width.
     */
    texts(text: string, x: number, y: number, color: GFill, maxWidth?: number) {
        this.__text(text, x, y, color, "s", maxWidth);
    }
    /**
     * Strokes text at `(x, y)` with a max width of `maxWidth` (if specified).
     * 
     * Stroked color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param maxWidth The maximum width.
     */
    textsc(text: string, x: number, y: number, maxWidth?: number) {
        this.texts(text, x, y, this.color, maxWidth);
    }
    get align(): CanvasTextAlign {
        return this.ctx.textAlign;
    }
    set align(align: CanvasTextAlign) {
        this.ctx.textAlign = align;
    }
    get font(): string {
        return this.ctx.font;
    }
    set font(font: string | SceneFont) {
        if(typeof font == "string") {
            this.ctx.font = font;
        } else {
            this.ctx.font = `${font.style ?? "normal"} ${font.variant ?? "normal"} ${font.weight ?? "normal"} ${font.stretch ?? "normal"} ${font.size} ${font.lineHeight ?? "normal"} ${font.family}`;
        }
    }
    // useFont(size: FontSize): void;
    // useFont(size: FontSize, family: FontFamily): void;
    // useFont(style: Real<FontStyle>, size: FontSize, family: FontFamily): void;
    // useFont(style: Real<FontStyle>, variant: Real<FontVariant>, size: FontSize, family: FontFamily): void;
    // useFont(style: Real<FontStyle>, weight: Real<FontWeight>, size: FontSize, family: FontFamily): void;
    // useFont(style: Real<FontStyle>, stretch: Real<FontStretch>, size: FontSize, family: FontFamily): void;
    // useFont(variant: Real<FontVariant>, size: FontSize, family: FontFamily): void;
    // useFont(weight: Real<FontWeight>, size: FontSize, family: FontFamily): void;
    // useFont(stretch: Real<FontStretch>, size: FontSize, family: FontFamily): void;
    // useFont(lineHeight: Real<FontLineHeight>, size: FontSize, family: FontFamily): void;
    // useFont(): void;
    // useFont() {}
    get fontSize(): FontSize {
        return this.fontControl.size;
    }
    set fontSize(size: FontSize) {
        this.fontControl.size = size;
        this.#buildFont();
    }
    get fontFamily(): FontFamily {
        return this.fontControl.family;
    }
    set fontFamily(family: FontFamily) {
        this.fontControl.family = family;
        this.#buildFont();
    }
    get baseline(): CanvasTextBaseline {
        return this.ctx.textBaseline;
    }
    set baseline(baseline: CanvasTextBaseline) {
        this.ctx.textBaseline = baseline;
    }
    get fontStyle(): FontStyle {
        return this.fontControl.style;
    }
    set fontStyle(style: Real<FontStyle>) {
        this.fontControl.style = style;
        this.#buildFont();
    }
    get fontVariant(): FontVariant {
        return this.fontControl.variant;
    }
    set fontVariant(variant: Real<FontVariant>) {
        this.fontControl.variant = variant;
        this.#buildFont();
    }
    get fontWeight(): FontWeight {
        return this.fontControl.weight;
    }
    set fontWeight(weight: Real<FontWeight>) {
        this.fontControl.weight = weight;
        this.#buildFont();
    }
    get fontStretch(): FontStretch {
        return this.fontControl.stretch;
    }
    set fontStretch(stretch: Real<FontStretch>) {
        this.fontControl.stretch = stretch;
        this.#buildFont();
    }
    get fontLineHeight(): FontLineHeight {
        return this.fontControl.lineHeight;
    }
    set fontLineHeight(lineHeight: Real<FontLineHeight>) {
        this.fontControl.lineHeight = lineHeight;
        this.#buildFont();
    }
    #buildFont() {
        this.font = this.fontControl;
    }
    mouseInRect(rectPos: Vector, rectW: number, rectH: number): boolean {
        return Vector.inRect(this.mousePos, rectPos, rectW, rectH);
    }
    __frustum(x: number, y: number, r0: number, r1: number, h: number, c: GFill, m: DrawMethod, lw: number) {
        const topY = y - h;
        this.penDown();
        // 1. Draw Bottom Base (flat line in side view)
        this.ctx.moveTo(x - r0, y);
        this.ctx.lineTo(x + r0, y);

        // 2. Draw Side Slope Right
        this.ctx.lineTo(x + r1, topY);

        // 3. Draw Top Base (flat line)
        this.ctx.lineTo(x - r1, topY);

        // 4. Close path (Side Slope Left)
        this.penUp();
        this.sksize = lw;
        this.__detmfs(m, c);
    }
    frustum(x: number, y: number, r0: number, r1: number, h: number, fillColor: GFill, lineWidth?: number) {
        this.__frustum(x, y, r0, r1, h, fillColor, "f", lineWidth ?? 2);
    }
    frustums(x: number, y: number, r0: number, r1: number, h: number, strokeColor: GFill, lineWidth?: number) {
        this.__frustum(x, y, r0, r1, h, strokeColor, "s", lineWidth ?? 2);
    }
    __tri(p0: Vector, p1: Vector, p2: Vector, color: GFill, m: DrawMethod) {
        this.ctx.beginPath();
        this.ctx.moveTo(p0.x, p0.y);
        this.ctx.lineTo(p1.x, p1.y);
        this.ctx.lineTo(p2.x, p2.y);
        this.ctx.closePath();
        this.__detmfs(m, color);
    }
    /**
     * Fills a triangle with left-point `p0`, right-point `p1` and top-point `p2`.
     * 
     * Filled color is `color`.
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param p2 The top-coord.
     * @param color The fill color.
     */
    tri(p0: Vector, p1: Vector, p2: Vector, color: GFill) {
        this.__tri(p0, p1, p2, color, "f");
    }
    /**
     * Fills a triangle with left-point `p0`, right-point `p1` and top-point `p2`.
     * 
     * Filled color is this color (`this.color`).
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param p2 The top-coord.
     */
    tric(p0: Vector, p1: Vector, p2: Vector) {
        this.tri(p0, p1, p2, this.color);
    }
    /**
     * Strokes a triangle with left-point `p0`, right-point `p1` and top-point `p2`.
     * 
     * Stroked color is `color`.
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param p2 The top-coord.
     * @param color The stroke color.
     */
    tris(p0: Vector, p1: Vector, p2: Vector, color: GFill) {
        this.__tri(p0, p1, p2, color, "s");
    }
    /**
     * Strokes a triangle with left-point `p0`, right-point `p1` and top-point `p2`.
     * 
     * Stroked color is this color (`this.color`).
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param p2 The top-coord.
     */
    trisc(p0: Vector, p1: Vector, p2: Vector) {
        this.tris(p0, p1, p2, this.color);
    }
    __cone(p0: Vector, p1: Vector, rad: Vector, color: GFill, m: DrawMethod) {
        this.ctx.beginPath();
        this.ctx.moveTo(p0.x, p0.y);
        this.ctx.lineTo(p1.x, p1.y);
        this.ctx.ellipse(p0.x, p1.y, rad.x, rad.y, 0, Math.PI, 0, true);
        this.ctx.lineTo(p0.x, p0.y);
        this.ctx.closePath();
        this.__detmfs(m, color);
    }
    /**
     * Fills a cone from `p0` to `p1` with a radius of `rad`.
     * 
     * Filled color is `color`.
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param rad The radius.
     * @param color The fill color.
     */
    cone(p0: Vector, p1: Vector, rad: Vector, color: GFill) {
        this.__cone(p0, p1, rad, color, "f");
    }
    /**
     * Fills a cone from `p0` to `p1` with a radius of `rad`.
     * 
     * Filled color is this color (`this.color`).
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param rad The radius.
     */
    conec(p0: Vector, p1: Vector, rad: Vector) {
        this.cone(p0, p1, rad, this.color);
    }
    /**
     * Strokes a cone from `p0` to `p1` with a radius of `rad`.
     * 
     * Stroked color is `color`.
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param rad The radius.
     * @param color The stroke color.
     */
    cones(p0: Vector, p1: Vector, rad: Vector, color: GFill) {
        this.__cone(p0, p1, rad, color, "s");
    }
    /**
     * Strokes a cone from `p0` to `p1` with a radius of `rad`.
     * 
     * Stroked color is this color (`this.color`).
     * @param p0 The left-coord.
     * @param p1 The right-coord.
     * @param rad The radius.
     */
    conesc(p0: Vector, p1: Vector, rad: Vector) {
        this.cones(p0, p1, rad, this.color);
    }
    addMisc(...items: Renderable[]) {
        ArrayUtil.add(this.misc, ...items);
    }
    rmMisc(...items: Renderable[]) {
        this.rmMiscx(() => {}, ...items);
    }
    rmMiscx(removed: Callback<Renderable>, ...items: Renderable[]) {
        ArrayUtil.rmx(this.misc, (e, i, a) => {
            this.__globalOnRemove(e, removed, i, a);
        }, ...items);
    }
    hasMisc(...items: Renderable[]) {
        return ArrayUtil.has(this.misc, ...items);
    }
    postAdd(fn: Function) {
        ArrayUtil.add(this.post, fn);
    }
    postRm(fn: Function) {
        ArrayUtil.rm(this.post, fn);
    }
    postHas(fn: Function) {
        return ArrayUtil.has(this.post, fn);
    }
    __sortByLayer() {
        this.items.sort((a, b) => a.z - b.z);
    }
    *loopLvls() {
        for(const lvl of this.lvlStore.items()) {
            yield lvl[1];
        }
    }
    grow(rw: number, rh: number) {
        const tr = rw / rh;
        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const cr = cw / ch;
        if(cr > tr) {
            this.canvas.height = Math.floor(ch);
            this.canvas.width = Math.floor(ch * tr);
        }
    }
    shrink(rw: number, rh: number) {
        const tr = rw / rh;
        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const cr = cw / ch;
        if(cr < tr) {
            this.canvas.width = Math.floor(cw);
            this.canvas.height = Math.floor(cw / tr);
        }
    }
    set fit(fit: FittingMode) {
        if(fit == "none") return;
        if(fit == "fill") {
            // use WxH as desired dimensions
            // window.innerWidth and window.innerHeight for measurments
            // this.canvas.width = window.innerWidth;
            // this.canvas.height = window.innerHeight;
        }
        if(fit == "grow") {
            // grow WxH to fill, if possible
            // never shrink dimensions
        }
        if(fit == "shrink") {
            // shrink WxH to fill, if possible
            // never grow dimensions
        }
    }
    near(pos: Vector, tolerance: number) {
        return this.items.filter(v => v.getPos().near(pos, tolerance * 2));
    }
    hasByMouse(tolerance: number) {
        return this.items.some((v) => this.mouseInRect(v.getPos(), v.width + tolerance * 2, v.height + tolerance * 2));
    }
    getByMouse(tolerance: number) {
        return this.items.find((v): v is Entity => this.mouseInRect(v.getPos(), v.width + tolerance * 2, v.height + tolerance * 2));
    }
    scale(sx: number, sy: number) {
        this.scaleX = sx;
        this.scaleY = sy;
    }
    __oval(x: number, y: number, rx: number, ry: number, color: GFill, m: DrawMethod) {
        this.ctx.beginPath();
        this.ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI);
        this.__detmfs(m, color);
    }
    /**
     * Fills an oval at `(x, y)` with a x radius of `rx` and y radius of `ry`.
     * 
     * Filled color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param rx The x radius.
     * @param ry The y radius.
     * @param color The fill color.
     */
    oval(x: number, y: number, rx: number, ry: number, color: GFill) {
        this.__oval(x, y, rx, ry, color, "f");
    }
    /**
     * Fills an oval at `(x, y)` with a x radius of `rx` and y radius of `ry`.
     * 
     * Filled color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param rx The x radius.
     * @param ry The y radius.
     */
    ovalc(x: number, y: number, rx: number, ry: number) {
        this.oval(x, y, rx, ry, this.color);
    }
    /**
     * Strokes an oval at `(x, y)` with a x radius of `rx` and y radius of `ry`.
     * 
     * Stroked color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param rx The x radius.
     * @param ry The y radius.
     * @param color The stroke color.
     */
    ovals(x: number, y: number, rx: number, ry: number, color: GFill) {
        this.__oval(x, y, rx, ry, color, "s");
    }
    /**
     * Strokes an oval at `(x, y)` with a x radius of `rx` and y radius of `ry`.
     * 
     * Stroked color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param rx The x radius.
     * @param ry The y radius.
     * @param color The stroke color.
     */
    ovalsc(x: number, y: number, rx: number, ry: number) {
        this.ovals(x, y, rx, ry, this.color);
    }
    /**
     * Fills a circle at `(x, y)` with a radius of `r`.
     * 
     * Filled color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param r The radius.
     * @param color The fill color.
     */
    circ(x: number, y: number, r: number, color: GFill) {
        this.oval(x, y, r, r, color);
    }
    /**
     * Fills a circle at `(x, y)` with a radius of `r`.
     * 
     * Filled color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param r The radius.
     * @param color The fill color.
     */
    circc(x: number, y: number, r: number) {
        this.circ(x, y, r, this.color);
    }
    /**
     * Strokes a circle at `(x, y)` with a radius of `r`.
     * 
     * Stroked color is `color`.
     * @param x The x-coord.
     * @param y The y-coord.
     * @param r The radius.
     * @param color The stroke color.
     */
    circs(x: number, y: number, r: number, color: GFill) {
        this.ovals(x, y, r, r, color);
    }
    /**
     * Strokes a circle at `(x, y)` with a radius of `r`.
     * 
     * Stroked color is this color (`this.color`).
     * @param x The x-coord.
     * @param y The y-coord.
     * @param r The radius.
     * @param color The stroke color.
     */
    circsc(x: number, y: number, r: number) {
        this.circs(x, y, r, this.color);
    }
    rgrad(x: number, y: number, r: number, ...stops: (string | [number, string])[]) {
        const g = this.ctx.createRadialGradient(x, y, r, x, y, r);
        for(let i = 0; i < stops.length; i++) if(Array.isArray(stops)) g.addColorStop(stops[i][0] as number, stops[i][1]); else g.addColorStop(i, stops[i]);
        return g;
    }
    col(e: Entity) {
        return this.items.some(x => x != e && isCol(e, x));
    }
    /**
     * Creates and returns an implementation of the `Temporary` interface.
     * 
     * Does **not** assign a value.
     * @param key The key to assign to.
     * @returns A `Temporary` implementation.
     */
    temp<T extends keyof Scene>(key: T): Temporary<Scene, T>;
    /**
     * Creates and returns an implementation of the `Temporary` interface.
     * 
     * Applies a `take` call upon construction.
     * @param key The key to assign to.
     * @param newValue The new value to be assigned.
     * @returns A `Temporary` implementation.
     */
    temp<T extends keyof Scene>(key: T, newValue: Scene[T]): Temporary<Scene, T>;
    temp<T extends keyof Scene>(key: T, newValue?: Scene[T]) {
        // have to trick TS here
        // due to this error:
        // Type 'Scene[T]' is not assignable to type 'this[T]'.
        // Type 'Scene' is not assignable to type 'this'.
        // 'Scene' is assignable to the constraint of type 'this', but 'this' could be instantiated with a different subtype of constraint 'Scene'.
        const self = this as Scene;
        // have to declare instead of direct return
        // since some methods have return-self
        const tmp: Temporary<Scene, T> = {
            key,
            old: self[key],
            take: (v) => {
                self[key] = v;
                return tmp;
            },
            then: (run) => {
                run(self);
                return tmp;
            },
            done: () => {
                self[key] = tmp.old;
            }
        };
        // apply `take` when `newValue` exists
        if(newValue) tmp.take(newValue);
        return tmp;
    }
    /**
     * Renders Markdown (MD) text.
     * 
     * Uses Regular Expression (RegExp) matching to extract groups of bold and italic.
     * 
     * Support headers (`# header`, `## header 2`), bold (`**bold**`) and italic (`*italic*`).
     * @param text The text to draw.
     * @param startX The starting x.
     * @param startY The starting y.
     * @param maxWidth The maximum displayable width.
     * @param lineSpacing The spacing between each newline.
     */
    md(text: string, startX: number, startY: number, maxWidth?: number, lineSpacing = 1.4) {
        this.ctx.save();
        const lines = text.split("\n");
        let cy = startY;
        // Default configuration base
        const bFS = 16;
        const bFF = "Arial, sans-serif";
        lines.forEach(line => {
            // 1. Detect Block-Level Elements (Headers)
            let isHeader1 = false;
            let isHeader2 = false;
            let cleanLine = line;

            if(line.startsWith("# ")) {
                isHeader1 = true;
                cleanLine = line.substring(2);
            } else if(line.startsWith("## ")) {
                isHeader2 = true;
                cleanLine = line.substring(3);
            }
            // Set contextual typography traits per block
            let csize = bFS;
            let isBoldBlock = false;
            if(isHeader1) {
                csize = bFS * 2; // 32px
                isBoldBlock = true;
            } else if(isHeader2) {
                csize = bFS * 1.5; // 24px
                isBoldBlock = true;
            }
            this.ctx.fillStyle = "#000000"; // Default text color
            // 2. Tokenize the line for inline text elements (Bold / Italic)
            // Tokenizer regex splits by ** or * while capturing the delimiters
            const tokens = cleanLine.split(/(\*\*|\*)/g);
            let activeBold = isBoldBlock;
            let activeItalic = false;
            interface WF {
                text: string;
                bold: boolean;
                italic: boolean;
                fontSize: number;
            }
            // Structure formatting chunks for line-wrapping math
            let wf: WF[] = [];

            for(let i = 0; i < tokens.length; i++) {
                const token = tokens[i];
                if(token == "**") {
                    if(!isBoldBlock) activeBold = !activeBold; // Toggle unless overridden by header
                } else if(token == "*") {
                    activeItalic = !activeItalic;
                } else if(token.length > 0) {
                    // Break text segment down into individual words to manage wrapping boundary limits
                    const words = token.split(/(\s+)/);
                    words.forEach(word => {
                        if(word.length > 0) {
                            wf.push({
                                text: word,
                                bold: activeBold,
                                italic: activeItalic,
                                fontSize: csize
                            });
                        }
                    });
                }
            }
            // 3. Measure & Wrap Tokens into Screen-Fitting Lines
            let lineBuffer: (WF & { width: number })[] = [];
            let clw = 0;
            let mlh = csize;
            const styleMod = (wf: WF, fontFamily: string) => {
                this.ctx.font = `${wf.bold && wf.italic ? "bold italic " : wf.bold ? "bold " : wf.italic ? "italic " : ""}${wf.fontSize}px ${fontFamily}`;
            }
            const renderRow = (ctx: CanvasRenderingContext2D, lineItems: typeof lineBuffer, startX: number, y: number, fontFamily: string) => {
                let currentX = startX;

                lineItems.forEach(item => {
                    styleMod(item, fontFamily);
                    ctx.textBaseline = "top";
                    ctx.fillText(item.text, currentX, y);
                    currentX += item.width; // Advance cursor position horizontally
                });
            }
            wf.forEach(item => {
                // Apply transient state to safely tap canvas text-metrics measurements
                styleMod(item, bFF);
                const metrics = this.ctx.measureText(item.text);
                // Check if word forces wrap over available layout boundary width
                if(clw + metrics.width > (maxWidth ?? Infinity) && clw > 0) {
                    // Flush wrapped block line down onto context surface
                    renderRow(this.ctx, lineBuffer, startX, cy, bFF);
                    cy += mlh * lineSpacing;
                    // Clear state contexts tracking current line composition
                    lineBuffer = [];
                    clw = 0;
                    mlh = item.fontSize;
                }
                lineBuffer.push({ ...item, width: metrics.width });
                clw += metrics.width;
                if(item.fontSize > mlh) {
                    mlh = item.fontSize;
                }
            });

            // Flush remaining trailing segments within line block execution lifecycle
            if(lineBuffer.length > 0) {
                renderRow(this.ctx, lineBuffer, startX, cy, bFF);
                cy += mlh * lineSpacing;
            } else if(line.length == 0) {
                // Fallback rule creating explicit vertical empty space for carriage returns
                cy += bFS * lineSpacing;
            }
        });
        this.ctx.restore();
    }
    onClick(handle: EventHandle<PointerEvent>) {
        this.on("click", handle);
    }
    offClick(handle: EventHandle<PointerEvent>) {
        this.off("click", handle);
    }
    onMDown(handle: EventHandle<MouseEvent>) {
        this.on("mousedown", handle);
    }
    offMDown(handle: EventHandle<MouseEvent>) {
        this.off("mousedown", handle);
    }
    onMUp(handle: EventHandle<MouseEvent>) {
        this.on("mouseup", handle);
    }
    offMUp(handle: EventHandle<MouseEvent>) {
        this.off("mouseup", handle);
    }
    onDrag(handle: WrapHandler<MouseEvent, DragWrapHandle>) {
        let wrap: Partial<DragWrapHandle> = {};
        this.on("mousedown", (e) => {
            wrap.pos0 = this.mouseAt(e);
        });
        this.on("mouseup", (e) => {
            wrap.pos1 = this.mouseAt(e);
            wrap.diff = wrap.pos1.sub(wrap.pos0 as Vector);
            wrap.event = e;
            handle(wrap as Required<typeof wrap>);
        });
    }
    get gco() {
        return this.ctx.globalCompositeOperation;
    }
    set gco(operation: GCO) {
        this.ctx.globalCompositeOperation = operation;
    }
    isVisible(object: Entity) {
        return this.has(object) && this.onScrn(object.getPos(), object.width, object.height);
    }
    isVisibleUI(object: SceneUI) {
        return this.hasUI(object) && this.onScrn(object.pos(), object.width, object.height);
    }
    isVisibleMisc(object: Renderable & PositionedContainer) {
        return this.hasMisc(object) && this.onScrn(new Vector(object.x, object.y), object.width, object.height);
    }
    visible() {
        return this.filter(x => this.isVisible(x));
    }
    visibleUI() {
        return this.filterUI(x => this.isVisibleUI(x));
    }
    visibleMisc() {
        return this.filterMisc(x => "x" in x && "y" in x && typeof x.x == "number" && typeof x.y == "number" && "width" in x && typeof x.width == "number" && "height" in x && typeof x.height == "number" && this.isVisibleMisc(x as Renderable & PositionedContainer));
    }
    drop() {
        this.items = [];
    }
    dropUI() {
        this.ui = [];
    }
    dropMisc() {
        this.misc = [];
    }
    order() {
        this.items.sort((a, b) => b.z - a.z);
    }
    penDown() {
        this.ctx.beginPath();
    }
    penUp() {
        this.ctx.closePath();
    }
    fill() {
        this.ctx.fill();
    }
    stroke() {
        this.ctx.stroke();
    }
}
interface ScreenShakeOptions {
    trauma: number;
    decay: number;
    frq: number;
    time: number;
    mx: number;
    my: number;
    mr: number;
    x: number;
    y: number;
    scene: Scene;
}
class ScreenShake {
    trauma: number;
    decay: number;
    frq: number;
    time: number;
    mx: number;
    my: number;
    mr: number;
    x: number;
    y: number;
    bx: number;
    by: number;
    rot: number;
    perlin: Perlin;
    scene: Scene;
    constructor(opts: ScreenShakeOptions) {
        this.trauma = opts.trauma;
        this.decay = opts.decay;
        this.frq = opts.frq;
        this.time = opts.time;
        this.mx = opts.mx;
        this.my = opts.my;
        this.mr = opts.mr;
        this.x = opts.x;
        this.y = opts.y;
        this.bx = opts.x;
        this.by = opts.y;
        this.rot = 0;
        this.perlin = new Perlin();
        this.scene = opts.scene;
    }
    add(amount: number) {
        this.trauma = Math.min(1.0, this.trauma + amount);
    }
    update() {
        if(this.trauma > 0) {
            // 1. Decay trauma over time
            this.trauma = Math.max(0, this.trauma - this.decay * (this.scene.delta / 1000));
            // 2. Advance time through the noise landscape
            this.time += this.scene.delta * this.frq;
            // 3. Trauma squared for the non-linear punch feel
            const shakePower = this.trauma * this.trauma;
            // 4. Sample noise using unique tracking coordinates per axis
            const moveX = this.perlin.noise(this.time, 1.5);
            const moveY = this.perlin.noise(this.time, 3.7);
            const roll  = this.perlin.noise(this.time, 7.2);
            // 5. Compute real screen offsets
            this.x = this.bx + moveX * this.mx * shakePower;
            this.y = this.by + moveY * this.my * shakePower;
            this.rot = roll * this.mr * shakePower;
        } else {
            // Calm state
            this.x = this.bx;
            this.y = this.by;
            this.rot = 0;
        }
    }
}
/**
 * A collection of items.
 * 
 * Can be used as a `Preset` for `Scene`.
 * @since v0.0.0
 */
class Level {
    items: Entity[];
    constructor() {
        this.items = [];
    }
    add(...items: Entity[]) {
        ArrayUtil.add(this.items, ...items);
    }
    rm(...items: Entity[]) {
        ArrayUtil.rm(this.items, ...items);
    }
    has(...items: Entity[]): boolean {
        return ArrayUtil.has(this.items, ...items);
    }
    idxOf(item: Entity): number {
        return this.items.indexOf(item);
    }
    filter(cb: Callback<unknown>): Entity[] {
        return this.items.filter(cb);
    }
    forEach(cb: CallbackEntity) {
        this.items.forEach(cb);
    }
    find(cb: FindPredicateEntity): Entity | undefined {
        return this.items.find(cb);
    }
    save(file: string) {
        const s = new SaveJSON(file);
        s.save(this, 4);
    }
}
/**
 * A class for saving content.
 * @since v0.0.0
 */
class Save {
    file: string; mime: string; ext: string;
    constructor(opts: SaveOptions) {
        this.file = opts.file;
        this.mime = opts.mime;
        this.ext = opts.ext;
    }
    /**
     * Triggers the actual download process, provided a URL.
     * @param url The source URL.
     * @since v1.0.17
     */
    trigger(url: string) {
        const a = document.createElement("a");
        document.body.appendChild(a);
        a.href = url;
        a.download = `${this.file}.${this.ext}`;
        a.click();
        document.body.removeChild(a);
    }
    /**
     * Saves a set of content.
     * 
     * Creates a URL.
     * @param cont The file's content.
     * @since v0.0.0
     */
    save(cont: string) {
        const blob = new Blob([cont], { type: this.mime });
        const url = URL.createObjectURL(blob);
        this.trigger(url);
        URL.revokeObjectURL(url);
    }
}
/**
 * An extension class of `Save`.
 * 
 * Used for saving specifically JSON files.
 * @since v0.0.0
 */
class SaveJSON extends Save {
    constructor(file: string) {
        super({ file, mime: "application/json", ext: "json" });
    }
    save(cont: any, indent: number = 4) {
        super.save(Util.str(cont, indent));
    }
}
/**
 * A saved set of attributes for an entity.
 * 
 * Can be applied to an entity later.
 * @since v0.0.0
 */
class Preset {
    atts: { [x: string]: any };
    constructor(ent: Entity) {
        this.atts = {};
        Object.assign(this.atts, ent);
    }
    save(out: string) {
        const s = new SaveJSON(out);
        s.save(this, 4);
    }
    apply(ent: Entity) {
        Object.assign(ent, this.atts);
    }
    new() {
        return new Entity(this.atts);
    }
}
interface AllowHitSelf<T extends boolean> {
    hs: T;
}
class RaycastBase {
    origin: Vector;
    angle: number;
    dist: number;
    scene: Scene;
    ign: Constructor<unknown>[];
    self?: Entity;
    constructor(opts: RaycastOptions);
    constructor(opts: RaycastOptions & AllowHitSelf<false>);
    constructor(opts: NoHitSelfRaycastOptions & AllowHitSelf<true>);
    constructor(opts: RaycastOptions | NoHitSelfRaycastOptions) {
        this.origin = opts.origin;
        this.angle = opts.angle;
        this.dist = opts.dist;
        this.scene = opts.scene;
        this.ign = opts.ign ?? [];
        if("self" in opts) this.self = opts.self;
    }
    dir() {
        return new Vector(Math.cos(this.angle), Math.sin(this.angle));
    }
    cast(onHit: (i: Entity, hit: number, dir: Vector) => void) {
        const dir = this.dir();
        for(const i of this.scene.items) {
            const hit = rayInterRect(this.origin, dir, i, this.scene);
            if(hit && !this.ign.some(c => objIs(i, c))) {
                onHit(i, hit, dir);
            }
        }
    }
}
interface MultiRaycastOptions extends RaycastOptions {
    hits?: number;
}
class MultiRaycast extends RaycastBase {
    hits: number;
    constructor(opts: MultiRaycastOptions) {
        super(opts);
        this.hits = opts.hits ?? Infinity;
    }
    cast(): RaycastIntersecton[] {
        let res: RaycastIntersecton[] = [];
        let h = this.hits;
        super.cast((i, hit, dir) => {
            if(h > 0) {
                res.push(new RaycastIntersecton(hit, i, new Vector(this.origin.x + dir.x * hit, this.origin.y + dir.y * hit)));
            } else return res;
            h--;
        });
        return res;
    }
}
/**
 * A ray in the scene space.
 * @since v0.0.0
 */
class Raycast extends RaycastBase {
    cast(): RaycastIntersecton | null {
        let res: RaycastIntersecton | null = null;
        super.cast((i, hit, dir) => {
            if((!this.self || i != this.self) && (res == null || hit < res.dist)) res = new RaycastIntersecton(hit, i, new Vector(this.origin.x + dir.x * hit, this.origin.y + dir.y * hit));
        });
        return res;
    }
}
interface DebugRayOptions extends RaycastOptions {
    color: string;
    life?: number;
}
class DebugRay extends Raycast implements Renderable {
    color: string;
    life: number;
    constructor(opts: DebugRayOptions) {
        super(opts);
        this.color = opts.color;
        this.life = opts.life ?? Infinity;
        ArrayUtil.add(this.scene.misc, this);
        if(Number.isFinite(this.life)) {
            setTimeout(() => ArrayUtil.rm(this.scene.misc, (this)), this.life);
        }
    }
    update() {}
    render() {
        this.scene.ray(this.origin, this.angle, this.dist, this.color);
    }
}
interface ConeRaycastOptions extends RaycastOptions {
    r0: number;
    r1: number;
    step: number;
}
class ConeRaycast extends RaycastBase {
    r0: number;
    r1: number;
    step: number;
    constructor(opts: ConeRaycastOptions) {
        super(opts);
        this.r0 = opts.r0;
        this.r1 = opts.r1;
        this.step = opts.step;
    }
    cast() {
        let res: RaycastIntersecton | null = null;
        for(let i = this.r0; i < this.r1 + 1; i += this.step) {
            if(res) return res;
            this.angle = Angle.rad(i);
            super.cast((i, hit, dir) => {
                if((res && hit < res.dist) || (res == null)) res = new RaycastIntersecton(hit, i, new Vector(this.origin.x + dir.x * hit, this.origin.y + dir.y * hit));
            });
        }
        return res;
    }
}
interface DebugConeRayOptions extends ConeRaycastOptions, DebugRayOptions {}
class ConeDebugRay extends DebugRay implements Renderable {
    r0: number;
    r1: number;
    step: number;
    constructor(opts: DebugConeRayOptions) {
        super(opts);
        this.r0 = opts.r0;
        this.r1 = opts.r1;
        this.step = opts.step;
    }
    update() {}
    render() {
        for(let i = this.r0; i < this.r1 + 1; i += this.step) {
            this.angle = Angle.rad(i);
            super.render();
        }
    }
}

/**
 * The intersection returned by a `Raycast` collision.
 * @since v0.0.0
 */
class RaycastIntersecton {
    dist: number;
    obj: Entity;
    point: Vector;
    constructor(dist: number, obj: Entity, point: Vector) {
        this.dist = dist;
        this.obj = obj;
        this.point = point;
    }
}
/**
 * Handler for the `Scene` runtime.
 * 
 * Controls the state of the `Scene` rendering.
 * @since v0.0.0
 */
class Runtime {
    processId: number;
    delta: number;
    lastTime: number;
    __isDefinitelyFixed: boolean;
    constructor() {
        this.processId = -1;
        this.delta = 0;
        this.lastTime = 0;
        this.__isDefinitelyFixed = false;
    }
    start(fn: Function) {
        if(this.processId != -1) throw new ExistingProcessError();
        this.lastTime = performance.now();
        const out = () => {
            const now = performance.now();
            this.delta = (now - this.lastTime) / 1000; // seconds
            this.lastTime = now;
            fn();
            this.processId = requestAnimationFrame(out);
        }
        out();
    }
    fixed(fn: Function, intervalTiming: number) {
        if(this.processId != -1) throw new ExistingProcessError();
        this.processId = setInterval(fn, intervalTiming);
        this.__isDefinitelyFixed = true;
    }
    stop() {
        if(this.processId == -1) throw new NoProcessError();
        if(!this.__isDefinitelyFixed) cancelAnimationFrame(this.processId);
        else clearInterval(this.processId);
        this.__isDefinitelyFixed = false;
        this.delta = 0;
        this.processId = -1;
    }
    get started() {
        return this.processId != -1;
    }
}
/**
 * The geometric object root class.
 * @since v0.0.0
 */
class Geom {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
}
/**
 * Represents a rectangle.
 * @since v0.0.0
 */
class GeomRect extends Geom { constructor() { super("rect"); } }
/**
 * Represents a circle.
 * @since v0.0.0
 */
class GeomCircle extends Geom { constructor() { super("circle"); } }
/**
 * Geometry specifiers for Phantom 4 and onward.
 */
interface Geom4 {
    /**
     * Is this a valid instance of this `Geom4`?
     * @param ent The entity to test.
     */
    valid(ent: Entity): boolean;
    /**
     * Is this entity colliding with the other entity?
     * @param a The first entity.
     * @param b The second entity.
     */
    collide(a: Entity, b: Entity): boolean;
    /**
     * How should this `Geom4` be rendered?
     * @param self The owning entity.
     * @param scene The scene reference.
     */
    render(self: Entity, scene: Scene): void;
}
const Geom4Rect: Geom4 = {
    valid() {
        // all entities are rects
        return true;
    },
    collide(a, b) {
        return isCol(a, b);
    },
    render(s, scene) {
        scene.rect(s.x, s.y, s.width, s.height, s.color);
    }
}
const Geom4Map = {
    rect: Geom4Rect
} as const;
class StorageRoot {
    storage: Storage;
    constructor(obj: Storage) {
        this.storage = obj;
    }
    get(k: string): string | null;
    get(k: string, def: string): string;
    get(k: string, def?: string) {
        const r = this.storage.getItem(k);
        return def ? (r ?? def) : r;
    }
    set(k: string, v: any) {
        this.storage.setItem(k, Util.strOf(v));
    }
    has(k: string): boolean {
        return !!this.get(k);
    }
    get len(): number {
        return this.storage.length;
    }
    /**
     * Removes the key provided from the given Storage object if it exists.
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem)
     * @param k The key to remove.
     * @returns The value that was present before removal.
     */
    del(k: string) {
        const v = this.get(k);
        this.storage.removeItem(k);
        return v as string;
    }
    rm(k: string) {
        return this.del(k);
    }
    clear() {
        this.storage.clear();
    }
    /**
     * Creates a key-value pair, when there is no key-value pair there.
     * @param key The key to set.
     * @param value The value to use.
     */
    add(key: string, value: any) {
        if(!this.has(key)) this.set(key, value);
    }
    /**
     * Creates a core pair with the key. (specify type via type annotation)
     * @param key The key to be used.
     */
    keep<T>(key: string): CorePair<T>;
    /**
     * Creates a core pair.
     * 
     * Type can be specified by payload stub.
     * @param key The key to be used.
     * @param Tpayload A payload to specify the type of core pair, for users who implement PhantomJS in JavaScript.
     */
    keep<T>(key: string, Tpayload: T): CorePair<T>;
    keep<T>(key: string, _?: T) {
        return new CorePair<T>(this, key);
    }
}
class CorePair<T> {
    scope: StorageRoot;
    key: string;
    constructor(scope: StorageRoot, key: string) {
        this.scope = scope;
        this.key = key;
    }
    get() {
        return JSON.parse(this.scope.get(this.key) as string) as T;
    }
    set(value: T) {
        this.scope.set(this.key, value);
    }
}
const Local = new StorageRoot(localStorage);
const Session = new StorageRoot(sessionStorage);
/**
 * An implementation of `localStorage`.
 * @since v1.0.2
 * @deprecated Replaced by new `Local` object.
 */
class LocalDeprecated {
    /**
     * Sets a value in `localStorage`.
     * @param k The key.
     * @param v The value.
     * @since v1.0.2
     */
    static set(k: string, v: any) {
        const val = typeof v == "string" ? v : Util.str(v);
        localStorage.setItem(k, val);
    }
    /**
     * Gets a value from `localStorage`.
     * @param k The key.
     * @returns The value (or none, if it does not exist).
     * @since v1.0.2
     */
    static get(k: string): string | null {
        return localStorage.getItem(k);
    }
    /**
     * Returns whether an entry with this key exists.
     * @param k The key.
     * @returns Whether this entry exists.
     * @since v1.0.2
     */
    static has(k: string): boolean {
        return !!this.get(k);
    }
    /**
     * Returns the length of `localStorage`.
     * @since v1.0.2
     */
    static get len(): number {
        return localStorage.length;
    }
    /**
     * Deletes an item.
     * @param k The key.
     * @since v1.0.2
     */
    static del(k: string) {
        localStorage.removeItem(k);
    }
}
/**
 * An implementation of `cookieStore`.
 * @since v1.0.6
 */
class Cookies {
    /**
     * Returns a cookie value.
     * @param k The key to get.
     * @returns The associated cookie (or nothing).
     * @since v1.0.6
     */
    static get(k: string): Promise<CookieListItem | null> {
        return cookieStore.get(k);
    }
    /**
     * Sets a cookie value.
     * @param k The key.
     * @param v The value.
     * @since v1.0.6
     */
    static set(k: string, v: any) {
        cookieStore.set(k, Util.strOf(v));
    }
    /**
     * Returns a list of associated cookie values.
     * @param k The key to get.
     * @returns The values.
     * @since v1.0.6
     */
    static getAll(k: string): Promise<CookieList> {
        return cookieStore.getAll(k);
    }
    /**
     * Deletes a cookie pair.
     * @param k The key.
     * @since v1.0.6
     */
    static del(k: string) {
        cookieStore.delete(k);
    }
}
/**
 * A simple cooldown timer.
 * @since v1.0.5
 */
class Cooldown {
    id: number;
    ready: boolean;
    ms?: number;
    /**
     * A constructor that won't start the cooldown.
     * @since v1.0.6
     */
    constructor();
    /**
     * A constructor that will start the cooldown.
     * @param ms The time to use.
     * @since v1.0.6
     */
    constructor(ms: number);
    /**
     * A constructor that won't start the cooldown, but will set the inital value of the `ready` attribute.
     * @param initalState The inital state of the `ready` attribute.
     * @since v1.0.6
     */
    constructor(initalState: boolean);
    /**
     * A constructor that will start the cooldown and will set the inital value of the `ready` attribute.
     * @param ms The time to use.
     * @param initalState The inital state of the `ready` attribute.
     * @since v1.0.6
     */
    constructor(ms: number, initalState: boolean);
    constructor(msOrState?: number | boolean, msOrState2?: number | boolean) {
        this.id = -1;
        this.ready = false;
        // Use typeof check for the number
        const hasMs = typeof msOrState === "number";
        const hasState = typeof msOrState2 === "boolean";
        if(hasMs && msOrState2 === undefined) {
            this.on(msOrState);
        } else if(typeof msOrState === "boolean" && msOrState2 === undefined) {
            this.ready = msOrState;
        } else if(hasMs && hasState) {
            this.on(msOrState);
            this.ready = msOrState2;
        }
    }
    on(ms: number) {
        if(this.id != -1) throw new ExistingProcessError();
        this.ms = ms;
        this.id = setInterval(() => this.#handle(), ms);
    }
    off() {
        if(this.id == -1) throw new NoProcessError();
        clearInterval(this.id);
        this.id = -1;
    }
    consume() {
        this.ready = false;
    }
    #handle() {
        this.ready = true;
    }
}
type AngleString = `${number}deg` | `${number}rad` | `${number}d` | `${number}r`;
class Angle {
    static deg(rad: number): number {
        return rad * 180 / Math.PI;
    }
    static rad(deg: number): number {
        return deg * Math.PI / 180;
    }
    static toVector(rad: number): Vector {
        return new Vector(Math.cos(rad), Math.sin(rad));
    }
    static vroff(inRadSource: number, roffVal: number) {
        return Angle.toVector(Angle.roff(inRadSource, roffVal));
    }
    static droff(inDegSource: number, roffVal: number) {
        return Angle.roff(Angle.rad(inDegSource), roffVal);
    }
    static vdroff(inDegSource: number, roffVal: number) {
        return Angle.toVector(Angle.droff(inDegSource, roffVal));
    }
    static vsroff(inRadSource: number, roffVal: number, scale: number) {
        return Angle.vroff(inRadSource, roffVal).scale(scale);
    }
    static vsdroff(inDegSource: number, roffVal: number, scale: number) {
        return Angle.vdroff(inDegSource, roffVal).scale(scale);
    }
    /**
     * Returns a random offset angle of `roffVal`, converted to radians.
     * @param inRadSource The source angle (in radians).
     * @param roffVal The amount to offset by (in degrees).
     * @returns An angle +-`roffVal` from `inRadSource` (in radians).
     */
    static roff(inRadSource: number, roffVal: number) {
        return Angle.rad(random(Angle.deg(inRadSource) - roffVal, Angle.deg(inRadSource) + roffVal));
    }
    /**
     * Convert an angle from deg => rad or rad => deg.
     * @param angle The angle string to convert.
     * @returns The opposite angle value.
     */
    static cv(angle: AngleString) {
        if(angle.endsWith("deg")) return this.rad(Number(angle.slice(0, angle.indexOf("d"))));
        return this.deg(Number(angle.slice(0, angle.indexOf("r"))));
    }
}
type ConfigOnValueSetHandler<T> = (k: keyof T, v: T[keyof T]) => void;
class Config<T extends Record<string, any>> {
    config: Store<keyof T, T[keyof T]>;
    /**
     * Fired when a value of this config is changed.
     * @since v1.0.19
     */
    onValueSet?: ConfigOnValueSetHandler<T>;
    constructor() {
        this.config = new Store();
    }

    get<K extends keyof T>(k: K): T[K] | undefined {
        return this.config.get(k);
    }

    set<K extends keyof T>(k: K, v: T[K]) {
        this.config.set(k, v);
        if(this.onValueSet) {
            this.onValueSet(k, v);
        }
    }

    has<K extends keyof T>(k: K): boolean {
        return this.config.has(k);
    }

    del<K extends keyof T>(k: K) {
        this.config.del(k);
    }
}
type ConfigTypeExtract<T> = T extends { vals: readonly any[]} ?
    T["vals"][number] : T extends { type: NumberConstructor} ?
    number : T extends { type: StringConstructor } ?
    string : T extends { type: BooleanConstructor } ?
    boolean : T extends { type: FunctionConstructor } ?
    Function : T extends { type: AbstractConstructor<any> } ? InstanceType<T["type"]> : never;
type ConfigType<T extends Record<string, any>> = {
    [K in keyof T]: ConfigTypeExtract<T[K]>
};
function option<const T extends readonly any[]>(vals: T): { vals: T } {
    return { vals };
}
function prim<T>(type: T): { type: T } {
    return { type };
}
function primNum(): { type: NumberConstructor } {
    return prim(Number);
}
function primString(): { type: StringConstructor } {
    return prim(String);
}
function primBool(): { type: BooleanConstructor } {
    return prim(Boolean);
}
function primFn(): { type: FunctionConstructor } {
    return prim(Function);
}
const SceneConfigMap = {
    /**
     * Controls the displayed resolution (outputted textures width and height).
     * 
     * Resolution is basically a texture's "sharpness" prior application.
     * 
     * Textures (including basic colors) are stretched to fill an entities `width` and `height`.
     * @since v1.0.7
     */
    resolution: option(["1920x1080", "2560x1440", "1280x720", "640x360"]),
    /**
     * Controls the master volume of all audio in this project.
     * 
     * Accepts a value from 0 - 1.
     * 
     * Part of the sound volume control collection.
     * @since v1.0.7
     */
    master: primNum(),
    /**
     * Controls the volume of all music audio in this project.
     * 
     * Any `Sound` with the tag "music" is controlled by this.
     * 
     * Accepts a value from 0 - 1.
     * 
     * Part of the sound volume control collection.
     * @since v1.0.7
     */
    music: primNum(),
    /**
     * Controls the volume of all sound effect audio in this project.
     * 
     * Any `Sound` with the tag "sfx" is controlled by this.
     * 
     * Accepts a value from 0 - 1.
     * 
     * Part of the sound volume control collection.
     * @since v1.0.7
     */
    sfx: primNum(),
    /**
     * Off-screen no draw is useful for preventing overloading of the browser.
     * 
     * When an entity to be drawn will not show up on the canvas, it will not be drawn.
     * 
     * It is highly recommended to leave this enabled.
     * @since v1.0.18
     */
    osnd: primBool(),
    /**
     * This is the handler that is called before the unload of the window.
     * 
     * Assuming it is a value other than `null`, there will be a listener created.
     * 
     * Listener utilizes `BeforeUnloadEvent.returnValue` to display a confirmation popup.
     * @since v1.0.18.2
     */
    unload: primFn(),
    /**
     * Handler for uncaught `ErrorEvent`s.
     * @since v1.0.19
     */
    error: primFn(),
    /**
     * The direction gravity should be facing in (in radians).
     * @since v1.0.27
     */
    gravdir: primNum()
} as const;
type SceneConfigType = ConfigType<typeof SceneConfigMap>;
class SceneConfig extends Config<SceneConfigType> {
    constructor() {
        super();
        this.onValueSet = (k, v) => {
            if(k == "unload" || k == "error") {
                if(typeof v != "function") throw new TypeError(`Handle '${v}' is not a function.`);
                if(k == "unload") {
                    if(Scene.config.get("unload")) return console.warn("There is already an unload listener!");
                    window.addEventListener("beforeunload", (e) => {
                        e.preventDefault();
                        e.returnValue = true;
                        v();
                    });
                } else if(k == "error") {
                    if(Scene.config.get("error")) return console.warn("There is already an error listener!");
                    window.addEventListener("error", (e) => {
                        v(e);
                    });
                }
            }
        }
    }
}
Scene.config = new SceneConfig();
Scene.config.set("resolution", "1920x1080");
Scene.config.set("master", 1);
Scene.config.set("music", 1);
Scene.config.set("sfx", 1);
Scene.config.set("osnd", true);
Scene.config.set("gravdir", Angle.rad(270));
const ImgConfigMap = {
    /**
     * Controls the beginning (pre-pended) folder path to all `src` properties.
     * @since v1.0.7
     * @example
     * ```
     * Img.config.set("root", "assets"); // assuming there was an 'assets/' folder
     * const img = new Img("cool.png"); // this would be transformed to be 'assets/cool.png'
     * ```
     */
    root: primString()
} as const;
type ImgConfigType = ConfigType<typeof ImgConfigMap>;
class ImgConfig extends Config<ImgConfigType> {}
Img.config = new ImgConfig();
Img.config.set("root", "");
const EntityDefaultsMap = {
    /**
     * Controls the x-coordinate.
     * @since v1.0.11
     */
    x: primNum(),
    /**
     * Controls the y-coordinate.
     * @since v1.0.11
     */
    y: primNum(),
    z: primNum(),
    /**
     * Controls the rotation, in radians.
     * @since v1.0.11
     */
    rot: primNum(),
    /**
     * Controls the width.
     * @since v1.0.11
     */
    width: primNum(),
    /**
     * Controls the height.
     * @since v1.0.11
     */
    height: primNum(),
    /**
     * Controls the color.
     * @since v1.0.11
     */
    color: primString()
} as const;
type EntityDefaultsType = ConfigType<typeof EntityDefaultsMap>;
class EntityDefaults extends Config<EntityDefaultsType> {}
Entity.defaults = new EntityDefaults();
/**
 * The options for pickers.
 * 
 * Includes `id` and `start` properties.
 * @since v1.0.7
 */
interface PickerOptions {
    /**
     * By specifying an ID, the browser can remember different directories for different IDs.
     * 
     * If the same ID is used for another picker, the picker opens in the same directory.
     * 
     * As specified by MDN Web Docs.
     * @since v1.0.7
     */
    id?: string;
    /**
     * A `FileSystemHandle` or a well known directory ("desktop", "documents", "downloads", "music", "pictures", or "videos") to open the dialog in.
     * 
     * As specified by MDN Web Docs.
     * @since v1.0.7
     */
    start?: FileSystemStartPosition;
}
type WellKnownDir = "desktop" | "documents" | "downloads" | "music" | "pictures" | "videos";
type AcceptBase = { accept: { [x: string]: string[] } };
type Accepted = { desc?: string } & AcceptBase;
type OpenDirectoryAccessMode = "r" | "rw";
type OpenDirectoryFinalAccessMode = "read" | "readwrite";
type FileSystemStartPosition = FileSystemHandle | WellKnownDir;
type AcceptedFinal = { description?: string } & AcceptBase;
interface FilePickerBaseOptions extends PickerOptions {
    all?: boolean;
    accept?: Accepted[];
}
interface FilePickerBaseFinalOptions extends PickerCleanedOptions {
    excludeAcceptAllOption?: boolean;
    types?: AcceptedFinal[];
}
interface FilePickerOptions extends FilePickerBaseOptions {
    mult?: boolean;
}
interface FilePickerWritingOptions extends FilePickerBaseOptions {
    tx: string;
}
interface FilePickerFinalOptions extends FilePickerBaseFinalOptions {
    multiple?: boolean;
}
interface FilePickerSaveOptions extends FilePickerBaseOptions {
    suggest?: string;
}
interface FilePickerSaveFinalOptions extends FilePickerBaseFinalOptions {
    suggestedName?: string;
}
interface DirPickerOptions extends PickerOptions {
    mode?: OpenDirectoryAccessMode;
}
interface DirPickerFinalOptions extends PickerCleanedOptions {
    mode?: OpenDirectoryFinalAccessMode;
}
type PickerCleanedOptions = { id?: string, startIn?: FileSystemStartPosition };
abstract class Picker<P, H> {
    abstract pick(opts: PickerOptions): Promise<P>;
    abstract handle(opts: PickerOptions): Promise<H>;
    abstract cleanOpts(opts: PickerOptions): PickerOptions;
    clean(opts: PickerOptions): PickerCleanedOptions {
        return { id: opts.id, startIn: opts.start };
    }
}
abstract class FilePickerBase<T, H, R extends FilePickerBaseOptions, P extends FilePickerBaseFinalOptions> extends Picker<T, H> {
    cleanOpts(opts: R): P {
        return {
            ...this.clean(opts),
            excludeAcceptAllOption: opts.all,
            types: opts.accept?.map(a => { return { description: a.desc, accept: a.accept } })
        } as P;
    }
}
type FilePickerPickType = string | string[];
type FilePickerHandleType = FileSystemFileHandle[];
/**
 * Shows a file picker.
 * 
 * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/showOpenFilePicker)
 * @since v1.0.7
 */
class FilePicker extends FilePickerBase<FilePickerPickType, FilePickerHandleType, FilePickerOptions, FilePickerFinalOptions> {
    pick(opts: { mult: false } & FilePickerBaseOptions): Promise<string>;
    pick(opts: { mult: true } & FilePickerBaseOptions): Promise<string[]>;
    pick(opts: FilePickerOptions): Promise<string | string[]>;
    async pick(opts: FilePickerOptions): Promise<FilePickerPickType> {
        const [...handles]: FilePickerHandleType = await this.handle(opts);
        if(handles.length == 1) {
            const file = await handles[0].getFile();
            return await file.text();
        }
        const files: File[] = [];
        for(const handle of handles) {
            files.push(await handle.getFile());
        }
        const out = await Promise.all(files.map(async o => o.text()));
        return out;
    }
    static pick(opts: { mult: false } & FilePickerBaseOptions): Promise<string>;
    static pick(opts: { mult: true } & FilePickerBaseOptions): Promise<string[]>;
    static pick(opts: FilePickerOptions): Promise<string | string[]>;
    static async pick(opts: FilePickerOptions): Promise<FilePickerPickType> {
        return await (new FilePicker()).pick(opts);
    }
    async handle(opts: FilePickerOptions): Promise<FilePickerHandleType> {
        const [...handles]: FilePickerHandleType = await (window as any).showOpenFilePicker({ ...this.cleanOpts(opts), multiple: opts.mult });
        return handles;
    }
    static async handle(opts: FilePickerOptions): Promise<FilePickerHandleType> {
        return await (new FilePicker()).handle(opts);
    }
    async write(opts: FilePickerWritingOptions) {
        const [h] = await this.handle(opts);
        const w = await h.createWritable();
        await w.write(opts.tx);
        await w.close();
    }
    static async write(opts: FilePickerWritingOptions) {
        await (new FilePicker()).write(opts);
    }
}
class SaveFilePicker extends FilePickerBase<FileSystemHandle, FileSystemHandle, FilePickerSaveOptions, FilePickerSaveFinalOptions> {
    async pick(opts: FilePickerSaveOptions): Promise<FileSystemHandle> {
        return await this.handle(opts);
    }
    async handle(opts: FilePickerSaveOptions): Promise<FileSystemHandle> {
        const handle = await (window as any).showOpenSaveFilePicker({ ...this.cleanOpts(opts), suggestedName: opts.suggest });
        return handle;
    }
}
/**
 * Shows a directory picker.
 * 
 * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker)
 * @since v1.0.7
 */
class DirPicker extends Picker<FileSystemDirectoryHandle, FileSystemDirectoryHandle> {
    async pick(opts: DirPickerOptions): Promise<FileSystemDirectoryHandle> {
        const handle: FileSystemDirectoryHandle = await (window as any).showDirectoryPicker(this.cleanOpts(opts));
        return handle;
    }
    async handle(opts: DirPickerOptions): Promise<FileSystemDirectoryHandle> {
        return this.pick(opts);
    }
    cleanOpts(opts: DirPickerOptions): DirPickerFinalOptions {
        return {
            ...this.clean(opts),
            mode: opts.mode ? ({ "r": "read", "rw": "readwrite" } as const)[opts.mode] : undefined
        }
    }
}
class EventManager<T, E, H> {
    store: Store<E, H[]>;
    self: T;
    constructor(self: T, store: Store<E, H[]>) {
        this.self = self;
        this.store = store;
    }
    on(e: E, h: H, thenExec: Function = NoFunc) {
        const a = this.store.get(e) ?? [];
        ArrayUtil.add(a, h);
        this.store.set(e, a);
        thenExec();
    }
    off(e: E, h?: H, hExist: Function = NoFunc, notHExist: Function = NoFunc) {
        if(h) {
            const a = this.store.get(e) ?? [];
            ArrayUtil.rm(a, h);
            this.store.set(e, a);
            hExist();
        } else {
            notHExist();
            this.store.del(e);
        }
    }
}
class SceneEventManager extends EventManager<Scene, EventType, EventHandle> {
    on(e: EventType, h: EventHandle) {
        super.on(e, h, () => {
            this.self.__listenOn(e, h);
        });
    }
    off(e: EventType, h?: EventHandle) {
        super.off(e, h, () => {
            if(h) this.self.__listenOff(e, h);
        }, () => {
            for(const [_e, _h] of this.self.evStore.items()) {
                for(const __h of _h) this.self.__listenOff(_e, __h);
            }
        });
    }
}
class PhantomEventManager extends EventManager<Entity, PhantomEventType, PhantomEventHandle> {}
class Clipboard {
    static read(): Promise<ClipboardItems> {
        return navigator.clipboard.read();
    }
    static reads(): Promise<string> {
        return navigator.clipboard.readText();
    }
    static write(data: ClipboardItems) {
        navigator.clipboard.write(data);
    }
    static writes(data: string) {
        navigator.clipboard.writeText(data);
    }
}
class Tag {
    val: string;
    constructor();
    constructor(val: string);
    constructor(val?: string) {
        this.val = val ?? "";
    }
    get(): string {
        return this.val;
    }
    set(v: string) {
        this.val = v;
    }
    test(val: string): boolean;
    test(tag: Tag): boolean;
    test(valOrTag: string | Tag): boolean {
        if(valOrTag instanceof Tag) {
            return this.val == valOrTag.get();
        } else {
            return this.val == valOrTag;
        }
    }
}
class TagList extends Array<Tag> {
    has(tag: string | Tag) {
        return this.some(x => x.test(tag as Tag));
    }
    add(tag: Tag) {
        this.push(tag);
    }
}
class SavedState {
    atts: { any?: any };
    timestamp: string;
    desc?: string;
    constructor(o: any, desc?: string) {
        this.atts = {};
        Object.assign(this.atts, o);
        this.desc = desc;
        this.timestamp = (new Date()).toISOString();
    }
    restore(o: any) {
        Object.assign(o, this.atts);
    }
}
interface TriggerOptions {
    x: number;
    y: number;
    w: number;
    h: number;
    trig: Function;
    active?: boolean;
}
class Trigger {
    x: number; y: number;
    w: number; h: number;
    trig: Function;
    active: boolean;
    constructor(opts: TriggerOptions) {
        this.x = opts.x;
        this.y = opts.y;
        this.w = opts.w;
        this.h = opts.h;
        this.trig = opts.trig;
        this.active = opts.active ?? true;
    }
    activate() {
        this.active = true;
    }
    deactivate() {
        this.active = false;
    }
}
interface MaterialOptions {
    fric?: number;
    color?: string;
}
class Material {
    fric: number;
    color: string;
    constructor(opts: MaterialOptions) {
        this.fric = opts.fric ?? 1;
        this.color = opts.color ?? "#fff";
    }
}
type CameraMode = "fixed" | "follow";
class Camera {
    x: number;
    y: number;
    mode: CameraMode;
    fol?: Entity;
    constructor() {
        this.x = 0;
        this.y = 0;
        this.mode = "fixed";
    }
    follow(follow: Entity) {
        this.mode = "follow";
        this.fol = follow;
    }
    unfollow() {
        this.mode = "fixed";
        this.fol = undefined;
    }
    render(scene: Scene) {}
}
interface SceneUIOptions {
    scene: Scene;
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    rot?: number;
    color?: string;
    colorsk?: string;
    rend?: Function;
    upd?: Function;
    alpha?: number;
    style?: Partial<SceneUICSS>;
}
type UICSSDisplay = "block" | "flex" | "grid";
type UICSSGap = number;
type UICSSFlexDirection = "row" | "column";
type UICSSTemplateRows = "auto" | number;
type UICSSTemplateColumns = number;
type UICSSJustifyContent = "normal" | "start" | "end" | "center" | "space-evenly";
type UICSSAlignItems = "normal" | "start" | "end" | "center";
interface SceneUICSS {
    /**
     * The way to render the UI.
     * 
     * When the value is `block`, it will
     * render like normal.
     * 
     * When the value is `flex`, it will
     * render like a flexbox.
     * 
     * When the value is `grid`, it will
     * render like a grid.
     */
    display: UICSSDisplay;
    /**
     * The gap between elements when
     * the display is `flex`.
     */
    gap: UICSSGap;
    /**
     * The direction to flex in
     * when the display is `flex`.
     */
    flexDirection: UICSSFlexDirection;
    /**
     * SImplified version of `grid-template-rows`.
     * 
     * The number of explicit rows. Children beyond them continue into
     * additional rows.
     * 
     * A value of `auto` means it will not force
     * children to fit into a set amount of rows.
     */
    gridTemplateRows: UICSSTemplateRows;
    /**
     * SImplified version of `grid-template-columns`.
     * 
     * The amount of columsn to fit children into.
     */
    gridTemplateColumns: UICSSTemplateColumns;
    /**
     * How content should be justified.
     * 
     * This is the x-alignment for a flexbox.
     * 
     * Current support is limited to `normal`, `start`,
     * `end`, `center` and `space-evenly`.
     */
    justifyContent: UICSSJustifyContent;
    /**
     * How content should be aligned.
     * 
     * This is the y-alignment for a flexbox.
     * 
     * Current support is limited to `normal`, `start`,
     * `end` and `center`.
     */
    alignItems: UICSSAlignItems;
}
/**
 * The core class for UI elements.
 * @since v1.0.30
 */
class SceneUI {
    scene: Scene;
    x: number;
    y: number;
    width: number;
    height: number;
    rot: number;
    color: string;
    colorsk: string;
    rend: Function;
    upd: Function;
    alpha: number;
    rendRect: boolean;
    /**
     * A list of the children to this UI element.
     * 
     * Childrens' positions are set relative to their parent's position.
     * @since v1.1.0
     */
    child: ChildUI;
    /**
     * The active CSS-mimick rendering hints.
     * 
     * Includes properties such as `display` and `gap`.
     */
    style: SceneUICSS;
    constructor(opts: SceneUIOptions) {
        this.scene = opts.scene;
        this.x = opts.x ?? 0;
        this.y = opts.y ?? 0;
        this.width = opts.w ?? 0;
        this.height = opts.h ?? 0;
        this.rot = opts.rot ?? 0;
        this.color = opts.color ?? "#fff";
        this.colorsk = opts.color ?? Color.invis;
        this.rend = opts.rend ?? NoFunc;
        this.upd = opts.upd ?? NoFunc;
        this.child = new ChildUI();
        this.alpha = opts.alpha ?? 1;
        this.rendRect = true;
        this.style = {
            display: "block",
            gap: 0,
            flexDirection: "row",
            gridTemplateRows: "auto",
            gridTemplateColumns: 1,
            justifyContent: "normal",
            alignItems: "normal",
            ...opts.style
        };
    }
    /**
     * Assume and apply the rendering hints for a flexbox
     * when the display is that of `flex`.
     * @param vec The vector to apply to.
     * @param child The active index.
     */
    __assumeFlexHints(vec: Vector, child: number) {
        if(this.style.display == "flex" && child > 0) {
            const siblings = this.child;
            if(this.style.flexDirection == "row") {
                vec.x = this.x + siblings[0].x;
                for(let i = 0; i < child; i++) {
                    vec.x += siblings[i].width + this.style.gap;
                }
            } else {
                vec.y = this.y + siblings[0].y;
                for(let i = 0; i < child; i++) {
                    vec.y += siblings[i].height + this.style.gap;
                }
            }
        }
    }
    /**
     * Assume and apply the rendering hints for a flexbox
     * when the display is that of `flex`.
     * @param vec The vector to apply to.
     * @param i The active index.
     */
    __assumeGridHints(vec: Vector, i: number) {
        if(this.style.display == "grid") {
            const columns = Math.floor(this.style.gridTemplateColumns);
            if(!Number.isFinite(columns) || columns < 1) {
                throw new BadGridColumnRangeError();
            }
            const row = Math.floor(i / columns);
            if(this.style.gridTemplateRows != "auto") {
                const rows = Math.floor(this.style.gridTemplateRows);
                if(!Number.isFinite(rows) || rows < 1) {
                    throw new BadGridRowsRangeError();
                }
            }
            const col = i % columns;
            const children = this.child;
            let xOffset = 0;
            for(let column = 0; column < col; column++) {
                let columnWidth = 0;
                for(let childIndex = column; childIndex < children.length; childIndex += columns) {
                    columnWidth = Math.max(columnWidth, children[childIndex].width);
                }
                xOffset += columnWidth + this.style.gap;
            }
            let yOffset = 0;
            for(let gridRow = 0; gridRow < row; gridRow++) {
                let rowHeight = 0;
                const rowStart = gridRow * columns;
                const rowEnd = Math.min(rowStart + columns, children.length);
                for(let childIndex = rowStart; childIndex < rowEnd; childIndex++) {
                    rowHeight = Math.max(rowHeight, children[childIndex].height);
                }
                yOffset += rowHeight + this.style.gap;
            }
            vec.x += xOffset;
            vec.y += yOffset;
        }
    }
    /**
     * Assumes and applies a justification rendering hint.
     * 
     * Overrides previous flexbox alignment justification
     * when the value is not `normal` or `start`.
     * @param vec The vector.
     * @param i The active index.
     */
    __assumeJustifyHints(vec: Vector, i: number) {
        // since start is the same as the standard flex
        // then do nothing for start
        if(this.style.display == "flex" && this.style.justifyContent != "normal" && this.style.justifyContent != "start") {
            if(this.style.justifyContent == "center") {
                // apply centering with gap respect
                // this width / expected x
                // is the gap-respected centered x
                vec.x = this.width / (this.style.gap * (i + 1));
            } else if(this.style.justifyContent == "space-evenly") {
                // otherwise this width / index
                // is the even-spaced x
                vec.x = this.width / (i + 1);
            } else {
                // otherwise, end can be figured out by
                // this.width - vec.x
                // since this is following flex styling
                vec.x = this.width - vec.x;
            }
        }
    }
    /**
     * Assumes and applies an alignment rendering hint.
     * 
     * Overrides previous flexbox alignment when the value is not `normal` or `start`.
     * @param vec The vector.
     * @param i The current index.
     */
    __assumeAlignHints(vec: Vector, i: number) {
        if(this.style.display == "flex" && this.style.alignItems != "normal" && this.style.alignItems != "start") {
            if(this.style.alignItems == "center") {
                // same idea as justify
                // just height instead
                vec.y = this.height / (this.style.gap * (i + 1));
            } else {
                // again, same idea as justify
                vec.y = this.height - vec.y;
            }
        }
    }
    render() {
        this.rend();
        this.child.forEach((c, i) => {
            // rendering hints: display = block
            // (do nothing different)
            // rendering hints: display = flex
            // update position with gap
            // rendering hints: flexDirection => row
            // apply on x
            // rendering hints: flexDirection => column
            // apply on y

            // to avoid overwriting original pos
            // in the case of detachment at later stage
            // store the original position
            // then set it back following rendering
            const cx = c.x;
            const cy = c.y;
            // apply position relative
            // to this position
            c.x = this.x + cx;
            c.y = this.y + cy;
            const v = new Vector(c.x, c.y);
            // assume flex
            this.__assumeFlexHints(v, i);
            // assume grid (safe to use v)
            // (again since if flex failed)
            // (then v never changed)
            this.__assumeGridHints(v, i);
            // assume justify
            this.__assumeJustifyHints(v, i);
            // assume align
            this.__assumeAlignHints(v, i);
            // apply post-assumption for hints
            c.x = v.x;
            c.y = v.y;
            c.render();
            // restore original position
            c.x = cx;
            c.y = cy;
        });
    }
    update() {
        this.upd();
        this.child.forEach((c) => {
            c.update();
        });
    }
    addChild(child: SceneUI) {
        ArrayUtil.add(this.child, child);
    }
    addChilds(...childs: SceneUI[]) {
        ArrayUtil.add(this.child, ...childs);
    }
    rmChild(child: SceneUI) {
        ArrayUtil.rm(this.child, child);
    }
    rmChilds(...childs: SceneUI[]) {
        ArrayUtil.rm(this.child, ...childs);
    }
    hasChild(child: SceneUI): boolean {
        return ArrayUtil.has(this.child, child);
    }
    hasChilds(...childs: SceneUI[]): boolean {
        return ArrayUtil.has(this.child, ...childs);
    }
    pos() {
        return new Vector(this.x, this.y);
    }
    lerp(scene: Scene, to: Vector): SceneUILerpDevice;
    lerp(scene: Scene, to: Vector, lerpMode: LerpDeviceLerpMode): SceneUILerpDevice;
    lerp(scene: Scene, to: Vector, lerpMode: LerpDeviceLerpMode = "once") {
        return new SceneUILerpDevice(scene, this, this.pos(), to, lerpMode);
    }
    lerpRot(scene: Scene, to: number): SceneUIRotationLerpDevice;
    lerpRot(scene: Scene, to: number, mode: AngularMeasurementName): SceneUIRotationLerpDevice;
    lerpRot(scene: Scene, to: number, mode: AngularMeasurementName, lerpMode: LerpDeviceLerpMode): SceneUIRotationLerpDevice;
    lerpRot(scene: Scene, to: number, mode: AngularMeasurementName = "rad", lerpMode: LerpDeviceLerpMode = "once") {
        return new SceneUIRotationLerpDevice(scene, this, this.rot, to, mode, lerpMode);
    }
    lerpSize(scene: Scene, to: [number, number]): SceneUISizeLerpDevice;
    lerpSize(scene: Scene, to: [number, number], mode: LerpDeviceLerpMode): SceneUISizeLerpDevice;
    lerpSize(scene: Scene, to: [number, number], mode: LerpDeviceLerpMode, rate: number): SceneUISizeLerpDevice;
    lerpSize(scene: Scene, to: [number, number], mode?: LerpDeviceLerpMode, rate?: number) {
        return new SceneUISizeLerpDevice(scene, this, to, mode, rate);
    }
    lerpWidth(scene: Scene, to: number): SceneUIWidthLerpDevice;
    lerpWidth(scene: Scene, to: number, mode: LerpDeviceLerpMode): SceneUIWidthLerpDevice;
    lerpWidth(scene: Scene, to: number, mode: LerpDeviceLerpMode, rate: number): SceneUIWidthLerpDevice;
    lerpWidth(scene: Scene, to: number, mode?: LerpDeviceLerpMode, rate?: number) {
        return new SceneUIWidthLerpDevice(scene, this, to, mode, rate);
    }
    lerpHeight(scene: Scene, to: number): SceneUIHeightLerpDevice;
    lerpHeight(scene: Scene, to: number, mode: LerpDeviceLerpMode): SceneUIHeightLerpDevice;
    lerpHeight(scene: Scene, to: number, mode: LerpDeviceLerpMode, rate: number): SceneUIHeightLerpDevice;
    lerpHeight(scene: Scene, to: number, mode?: LerpDeviceLerpMode, rate?: number) {
        return new SceneUIHeightLerpDevice(scene, this, to, mode, rate);
    }
    /**
     * Applies a simulated `HTMLBreakStatement`.
     * 
     * It shifts each element at and after the index by the specified size on the y-axis.
     * @param index The index to start at.
     * @param size The size of the break.
     */
    br(index: number, size: number) {
        for(let i = index; i < this.child.length; i++) {
            // shift everything down
            // (simulate break statement)
            this.child[i].y += size;
        }
    }
}
class ChildUI extends Array<SceneUI> {}
interface ButtonUIMouseInteractionStyling {
    /**
     * Applied when there is no interactions from the mouse.
     * 
     * This is the color to revert to after an event.
     * @since v1.0.30
     */
    idle?: string;
    hover?: string;
    click?: string;
    reset?: number;
}
interface ButtonUIOptions extends SceneUIOptions {
    click?: Function;
    styles?: ButtonUIMouseInteractionStyling;
    clickCD?: number;
}
class ButtonUI extends SceneUI {
    click: Function;
    styles: ButtonUIMouseInteractionStyling;
    resetCD: Cooldown;
    cdTime: number;
    disabled: boolean;
    clickCD?: Cooldown;
    constructor(opts: ButtonUIOptions) {
        super(opts);
        this.click = opts.click ?? NoFunc;
        this.styles = opts.styles ?? {};
        this.#colorIdle();
        this.resetCD = new Cooldown();
        this.cdTime = 250;
        this.disabled = false;
        this.scene.on("click", () => {
            // CRITICAL BUGFIX:
            // ONLY ACCEPT CLICK WHEN PRESENT
            if(!this.scene.hasUI(this)) return;
            if(this.#boundsTest()) {
                if(!this.disabled) {
                    if(this.clickCD && !this.clickCD.ready) return;
                    this.click();
                }
                this.resetCD.on(this.styles.reset ?? this.cdTime);
            }
        });
        if(opts.clickCD) {
            this.clickCD = new Cooldown(opts.clickCD);
        }
    }
    #boundsTest(): boolean {
        return this.scene.mouseInRect(new Vector(this.x, this.y), this.width, this.height);
    }
    #applyColor<T extends Exclude<keyof ButtonUIMouseInteractionStyling, "reset">>(k: T) {
        if(this.styles[k]) {
            this.color = this.styles[k];
        }
    }
    #colorIdle() {
        this.#applyColor("idle");
    }
    #colorHover() {
        this.#applyColor("hover");
    }
    #colorClick() {
        this.#applyColor("click");
    }
    update() {
        if(this.#boundsTest()) {
            if(this.resetCD.id == -1) {
                this.#colorHover();
            }
        } else {
            if(this.resetCD.id == -1) {
                this.#colorIdle();
            }
        }
        if(this.resetCD.id != -1) {
            if(this.resetCD.ready) {
                this.#colorIdle();
                this.resetCD.consume();
                this.resetCD.off();
            } else {
                this.#colorClick();
            }
        }
    }
}
interface TextUIOptions extends SceneUIOptions {
    tx?: string;
    font?: string;
    mw?: number;
}
/**
 * Primitive text component for UI.
 * @since v1.1.0
 */
class TextUI extends SceneUI {
    tx: string;
    font?: string;
    mw?: number;
    constructor(opts: TextUIOptions) {
        super(opts);
        this.tx = opts.tx ?? "";
        this.font = opts.font;
        this.mw = opts.mw;
        // text shouldnt render a rect
        this.rendRect = false;
    }
    render() {
        const f = this.scene.font;
        if(this.font) this.scene.font = this.font;
        this.scene.text(this.tx, this.x, this.y, this.color, this.mw);
        this.scene.font = f;
        super.render();
    }
}
interface TextfulButtonUIOptions extends ButtonUIOptions, TextUIOptions {}
class TextfulButtonUI extends ButtonUI {
    tx: TextUI;
    constructor(opt: TextfulButtonUIOptions) {
        super(opt);
        // create textui as property
        // so you can access it
        // even after it becomes a child
        // (no orphans)
        this.tx = new TextUI(opt);
        this.addChild(this.tx);
    }
}
interface KeyedTextUIOptions<T> extends TextUIOptions {
    val?: T;
    change: (newValue: T) => string;
}
class KeyedTextUI<T> extends TextUI {
    v: T;
    change: (v: T) => string;
    constructor(opts: KeyedTextUIOptions<T>) {
        super(opts);
        this.change = opts.change;
        this.v = shallow<T>();
        if(opts.val) this.val = opts.val;
    }
    set val(newVal: T) {
        this.v = newVal;
        this.tx = this.change(newVal);
    }
    get val() {
        return this.v;
    }
}
interface MenuUIOptions extends SceneUIOptions {
    binds?: KeyBinds;
}
class MenuUI extends SceneUI {
    key: KeyInputs;
    constructor(opts: MenuUIOptions) {
        super(opts);
        this.key = new KeyInputs(opts.binds);
    }
    bind(code: KeyCode, exec: Function): void;
    bind(code: KeyCode, exec: Function, cd: number): void;
    bind(code: KeyCode, exec: Function, cd?: number) {
        //this.key.bind(code, exec, cd);
        if(cd == undefined) {
            this.key.bind(code, exec);
            // this.binds.set(code, exec);
        } else {
            this.key.bind(code, exec, cd);
            // this.bindCD.set(code, [exec, new Cooldown(cd)]);
        }
    }
    binds(...binds: Binding[]) {
        this.key.binds(...binds);
    }
    unbind(code: KeyCode) {
        this.key.unbind(code);
        // this.binds.del(code);
        // this.bindCD.del(code);
    }
    unbinds(...codes: KeyCode[]) {
        this.key.unbinds(...codes);
    }
    isBind(code: KeyCode): boolean {
        return this.key.isBind(code);
        // return this.binds.has(code);
    }
    isBindCD(code: KeyCode): boolean {
        return this.key.isBindCD(code);
        // return this.bindCD.has(code);
    }
    bindOf(code: KeyCode): Function | undefined {
        return this.key.bindOf(code);
        // return this.binds.get(code);
    }
    bindCDOf(code: KeyCode): PCExecCDPair | undefined {
        return this.key.bindCDOf(code);
        // return this.bindCD.get(code);
    }
    update() {
        super.update();
        this.key.update();
    }
}
interface ImgUIOptions extends SceneUIOptions {
    img: Img;
}
class ImgUI extends SceneUI {
    img: Img;
    constructor(opts: ImgUIOptions) {
        super(opts);
        this.img = opts.img;
        // invis, shouldn't show a bg
        this.color = "#0000";
    }
    render() {
        this.scene.img(this.img, this.x, this.y, this.width, this.height);
        super.render();
    }
}
interface ProgressUIOptions extends SceneUIOptions {
    val?: number;
    pcolor: string;
    scolor?: string;
    chunks?: number;
}
class ProgressUI extends SceneUI {
    val: number;
    pcolor: string;
    scolor?: string;
    chunks: number;
    constructor(opts: ProgressUIOptions) {
        super(opts);
        this.val = opts.val ?? 0;
        this.pcolor = opts.pcolor;
        this.scolor = opts.scolor;
        this.chunks = opts.chunks ?? 1;
    }
    render() {
        // width of each chunk
        const chunkSize = this.width / this.chunks;
        let v = this.val;
        for(let i = 0; i < this.chunks; i++) {
            this.scene.rect(this.x + chunkSize * i, this.y, chunkSize, this.height, v > 0 ? this.pcolor : this.scolor ?? "#fff");
            v--;
        }
    }
    lerpVal(scene: Scene, to: number): ProgressUIValueLerpDevice;
    lerpVal(scene: Scene, to: number, mode: LerpDeviceLerpMode): ProgressUIValueLerpDevice;
    lerpVal(scene: Scene, to: number, mode: LerpDeviceLerpMode, rate: number): ProgressUIValueLerpDevice;
    lerpVal(scene: Scene, to: number, mode: LerpDeviceLerpMode = "once", rate = 1) {
        return new ProgressUIValueLerpDevice(scene, this, this.val, to, mode, rate);
    }
}
interface PagedUIOptions extends SceneUIOptions {
    pgs?: SceneUI[][];
    lbt?: ButtonUIOptions;
    rbt?: ButtonUIOptions;
}
class PagedUI extends SceneUI {
    pgs: SceneUI[][];
    lbt: ButtonUI;
    rbt: ButtonUI;
    active: number;
    constructor(opts: PagedUIOptions) {
        super(opts);
        this.pgs = opts.pgs ?? [];
        this.lbt = new ButtonUI(opts.lbt ?? { scene: opts.scene, click: this.#changeL });
        this.rbt = new ButtonUI(opts.rbt ?? { scene: opts.scene, click: this.#changeR });
        this.active = 0;
    }
    addPg(pg: SceneUI[]) {
        this.pgs.push(pg);
    }
    #changeL() {
        this.active = Math.max(0, --this.active);
    }
    #changeR() {
        this.active = Math.min(this.pgs.length - 1, ++this.active);
    }
    addAt(index: number, pg: SceneUI[]) {
        this.pgs[index].push(...pg);
    }
}
type CostMap = Record<string, number>;
interface UpgradeMenuUIOptions<C extends CostMap> extends SceneUIOptions {
    cm: C;
    bopt: ButtonUIOptions;
    kopt: KeyedTextUIOptions<number>;
    topt: TextUIOptions;
    mult: number;
}
class UpgradeMenuUI<C extends CostMap> extends SceneUI {
    cm: C;
    bopt: ButtonUIOptions;
    kopt: KeyedTextUIOptions<number>;
    topt: TextUIOptions;
    mult: number;
    constructor(opt: UpgradeMenuUIOptions<C>) {
        super(opt);
        this.cm = opt.cm;
        this.bopt = opt.bopt;
        this.kopt = opt.kopt;
        this.topt = opt.topt;
        this.mult = opt.mult;
    }
}
/**
 * Collection for `SceneUI` to manage showing and hiding UI collections.
 */
class ScreenUI extends Array<SceneUI> {
    scene: Scene;
    constructor(scene: Scene, ...ui: SceneUI[]) {
        super();
        this.scene = scene;
        this.push(...ui);
    }
    show() {
        this.scene.addUI(...this);
    }
    hide() {
        this.scene.rmUI(...this);
    }
}

class Itvl {
    id: number;
    constructor() {
        this.id = -1;
    }
    start(cb: TimerHandler, ms: number) {
        if(this.id != -1) throw new ExistingProcessError();
        this.id = setInterval(cb, ms);
    }
    stop() {
        if(this.id == -1) throw new NoProcessError();
        clearInterval(this.id);
        this.id = -1;
    }
}
class FixedItvl extends Itvl {
    cb: TimerHandler;
    ms: number;
    constructor(cb: TimerHandler, ms: number) {
        super();
        this.cb = cb;
        this.ms = ms;
    }
    start() {
        super.start(this.cb, this.ms);
    }
}
class Params {
    params: URLSearchParams;
    constructor() {
        this.params = new URLSearchParams(window.location.search);
    }
    get(k: string): Nullish<string> {
        return this.params.get(k);
    }
    getAll(k: string): string[] {
        return this.params.getAll(k);
    }
    has(k: string): boolean;
    has(k: string, v: any): boolean;
    has(k: string, v?: any): boolean {
        return this.params.has(k, Util.strOf(v));
    }
    set(k: string, v: any) {
        this.params.set(k, Util.strOf(v));
    }
}
interface Renderable {
    render: () => void;
    update: () => void;
}
interface LightOptions<T> {
    grad?: CanvasGradient;
    x: number;
    y: number;
    color: string | Color;
    scene: Scene;
    gen: T;
    gco?: GCO;
}
interface LightGenOpts {
    stop: number[];
    stopAlpha: number[];
}
abstract class Light<T extends LightGenOpts = never> {
    ownGrad?: CanvasGradient;
    x: number;
    y: number;
    color: Color;
    scene: Scene;
    genOpts: T;
    gco: GCO;
    constructor(opts: LightOptions<T>) {
        this.ownGrad = opts.grad;
        this.x = opts.x;
        this.y = opts.y;
        this.color = objIs(opts.color, Color) ? opts.color : Color.fromHex(opts.color);
        this.scene = opts.scene;
        this.genOpts = opts.gen;
        this.gco = opts.gco ?? "lighter";
    }
    abstract grad(): CanvasGradient;
    abstract render(): void;
    __validate() {
        if(!this.ownGrad) this.ownGrad = this.grad();
    }
    __stopOK() {
        if(this.genOpts.stop.length != this.genOpts.stopAlpha.length) throw new MissingStopsError(Math.max(this.genOpts.stop.length, this.genOpts.stopAlpha.length));
    }
    __apply(g: CanvasGradient) {
        const stop = this.genOpts.stop;
        const astop = this.genOpts.stopAlpha;
        this.__stopOK();
        stop.forEach((x, i) => {
            g.addColorStop(x, this.color.with("a", astop[i]).toRGBA());
        });
    }
}
interface RadialLightGenOpts extends LightGenOpts {
    rad: number;
}
class RadialLight extends Light<RadialLightGenOpts> {
    grad() {
        const g = this.scene.ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.genOpts.rad);
        this.__apply(g);
        return g;
    }
    render() {
        this.__validate();
        this.scene.save();
        this.scene.gco = this.gco;
        this.scene.color = this.ownGrad!;
        this.scene.circ(this.x, this.y, this.genOpts.rad, this.ownGrad!);
        this.scene.res();
    }
}
interface BeamLightGenOpts extends LightGenOpts {
    rot: number;
    len: number;
    spread: number;
    w: number;
}
class BeamLight extends Light<BeamLightGenOpts> {
    grad() {
        const g = this.scene.ctx.createLinearGradient(this.x, this.y, this.x + this.genOpts.len, this.y + this.genOpts.len);
        this.__apply(g);
        return g;
    }
    render() {
        this.__validate();
        this.scene.save();
        const sw = this.genOpts.w;
        const ew = Math.tan(this.genOpts.spread / 2) * this.genOpts.len * 2;
        this.scene.goto(this.x, this.y);
        this.scene.rot(this.genOpts.rot);
        this.scene.gco = this.gco;
        this.scene.color = this.ownGrad!;
        this.scene.ctx.beginPath();
        this.scene.goto(0, -sw / 2);
        this.scene.lncTo(this.genOpts.len, -ew / 2);
        this.scene.lncTo(this.genOpts.len, ew / 2);
        this.scene.lncTo(0, sw / 2);
        this.scene.ctx.closePath();
        this.scene.ctx.fill();
        this.scene.res();
    }
}
type OpeningMode = "_self" | "_blank" | "_parent" | "_top" | "_unfencedTop";
type OpeningModeShorthands = "self" | "blank" | "parent" | "top" | "unfencedTop";
type GeneralOpeningMode = OpeningMode | OpeningModeShorthands;
const FinalizeOpeningMode = (mode: GeneralOpeningMode): OpeningMode => (mode.startsWith("_") ? mode : `_${mode}`) as OpeningMode;
class OpeningFailedError extends ErrRoot { constructor(url: string) { super("OpeningFailedError", `Failed to open url '${url}'.`); } }
class NoRootExistsOnExternalDocumentError extends ErrRoot { constructor() { super("NoRootExistsOnExternalDocumentError", "A 'root' element was expected on an external document, but none was found."); } }
type WritingMode = "esm" | "def";
class External {
    app: Window;
    constructor() {
        this.app = window;
    }
    open(): void;
    open(url: string | URL): void;
    open<M extends GeneralOpeningMode>(url: string | URL, target: M): void;
    open<M extends GeneralOpeningMode>(url: string | URL, target: M, features: string): void;
    open<M extends GeneralOpeningMode>(url?: string | URL, target?: M, features?: string) {
        const _url = url ?? "about:blank"; const _tg = FinalizeOpeningMode(target ?? "_blank");
        const out = window.open(_url, _tg, features);
        if(!out) throw new OpeningFailedError(objIs(_url, String) ? _url : _url.toString());
        this.app = out;
    }
    write(content: string, mode?: WritingMode) {
        this.mkRoot();
        const root = this.getRoot();
        if(!root) throw new NoRootExistsOnExternalDocumentError();
        root.innerHTML = mode == "esm" ? this.esmScriptTag() : this.defImportScript();
        root.innerHTML += content;
    }
    mkRoot() {
        this.app.document.body.innerHTML = `<div id="root"></div>`;
    }
    getRoot(): HTMLElement | null {
        return this.app.document.getElementById("root");
    }
    baseUrl(): string {
        return "https://cdn.jsdelivr.net/npm/@beanthealien/phantomjs@latest/";
    }
    esmScriptTag(): string {
        return `<script src="${this.baseUrl()}phantom2d.min.js"></script>`
    }
    defImportScript(): string {
        return `import * as p2d from "${this.baseUrl()}+esm";`;
    }
}
abstract class Weapon {
    abstract fire(pos: Vector): void;
}
interface GunOptions {
    mag: number;
    ammo: number;
    opts: BulletObjectOptions;
    scene: Scene;
    autoreload?: boolean;
}
abstract class Gun extends Weapon {
    bul: number;
    mag: number;
    ammo: number;
    opts: BulletObjectOptions;
    scene: Scene;
    autoreload: boolean;
    constructor(opts: GunOptions) {
        super();
        this.mag = opts.mag;
        this.ammo = opts.ammo;
        this.bul = this.mag;
        this.opts = opts.opts;
        this.scene = opts.scene;
        this.autoreload = opts.autoreload ?? false;
    }
    reload() {
        const needed = this.mag - this.bul;
        const used = Math.min(needed, this.ammo);
        this.bul += used;
        this.ammo -= used;
    }
    async shoot(pos: Vector, count: number, delay?: number): Promise<void> {
        for(let i = 0; i < count; i++) {
            if(this.bul <= 0) return;
            this.fire(pos);
            this.bul--;
            if(delay) await wait(delay);
        }
    }
    fire(pos: Vector) {
        if(this.bul <= 0) {
            if(this.autoreload) this.reload();
            return;
        }
        const _opts = { ...this.opts };
        _opts.x = pos.x;
        _opts.y = pos.y;
        _opts.scene = this.scene;
        this.scene.add(new BulletObject(_opts));
        this.bul--;
        if(this.autoreload && this.bul <= 0) {
            this.reload();
        }
    }
}
class Pistol extends Gun {}
class Burst extends Gun {
    fire(pos: Vector, count = 3, delay?: number) {
        this.shoot(pos, count, delay);
    }
}
type itemof<T extends any[] | { [x: string | number | symbol]: any }> = T extends any[] ? T[number] : T[keyof T];
class ParamKey<T extends readonly string[], D extends itemof<T>> {
    param: Params;
    pkey!: string;
    opts: T;
    constructor(key: string, opt: T, def: D) {
        this.param = new Params();
        this.key = key;
        this.val = def;
        this.opts = opt;
        if(!(this.val in this.opts)) this.val = def;
    }
    get key() {
        return this.pkey;
    }
    set key(key: string) {
        this.pkey = key;
    }
    get val() {
        return this.get() as itemof<T>;
    }
    set val(val: itemof<T>) {
        this.param.set(this.key, val);
    }
    get() {
        return this.param.get(this.key);
    }
}
interface AIControllerOptions {
    tg: Entity;
}
class AIController {
    tg: Entity;
    constructor(opts: AIControllerOptions) {
        this.tg = opts.tg;
    }
}
interface SpawnerOptionsMap {
    entity: EntityOptions;
    stcobj: StaticObjectOptions;
    physobj: PhysicsObjectOptions;
    mvobj: MovingObjectOptions;
    bulobj: BulletObjectOptions;
    wallobj: WallObjectOptions;
    floorobj: WallObjectOptions;
    char: CharacterOptions;
    pc: PlayableCharacterOptions;
    aircf: AircraftOptions;
}
interface SpawnerCtorMap {
    entity: Constructor<Entity>;
    stcobj: Constructor<StaticObject>;
    physobj: Constructor<PhysicsObject>;
    mvobj: Constructor<MovingObject>;
    bulobj: Constructor<BulletObject>;
    wallobj: Constructor<WallObject>;
    floorobj: Constructor<FloorObject>;
    char: Constructor<Character>;
    pc: Constructor<PlayableCharacter>;
    aircf: Constructor<Aircraft>;
}
const CtorMap: SpawnerCtorMap = {
    entity: Entity,
    stcobj: StaticObject,
    physobj: PhysicsObject,
    mvobj: MovingObject,
    bulobj: BulletObject,
    wallobj: WallObject,
    floorobj: FloorObject,
    char: Character,
    pc: PlayableCharacter,
    aircf: Aircraft
} as const;
class Spawner<T extends keyof SpawnerOptionsMap, C extends SpawnerCtorMap[T], K extends () => SpawnerOptionsMap[T]> {
    ctor: C;
    opt: K;
    itvl: Itvl;
    constructor(ctor: T, opt: K) {
        this.ctor = CtorMap[ctor] as C;
        this.opt = opt;
        this.itvl = new Itvl();
    }
    new() {
        return new (this.ctor)(this.opt);
    }
    start(time: number) {
        this.itvl.start(this.new.bind(this), time);
    }
    stop() {
        this.itvl.stop();
    }
}
// type HistoryCache<T> = [keyof T, T[keyof T], T[keyof T]];
// class History<T> {
//     hist: HistoryCache<T>[];
//     ptr: number;
//     constructor() {
//         this.hist = [];
//         this.ptr = 0;
//     }
//     cache(cache: HistoryCache<T>) {
//         this.hist.push(cache);
//         this.ptr++;
//     }
//     point(pointer: number) {
//         this.ptr = pointer;
//     }
//     read() {
//         return this.hist[this.ptr];
//     }
// }
interface Terrain1DOptions {
    /**
     * The frequency for terrain generation.
     * 
     * Higher values dictate more hills (in quantity and jaggedness).
     * 
     * Refers to 'frequency'.
     */
    frq: number;
    /**
     * The maximum height variance between hills.
     * 
     * Refers to 'amplitude'.
     */
    amp: number;
    /**
     * The height that hills start leveling out.
     * 
     * Refers to 'baseline height'.
     */
    bh: number;
    /**
     * The fixed, arbitary y-level to slice.
     * 
     * Refers to 'fixed y'.
     */
    fy: number;
}
interface Terrain1DGeneratorOptions extends Terrain1DOptions {
    y?: (height: number) => number;
    width: number;
    color: GFill;
    scene: Scene;
    boss: Entity;
}
class Perlin {
    perm: Uint8Array;
    constructor() {
        this.perm = new Uint8Array(512);
        const p = Array.from({ length: 256 }, (_, i) => i);
        // Shuffle the array
        for(let i = 255; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [p[i], p[j]] = [p[j], p[i]];
        }
        // Duplicate the permutation array
        for(let i = 0; i < 512; i++) {
            this.perm[i] = p[i & 255];
        }
    }
    fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
    grad(hash: number, x: number, y: number) {
        const h = hash & 7;
        const u = h < 4 ? x : y;
        const v = h < 4 ? y : x;
        return ((h & 1) ? -u : u) + ((h & 2) ? -2.0 * v : 2.0 * v);
    }
    noise(x: number, y: number) {
        const X = Math.floor(x) & 255;
        const Y = Math.floor(y) & 255;

        x -= Math.floor(x);
        y -= Math.floor(y);

        const u = this.fade(x);
        const v = this.fade(y);

        const p = this.perm;
        const A = p[X] + Y;
        const B = p[X + 1] + Y;

        const lower = lerp(
            this.grad(p[A], x, y),
            this.grad(p[B], x - 1, y),
            u
        );
        const upper = lerp(
            this.grad(p[A + 1], x, y - 1),
            this.grad(p[B + 1], x - 1, y - 1),
            u
        );
        return lerp(lower, upper, v);
    }
    static terrain1D(opt: Terrain1DOptions) {
        return new PerlinTerrain1D(opt);
    }
    static terGen1D(opt: Terrain1DGeneratorOptions) {
        return new PerlinTerrain1DGenerator(opt);
    }
}
class PerlinTerrain1D {
    perlin: Perlin;
    /**
     * The frequency for terrain generation.
     * 
     * Higher values dictate more hills (in quantity and jaggedness).
     * 
     * Refers to 'frequency'.
     */
    frq: number;
    /**
     * The maximum height variance between hills.
     * 
     * Refers to 'amplitude'.
     */
    amp: number;
    /**
     * The height that hills start leveling out.
     * 
     * Refers to 'baseline height'.
     */
    bh: number;
    /**
     * The fixed, arbitary y-level to slice.
     * 
     * Refers to 'fixed y'.
     */
    fy: number;
    constructor(opt: Terrain1DOptions) {
        this.perlin = new Perlin();
        this.frq = opt.frq;
        this.amp = opt.amp;
        this.bh = opt.bh;
        this.fy = opt.fy;
    }
    /**
     * Returns the next generated surface height.
     * @param x The x-coordinate of the world.
     * @returns The newly-generated surface height.
     */
    next(x: number) {
        const n = this.perlin.noise(x * this.frq, this.fy);
        return this.bh + (((n + 1) / 2) * this.amp);
    }
}
class PerlinTerrain1DGenerator extends PerlinTerrain1D {
    scene: Scene;
    y: (h: number) => number;
    width: number;
    color: GFill;
    gen: FloorObject[];
    stillGen: boolean;
    boss: Entity;
    nx: number;
    constructor(opt: Terrain1DGeneratorOptions) {
        super(opt);
        this.scene = opt.scene;
        this.y = opt.y ?? ((h) => this.scene.height - h);
        this.width = opt.width;
        this.color = opt.color;
        this.gen = [];
        this.stillGen = true;
        this.boss = opt.boss;
        this.nx = -this.scene.width / 2;
    }
    on() {
        this.stillGen = true;
    }
    off() {
        this.stillGen = false;
    }
    add(x: number, atStart = false) {
        if(!this.stillGen) return;
        const h = this.next(x);
        const f = new FloorObject({ x, y: this.y(h), width: this.width, height: h, color: this.color });
        if(atStart) this.gen.unshift(f);
        else this.gen.push(f);
        this.scene.add(f);
    }
    update() {
        if(!this.stillGen) return;
        const le = this.boss.x - this.scene.width / 2;
        const re = this.boss.x + this.scene.width / 2;
        while(this.nx <= re) {
            this.add(this.nx);
            this.nx += this.width;
        }
        while(this.gen.length > 0 && this.gen[0].x > le) {
            this.add(this.gen[0].x - this.width, true);
        }
        while(this.gen.length > 0 && this.gen[0].x + this.gen[0].width < le - this.width) {
            const oldFloor = this.gen.shift();
            if(oldFloor) this.scene.rm(oldFloor);
        }
    }
}
interface FluidOptions {
    scene: Scene;
}
/**
 * Used for fluid dynamics.
 * 
 * Solves viscocity with grid solver based on [Jos Stam's "Real-Time Fluid Dynamics for Games"
 * paper](https://www.dgp.toronto.edu/people/stam/reality/Research/pdf/GDC03.pdf)
 * and the [Navier-Stokes algorithm](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations).
 * 
 * Spreads velocity using linear solver based on [Gauss-Seidel
 * relaxation](https://en.wikipedia.org/wiki/Gauss%E2%80%93Seidel_method).
 * 
 * Renders using pixel manipulation.
 * 
 * Uses [Topaz Bar's Canvas Fluid Solver](https://github.com/topaz1008/canvas-fluid-solver)
 * for reference.
 * @since v3.6.0
 */
class Fluid implements Renderable {
    /**
     * The horizontal velocity for the Eulerian grid.
     */
    u: Float32Array;
    pu: Float32Array;
    /**
     * The vertical velocity for the Eulerian grid.
     */
    v: Float32Array;
    pv: Float32Array;
    /**
     * The dye density.
     */
    d: Float32Array;
    pd: Float32Array;
    scene: Scene;
    home: Scene;
    size: number;
    data: ImageData;
    px: Uint32Array;
    constructor(opt: FluidOptions) {
        this.home = opt.scene;
        this.size = (this.home.width + 2) * (this.home.height + 2);
        // TODO: convert canvas to OffscreenCanvas
        this.scene = new Scene({ canvas: canvas(), w: this.home.width, h: this.home.height });
        this.u = this.__arr();
        this.v = this.__arr();
        this.d = this.__arr();
        this.pu = this.__arr();
        this.pv = this.__arr();
        this.pd = this.__arr();
        this.data = this.scene.ctx.createImageData(this.scene.width, this.scene.height);
        this.px = new Uint32Array(this.data.data.buffer);
    }
    render() {
        for(let i = 1; i <= this.scene.width; i++) {
            for(let j = 1; j <= this.scene.height; j++) {
                const x = i + (this.scene.width + 2) * j;
                const d = Math.min(255, this.d[x] * 255) | 0;
                // Little-Endian pixel format (AGBR)
                this.px[(i - 1) + (j - 1) * this.scene.width] = (255 << 24) | (d << 16) | (d << 8) | d;
            }
        }
        this.scene.setImgData(new Vector(0, 0), this.data);
        this.home.clear();
        this.home.ctx.drawImage(this.scene.canvas, 0, 0, this.scene.width, this.scene.height);
    }
    update() {
        // 1. velStep(u, v, uPrev, vPrev, viscosity, dt);
        // 2. densStep(density, densityPrev, u, v, diffusion, dt);
    }
    __arr() {
        return new Float32Array(this.size);
    }
}
/**
 * 1. Grid Setup (Eulerian Approach): Store fluid properties—horizontal velocity (u), vertical velocity (v), and dye density (d)—in flat 1D Float32Array buffers for cache efficiency and fast iteration.
2. Velocity Step:
	• Add Forces: Inject velocity from mouse/touch movement or gravity.
	• Diffuse: Spread velocity to neighboring cells based on viscosity using a linear solver (like Gauss-Seidel relaxation).
	• Project: Enforce incompressibility (lambda * u = 0) by computing the pressure field and subtracting its gradient so mass is conserved.
	• Advect: Move velocity along itself using semi-Lagrangian backtracing (looking backward in time to see where fluid came from and bilinearly interpolating).
3. Density Step: Apply the same Diffuse and Advect steps to the visible dye/smoke arrays using the newly updated velocity field.

 */

interface PCGMinMaxOpts {
    /**
     * The minimum generated rooms.
     */
    min: number;
    /**
     * The maximum generated rooms.
     */
    max: number;
}
interface PCGOpts {
    /**
     * The chance for PCG to exit generation.
     */
    exit: number;
    /**
     * The seed for generation.
     */
    seed: number;
}
interface PCGGen {
    loc: Vector;
    exit: Vector[];
}
class PCG {
    out: PCGGen[];
    /**
     * The minimum generated rooms.
     * 
     * Default is 0 (no required rooms).
     */
    min: number;
    /**
     * The maxmimum generated rooms.
     * 
     * Default is 99999999 (practically infinite rooms).
     */
    max: number;
    /**
     * The chance for PCG to exit generation.
     */
    exit: number;
    /**
     * The seed for generation.
     * 
     * Default is `mulberrySeed()`.
     */
    seed: number;
    gen: () => number;
    stack: Vector[];
    cord: Vector[];
    constructor(opts: Partial<PCGMinMaxOpts> & PCGOpts) {
        this.out = [{ loc: new Vector(), exit: [] }];
        this.min = opts.min ?? 0;
        this.max = opts.max ?? 99999999;
        this.exit = opts.exit;
        this.seed = opts.seed ?? mulberrySeed();
        this.gen = mulberry32(this.seed);
        this.stack = [new Vector()];
        this.cord = [new Vector()];
    }
    /**
     * Automate generation.
     * 
     * Runs until generation reaches its maximum or no locations remain.
     */
    auto() {
        while(this.step()) {}
    }
    /**
     * Automates generation as long as `resolution()` returns true.
     * @param resolution The function to determine when to stop.
     */
    until(resolution: () => boolean) {
        while(resolution() && this.step()) {}
    }
    /**
     * Performs a step of generation.
     * 
     * Subject to min/max and exit chance, unlike `force()`.
     */
    step() {
        if(this.stack.length <= 0 || this.cord.length >= this.max) {
            return false;
        }
        if(this.cord.length >= this.min && this.gen() * 100 < this.exit) {
            this.stack.pop();
            return this.stack.length > 0;
        }
        return this.force();
    }
    /**
     * Performs a step and pushes it regardless of condition.
     */
    force() {
        if(this.stack.length <= 0) {
            throw new InvalidStackLengthError();
        }
        const cr = this.stack[this.stack.length - 1];
        const ava = Vector.dir.filter(d => {
            const n = new Vector(cr.x + d.x, cr.y + d.y);
            return !this.cord.some(c => c.x == n.x && c.y == n.y);
        });
        if(ava.length == 0) {
            this.stack.pop();
            return this.stack.length > 0;
        }
        const dir = ava[randomx(this.gen, 0, ava.length)];
        const next = new Vector(cr.x + dir.x, cr.y + dir.y);
        const currentRoom = this.out.find(
            room => room.loc.x == cr.x && room.loc.y == cr.y
        );
        if(!currentRoom) {
            throw new Error("PCG room data is inconsistent with its coordinate list.");
        }
        currentRoom.exit.push(dir);
        this.out.push({
            loc: next,
            exit: this.exits(next, this.cord)
        });
        this.cord.push(next);
        this.stack.push(next);
        return true;
    }
    /**
     * Resets generation.
     */
    reset() {
        this.stack = [new Vector()];
        this.out = [{ loc: new Vector(), exit: [] }];
        this.cord = [new Vector()];
    }
    exits(loc: Vector, locs: Vector[]) {
        const con = (x: number, y: number) => locs.some(l => l.x == x && l.y == y);
        const out: Vector[] = [];
        if(con(loc.x - 1, loc.y)) out.push(Vector.left);
        if(con(loc.x + 1, loc.y)) out.push(Vector.right);
        if(con(loc.x, loc.y - 1)) out.push(Vector.up);
        if(con(loc.x, loc.y + 1)) out.push(Vector.down);
        return out;
    }
}

/**
 * Returns whether 2 objects are in collision.
 * @param a Object 1.
 * @param b Object 2.
 * @returns If they collide.
 * @since v0.0.0
 * @deprecated since v2.2.0
 */
function isColLegacy(a: Entity, b: Entity): boolean {
    const w1 = a.width; const h1 = a.height; const x1 = a.x; const y1 = a.y;
    const w2 = b.width; const h2 = b.height; const x2 = b.x; const y2 = b.y;
    return x2 < x1 + w1 && x2 + w2 > x1 && y2 < y1 + h1 && y2 + h2 > y1;
}
function getCorners(e: Entity) {
    const cx = e.x + e.width / 2;
    const cy = e.y + e.height / 2;
    const hw = e.width / 2;
    const hh = e.height / 2;
    const c = Math.cos(e.rot);
    const s = Math.sin(e.rot);
    return [
        new Vector(cx + (-hw * c - -hh * s), cy + (-hw * s + -hh * c)),
        new Vector(cx + ( hw * c - -hh * s), cy + ( hw * s + -hh * c)),
        new Vector(cx + ( hw * c -  hh * s), cy + ( hw * s +  hh * c)),
        new Vector(cx + (-hw * c -  hh * s), cy + (-hw * s +  hh * c))
    ];
}
function project(points: Vector[], axis: Vector) {
    let min = points[0].dot(axis);
    let max = min;
    for(let i = 1; i < points.length; i++) {
        const value = points[i].dot(axis);
        if(value < min) min = value;
        if(value > max) max = value;
    }
    return { min, max };
}
/**
 * Returns whether 2 objects are in collision.
 * 
 * Factors in rotation, unlike `isColLegacy`.
 * @param a Object 1.
 * @param b Object 2.
 * @returns If they collide.
 * @since v2.2.0
 */
function isCol(a: Entity, b: Entity): boolean {
    const A = getCorners(a);
    const B = getCorners(b);

    const axes = [
        new Vector(
            A[1].y - A[0].y,
            A[0].x - A[1].x
        ),
        new Vector(
            A[2].y - A[1].y,
            A[1].x - A[2].x
        ),
        new Vector(
            B[1].y - B[0].y,
            B[0].x - B[1].x
        ),
        new Vector(
            B[2].y - B[1].y,
            B[1].x - B[2].x
        )
    ];

    for (const axis of axes) {
        const pA = project(A, axis);
        const pB = project(B, axis);

        if (pA.max < pB.min || pB.max < pA.min) {
            return false;
        }
    }

    return true;
}
/**
 * Returns an intersection distance between a ray and a rect.
 * @param origin The beginning point.
 * @param dir The angle to travel at (in vector-angle).
 * @param rect The rectangle to test.
 * @param scene The scene.
 * @returns The distance of intersection (if there was one).
 */
function rayInterRect(origin: Vector, dir: Vector, rect: Entity, scene: Scene): number | null {
    const uv = uvVec(dir, scene.width, scene.height);
    const t1 = (rect.x - origin.x) / uv.x;
    const t2 = (rect.scrX() - origin.x) / uv.x;
    const t3 = (rect.y - origin.y) / uv.y;
    const t4 = (rect.scrY() - origin.y) / uv.y;
    const tmin = Math.max(Math.min(t1, t2), Math.min(t3, t4));
    const tmax = Math.min(Math.max(t1, t2), Math.max(t3, t4));
    if(tmax < 0 || tmin > tmax) return null;
    return tmin >= 0 ? tmin : tmax;
}
/**
 * Returns a `Vector` relative to screen space.
 * 
 * Uses UV vector conversion math to map coords to [-1, 1].
 * @param p The vector.
 * @param w The scene-space width.
 * @param h The scene-space height.
 * @returns A new UV `Vector`.
 */
function uvVec(p: Vector, w: number, h: number): Vector {
    let u = p.x / (w - 1);
    let v = p.y / (h - 1);
    u = u * 2 - 1;
    v = v * 2 - 1;
    let aspect = w / h;
    u *= aspect;
    return new Vector(u, v);
}
/**
 * Returns a `Promise` to wait for a specified amount of time.
 * @param ms The time to wait.
 * @returns A `Promise` to wait for.
 */
function wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Returns a random number from [0, 100].
 * @returns The random number.
 * @since v1.0.5
 */
function random(): number;
/**
 * Returns a random number from [0, `max`).
 * @returns The random number.
 * @since v1.0.5
 */
function random(max: number): number;
/**
 * Returns a random number from (`min`, `max`).
 * 
 * Automatically swaps `min` and `max` if `min` > `max`.
 * @returns The random number.
 * @since v1.0.5
 */
function random(min: number, max: number): number;
function random(a?: number, b?: number): number {
    let min = 0; let max = 0;
    if(a == undefined && b == undefined) {
        min = 0; max = 101;
    } else if(a != undefined && b == undefined) {
        min = 0; max = a;
    } else if(a != undefined && b != undefined) {
        min = a; max = b;
    }
    if(min > max) {
        [min, max] = [max, min];
    }
    return Math.floor(Math.random() * (max - min)) + min;
}
/**
 * Generates a random 32-bit integer seed.
 * @returns A 32-bit integer.
 */
function mulberrySeed() {
    return Math.floor(Math.random() * 0x100000000) >>> 0;
}
/**
 * Returns a random number from [`min`, `max`)
 * while using the random algorithm provided.
 * 
 * **Does NOT perform the same `[min, max] <=> [max, min]` swap
 * if `max` > `min`!**
 * 
 * @example Usage with `mulberry32` algorithm.
 * ```
 * // example seed, use mulberrySeed() for a random seed
 * const seed = 123;
 * // seed the mulberry32 func
 * const mulberry = mulberry32(seed);
 * // now, generate a random number
 * const output = randomx(mulberry, 0, 101);
 * console.log(output); // any number between 0 - 101
 * ```
 * @example Usage with `mulberry32` algorithm (random seed).
 * ```
 * // generate a seed
 * const seed = mulberrySeed();
 * // seed the mulberry32 func
 * const mulberry = mulberry32(seed);
 * // now, generate a random number
 * const output = randomx(mulberry, 0, 101);
 * console.log(output); // any number between 0 - 101
 * ```
 * @param randomFunction The random number function. MUST return a value between 0 and 1 to work.
 * @param min The minimum value.
 * @param max The maximum value.
 * @returns A random number, using the random algorithm.
 */
function randomx(randomFunction: () => number, min: number, max: number) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(randomFunction() * (max - min)) + min;
}
/**
 * Returns a `boolean` of whether a randomly-generated number is less-equal `max`.
 * 
 * Uses random(101).
 * @param max The cutoff point.
 * @returns If the number generated is in the cutoff point.
 * @since v1.0.10
 */
function chance(max: number): boolean;
/**
 * Returns a `boolean` of whether a randomly-generated number is less-equal `max`.
 * 
 * Uses random(`upperBound` + 1).
 * @param max The cutoff point.
 * @param upperBound The maximum bound to use.
 * @returns If the number generated is in the cutoff point.
 * @since v1.0.10
 */
function chance(max: number, upperBound: number): boolean;
function chance(max: number, upperBound?: number): boolean {
    return random((upperBound ?? 100) + 1) <= max;
}
function objIs<T>(obj: any, ctor: Constructor<T>): obj is T {
    return obj != undefined && obj instanceof ctor;
}
/**
 * Enforces an object to be of a type.
 * 
 * Does NOT cast `obj as T`.
 * @param obj The object to test.
 * @param ctor The constructor for <T>.
 * @param def The default value.
 */
export function objEnf<T>(obj: any, ctor: Constructor<T>, def: T) {
    return objIs(obj, ctor) ? obj : def;
}
/**
 * Returns a shallow, null value of the type provided.
 * @returns A shallow, null value.
 */
function shallow<T>(): T {
    return null as unknown as T;
}
/**
 * Returns a random item from an array.
 * @param arr The array.
 * @returns A random item.
 */
function randItem<T>(arr: T[]): T {
    return arr[random(0, arr.length)];
}
function lerp(start: number, end: number, amount: number): number {
    return start + (end - start) * amount;
}
function easeInQuad(t: number) {
    return Math.pow(t, 2);
}
function easeOutQuad(t: number) {
    return 1 - Math.pow(1 - t, 2);
}
function easeInOutQuad(t: number) {
    return t < 0.5 ? 2 * Math.pow(t, 2) : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
function easeSmoothStep(t: number) {
    return t * t * (3 - 2 * t);
}
function aspectRatio() {
    return window.innerWidth / window.innerHeight;
}
function mulberry32(): () => number;
function mulberry32(seed: number): () => number;
function mulberry32(seed?: number) {
    let a = seed ?? mulberrySeed();
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
}
function clamp(val: number, min: number, max: number) {
    return Math.min(Math.max(val, min), max);
}
function clone<T>(object: T) {
    return structuredClone(object);
}
/**
 * Center a positioned container-in-container (CIC).
 * 
 * Adjusts the position of `innerContainer` to `outerContainer` to be centered.
 * @param innerContainer The innermost container.
 * @param outerContainer The outermost container.
 */
function centerCIC(innerContainer: PositionedContainer, outerContainer: PositionedContainer) {
    innerContainer.x = (outerContainer.width - innerContainer.width) / 2;
    innerContainer.y = (outerContainer.height - outerContainer.height) / 2;
}
/**
 * A simple factory for `Temporary` implementations.
 * @param parent The parent object.
 * @param key The key to assign to.
 * @returns A simple `Temporary` implementation.
 */
export function tempFactory<T, K extends keyof T>(parent: T, key: K) {
    // have to declare instead of direct return
    // since some methods have return-self
    const tmp: Temporary<T, K> = {
        key,
        old: parent[key],
        take: (v) => {
            parent[key] = v;
            return tmp;
        },
        then: (run) => {
            run(parent);
            return tmp;
        },
        done: () => {
            parent[key] = tmp.old;
        }
    };
    return tmp;
}
interface CircularInt {
    val: number;
    min: number;
    max: number;
    get(): number;
    inc(count: number): CircularInt;
    useMin(newMin: number): CircularInt;
    useMax(newMax: number): CircularInt;
    use(newMin: number, newMax: number): CircularInt;
}
/**
 * Creates and returns an implementation of the `CircularInt` interface,
 * which is used to define circular integer values (such that the value
 * exceeding max would make it min).
 * @param min The minimum boundry.
 * @param max The maximum boundry.
 * @param v0 The (optional) inital value to be applied.
 * @returns A circular integer implementation.
 */
function circInt(min: number, max: number, v0?: number) {
    const ci: CircularInt = {
        val: v0 ?? min,
        min,
        max,
        get: () => ci.val,
        inc: (c) => {
            ci.val = min <= ci.val + c && ci.val + c <= ci.max ? ci.val + c : ci.max - (ci.val + c);
            return ci;
        },
        use: (m0, m1) => {
            ci.min = m0;
            ci.max = m1;
            return ci;
        },
        useMin: (m) => ci.use(m, ci.max),
        useMax: (m) => ci.use(ci.min, m)
    };
    return ci;
}
/**
 * Returns the normalized value (a value from 0-1).
 * @param value The input value.
 * @param min The minimum boundry.
 * @param max The maximum boundry.
 * @returns The normalized value.
 */
export function normal(value: number, min: number, max: number) {
    return (value - min) / (max - min);
}
/**
 * Methods for calculating unbounded normal.
 * 
 * A value of "tanh" performs `Math.tanh(value / scale)`.
 * 
 * A value of "inv" performs `value / (value + scale)`.
 * 
 * A value of "exp" performs `Math.exp(-value / scale)`.
 */
type UnboundedNormalCalcMethod = "tanh" | "inv" | "exp";
/**
 * Unbounded normal clamping.
 * @param value The input value.
 * @param method The method to be used ("tanh" for Hyperbolic Tangent,
 * "inv" for Inverse and "exp" for Exponential Decay).
 * @param scale The scaling factor (S) to be applied.
 * @returns The normalized value.
 */
export function normUnb(value: number, method: UnboundedNormalCalcMethod, scale = 1000) {
    return {
        tanh: () => Math.tanh(value / scale),
        inv: () => value / (value + scale),
        exp: () => Math.exp(-value / scale)
    }[method]();
}
/**
 * Gets an element with the associated ID or creates a new canvas.
 * 
 * If the element is not a canvas, creates a canvas instead.
 * @param id An optional ID to retrieve by.
 * @returns A canvas.
 */
export function canvas(id?: string) {
    return objEnf(id ? document.getElementById(id) : null, HTMLCanvasElement, document.createElement("canvas"));
}
/**
 * Runs a chance for the selection chance
 * to return either `value1` or `value2`.
 * @param value1 The first possibility.
 * @param value2 The second possibility.
 * @param selectChance The (optional) chance
 * for the first possibility to be selected.
 * Default is 50.
 * @returns Either `value1` or `value2`.
 */
function either<T>(value1: T, value2: T, selectChance = 50): T {
    return chance(selectChance) ? value1 : value2;
}

export {
    Entity, StaticObject, PhysicsObject, MovingObject, BulletObject,
    Scene, Character, PlayableCharacter, WallObject, FloorObject,
    Aircraft,

    Weapon, Gun, Pistol, Burst,

    SceneUI, ButtonUI, TextUI, MenuUI, ImgUI, ProgressUI, KeyedTextUI,
    
    Save, SaveJSON, Sound, Preset, Level, Items, Store, Vector, Pixel, Raycast, DebugRay,
    Cooldown, FilePicker, DirPicker, SaveFilePicker, Img, Angle, Tag, External, MultiRaycast,
    ConeRaycast, ConeDebugRay,

    Config, SceneConfig, ImgConfig,

    isCol, rayInterRect, uvVec, wait, random, chance, shallow, objIs, randItem,
    lerp, mulberry32,

    Local, LocalDeprecated, Session, Clipboard, Cookies, Params,

    Comp, HealthComp, InvComp, EnhancedPhysicsComp, GravityComp,

    Trigger,

    Itvl, FixedItvl,

    KeyInputs,

    LerpDevice, VectorBasedLerpDevice, VectorLerpDevice, EntityLerpDevice, SceneUILerpDevice,
    EntityRotationLerpDevice, AngleBasedLerpDevice, SceneUIRotationLerpDevice,

    ParamKey,

    Spawner, Perlin,

    randomx, mulberrySeed,

    Joint, Bone, Skeleton, SkEnt, clamp, clone, Color, PerlinTerrain1D,

    SoundQueue, ScreenUI, TextfulButtonUI, centerCIC, GlobalInputs,

    PerlinTerrain1DGenerator, circInt, BoostSound, SpatialSound, BoostSpatialSound,

    ScreenShake, RadialLight, BeamLight, BoundImg, PCG, either
};
export type { Renderable, Constructor, AbstractConstructor, KeyCode, Clean, Temporary };
