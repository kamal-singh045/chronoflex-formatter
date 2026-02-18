function pad(num) {
    return String(num).padStart(2, "0");
}
export function now() {
    return new Date();
}
export function clone(date = new Date()) {
    return new Date(date.getTime());
}
export function parts(date = new Date()) {
    return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
        hours: date.getHours(),
        minutes: date.getMinutes(),
        seconds: date.getSeconds(),
        milliseconds: date.getMilliseconds(),
    };
}
/**
 * Return multiple Date variations (still Date objects)
 */
export function variants(date = new Date()) {
    return {
        original: clone(date),
        startOfDay: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0),
        endOfDay: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999),
        startOfMonth: new Date(date.getFullYear(), date.getMonth(), 1),
        endOfMonth: new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999),
        startOfYear: new Date(date.getFullYear(), 0, 1),
        endOfYear: new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999),
    };
}
/**
 * Format helpers (strings)
 */
export function iso(date = new Date()) {
    return date.toISOString();
}
export function local(date = new Date()) {
    return date.toLocaleString();
}
export function time12(date = new Date()) {
    let h = date.getHours();
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${pad(h)}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${ampm}`;
}
export function time24(date = new Date()) {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
export function custom(format, date = new Date()) {
    const map = {
        YYYY: date.getFullYear(),
        MM: pad(date.getMonth() + 1),
        DD: pad(date.getDate()),
        HH: pad(date.getHours()),
        mm: pad(date.getMinutes()),
        ss: pad(date.getSeconds()),
    };
    let result = format;
    for (const key in map) {
        result = result.replaceAll(key, String(map[key]));
    }
    return result;
}
