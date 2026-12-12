/* eslint-disable no-console -- Debug helper intentionally uses console in development. */
function Debug(...args: unknown[]) {
    if (!import.meta.dev) return;
    console.log(...args);
}

export { Debug };
