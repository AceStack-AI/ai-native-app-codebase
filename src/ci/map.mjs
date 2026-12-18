export function selectChecks(paths) {
    const selected=new Set(['test/smoke.test.mjs']);
    for(const file of paths) {
        if(file.startsWith('src/startup/')) selected.add('test/startup.test.mjs');
        if(file.startsWith('test/') && file.endsWith('.test.mjs')) selected.add(file);
    }
    return [...selected].sort();
}
