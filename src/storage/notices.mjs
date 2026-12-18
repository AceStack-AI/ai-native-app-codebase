export function noticeStore(seed) {
    const rows = new Map(seed.map(notice=>[notice.id,structuredClone(notice)]));
    return {
        get(id) { return rows.has(id) ? structuredClone(rows.get(id)) : null; },
        read() { return [...rows.values()].map(row=>structuredClone(row)); },
        save(next) { rows.set(next.id,structuredClone(next)); return structuredClone(next); },
    };
}
