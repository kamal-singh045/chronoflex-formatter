function pad(num: number): string {
  return String(num).padStart(2, "0");
}

export function now(): Date {
  return new Date();
}

export function clone(date: Date = new Date()): Date {
  return new Date(date.getTime());
}

export function parts(date: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
} {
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
export function variants(date: Date = new Date()): {
  original: Date;
  startOfDay: Date;
  endOfDay: Date;
  startOfMonth: Date;
  endOfMonth: Date;
  startOfYear: Date;
  endOfYear: Date;
} {
  return {
    original: clone(date),

    startOfDay: new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      0,
      0,
      0,
      0,
    ),

    endOfDay: new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      23,
      59,
      59,
      999,
    ),

    startOfMonth: new Date(date.getFullYear(), date.getMonth(), 1),

    endOfMonth: new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,
      23,
      59,
      59,
      999,
    ),

    startOfYear: new Date(date.getFullYear(), 0, 1),

    endOfYear: new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999),
  };
}

/**
 * Format helpers (strings)
 */

export function iso(date: Date = new Date()): string {
  return date.toISOString();
}

export function local(date: Date = new Date()): string {
  return date.toLocaleString();
}

export function time12(date: Date = new Date()): string {
  let h = date.getHours();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;

  return `${pad(h)}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${ampm}`;
}

export function time24(date: Date = new Date()): string {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function custom(format: string, date: Date = new Date()): string {
  const map: Record<string, string | number> = {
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
