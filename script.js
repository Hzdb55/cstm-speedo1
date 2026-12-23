let elements = {};
let speedMode = 1;
let engineOn = false;
let redline = false;
const levels = { fuel: 1, health: 1 };

// Batas RPM merah (0 - 1). Ubah di sini kalau mau Momo lebih cepat/lambat marah.
const REDLINE_ON = 0.85;
const REDLINE_OFF = 0.80;

const clamp = v => Math.min(1, Math.max(0, Number(v) || 0));
const toggle = (el, name, state) => el.classList.toggle(name, !!state);

function updateMood() {
    toggle(elements.root, 'off', !engineOn);
    toggle(elements.root, 'redline', engineOn && redline);
    elements.mood.innerText = !engineOn ? 'Momo lagi bobo'
        : redline ? 'Ihh pelan-pelan dong!!'
        : levels.fuel < 0.2 ? 'Momo laper, isi bensin ya 🥺'
        : levels.health < 0.2 ? 'Aduh, bawa ke bengkel dong 😿' : 'Momo siap jalan~ ♡';
}

function setMeter(name, value) {
    const v = clamp(value);
    levels[name] = v;
    elements[name].innerText = `${Math.round(v * 100)}%`;
    elements[name + 'bar'].style.width = `${v * 100}%`;
    toggle(elements[name + 'bar'].parentElement, 'low', v < 0.2);
    updateMood();
}

/**
 * Updates the display of the engine state.
 *
 * @param {boolean} state If true, the engine is on; otherwise, it is off.
 * @description Sets the engine state display based on the provided boolean state.
 */
function setEngine(state) {
    engineOn = !!state;
    toggle(elements.engine, 'on', engineOn);
    updateMood();
}

/**
 * Updates the speed display based on the current speed mode.
 * @param {number} speed - The speed value in meters per second (m/s).
 * @description Converts the speed value to the current speed mode and updates the display.
 */
function setSpeed(speed) {
    const factor = speedMode === 1 ? 2.236936 : speedMode === 2 ? 1.943844 : 3.6;
    elements.speed.innerText = Math.round(speed * factor);
}

/**
 * Updates the RPM (Revolutions Per Minute) display.
 * @param {number} rpm - The RPM value to display. (0 to 1).
 */
function setRPM(rpm) {
    const v = clamp(rpm);
    const filled = Math.round(v * 10);
    [...elements.rpm.children].forEach((h, i) => toggle(h, 'on', i < filled));
    redline = v >= (redline ? REDLINE_OFF : REDLINE_ON);
    updateMood();
}

/**
 * Updates the fuel level display as a percentage.
 * @param {number} fuel - The fuel level (0 to 1).
 */
function setFuel(fuel) {
    setMeter('fuel', fuel);
}

/**
 * Updates the vehicle health display as a percentage.
 * @param {number} health - The vehicle health level (0 to 1).
 */
function setHealth(health) {
    setMeter('health', health);
}

/**
 * Updates the current gear display.
 * @param {number} gear - The current gear to display. 0 represents neutral/reverse.
 */
function setGear(gear) {
    elements.gear.innerText = Number(gear) === 0 ? 'R' : String(gear);
}

/**
 * Updates the headlights status display.
 * @param {number} state - The headlight state (0: Off, 1: On, 2: High Beam).
 */
function setHeadlights(state) {
    toggle(elements.headlights, 'on', state === 1);
    toggle(elements.headlights, 'high', state === 2);
}

/**
 * Sets the state of the left turn indicator and updates the display.
 * @param {boolean} state - If true, turns the left indicator on; otherwise, turns it off.
 */
function setLeftIndicator(state) {
    toggle(elements.left, 'on', state);
}

/**
 * Sets the state of the right turn indicator and updates the display.
 * @param {boolean} state - If true, turns the right indicator on; otherwise, turns it off.
 */
function setRightIndicator(state) {
    toggle(elements.right, 'on', state);
}

/**
 * Updates the seatbelt status display.
 * @param {boolean} state - If true, indicates seatbelts are fastened; otherwise, indicates they are not.
 */
function setSeatbelts(state) {
    toggle(elements.seatbelts, 'on', state);
}

/**
 * Sets the speed display mode and updates the speed unit display.
 * @param {number} mode - The speed mode to set (0: KMH, 1: MPH, 2: Knots).
 */
function setSpeedMode(mode) {
    speedMode = mode;
    elements.unit.innerText = mode === 1 ? 'MPH' : mode === 2 ? 'Knots' : 'KMH';
}

/**
 * Updates the odometer display.
 * @param {number} distance - The distance in miles.
 */
function setOdometer(distance)
{
    elements.odometer.innerText = distance.toFixed(1) + ' Miles';
}

// Script ada di akhir <body>, jadi elemen sudah tersedia
['mood', 'speed', 'unit', 'rpm', 'fuel', 'fuelbar', 'health', 'healthbar', 'gear',
 'engine', 'headlights', 'seatbelts', 'left', 'right', 'odometer']
    .forEach(id => elements[id] = document.getElementById(id));
elements.root = document.querySelector('.speedometer');
