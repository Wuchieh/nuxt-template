import type { UnknownRecord } from 'type-fest';

type ObjectValueStringKey<T extends UnknownRecord> = {
    [K in keyof T]: T[K] extends string ? K : never
}[keyof T];

type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type {
    ObjectValueStringKey,
    Optional,
};
