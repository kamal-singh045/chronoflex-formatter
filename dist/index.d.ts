export declare function now(): Date;
export declare function clone(date?: Date): Date;
export declare function parts(date?: Date): {
    year: number;
    month: number;
    day: number;
    hours: number;
    minutes: number;
    seconds: number;
    milliseconds: number;
};
/**
 * Return multiple Date variations (still Date objects)
 */
export declare function variants(date?: Date): {
    original: Date;
    startOfDay: Date;
    endOfDay: Date;
    startOfMonth: Date;
    endOfMonth: Date;
    startOfYear: Date;
    endOfYear: Date;
};
/**
 * Format helpers (strings)
 */
export declare function iso(date?: Date): string;
export declare function local(date?: Date): string;
export declare function time12(date?: Date): string;
export declare function time24(date?: Date): string;
export declare function custom(format: string, date?: Date): string;
