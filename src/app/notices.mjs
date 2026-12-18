import { validRevision } from '../domain/revision.mjs';

export function noticeService(store) {
    return {
        list() { return { status:200, notices:store.read() }; },
        acknowledge(id, revision) {
            if (!validRevision(revision)) return { status:400, error:'revision_required' };
            const row=store.get(id);
            if (!row) return { status:404, error:'notice_missing' };
            return { status:200, notice:store.save({...row,acknowledged:true}) };
        },
    };
}
