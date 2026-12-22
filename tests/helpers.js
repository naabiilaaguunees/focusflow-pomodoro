
// Replace a global variable temporarily

export function mockGlobal(t, name, value) {

    const original = Object.getOwnPropertyDescriptor(
        globalThis,
        name
    );

    Object.defineProperty(globalThis, name, {
        value: value,
        configurable: true,
        writable: true
    });

    t.after(() => {

        if (original) {

            Object.defineProperty(
                globalThis,
                name,
                original
            );

        } else {

            delete globalThis[name];

        }

    });
}


// Create a mock localStorage

export function createMockStorage() {

    const data = new Map();

    return {

        setItem(key, value) {

            data.set(String(key), String(value));

        },

        getItem(key) {

            return data.get(String(key)) ?? null;

        },

        removeItem(key) {

            data.delete(String(key));

        },

        clear() {

            data.clear();

        }

    };
}
