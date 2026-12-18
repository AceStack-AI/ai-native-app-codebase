import { readFile } from 'node:fs/promises';

export async function loadConfig(configPath, overrides = {}) {
    const file = configPath ? JSON.parse(await readFile(configPath,'utf8')) : {};
    const provided = overrides.port ?? file.port;
    const port = provided === undefined ? 4197 : Number(provided);
    if ((provided !== undefined && !/^\d+$/.test(String(provided))) || !Number.isInteger(port) || port < 0 || port > 65535) {
        throw new TypeError('The port must be an integer from 0 to 65535.');
    }
    if (file.host !== undefined && file.host !== '127.0.0.1') throw new TypeError('The board only listens on loopback.');
    return { host:'127.0.0.1', port };
}
