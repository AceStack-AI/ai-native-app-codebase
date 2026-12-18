import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectChecks } from '../src/ci/map.mjs';
import { startForRequest } from './helpers.mjs';

test('the affected integration check catches and rejects a stale acknowledgement',async context=>{
    const checks=selectChecks(['src/app/notices.mjs']);
    assert.ok(checks.includes('test/ack-revision.test.mjs'));
    const request=await startForRequest(context);
    assert.equal((await request('/notices/restock/ack',2)).status,409);
});
