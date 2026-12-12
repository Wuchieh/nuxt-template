/* eslint-disable no-alert -- Debug helpers intentionally use native alert in development. */

function DebugAlert(message?: unknown) {
    if (!import.meta.dev) return;
    alert(message);
}

function DebugServer(...args: unknown[]) {
    if (!import.meta.dev) return;
    void $fetch(
        '/api/debug',
        {
            body: args,
            method: 'POST',
        },
    );
}

export {
    DebugAlert,
    DebugServer,
};
