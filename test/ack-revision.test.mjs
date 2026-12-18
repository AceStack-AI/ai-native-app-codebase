import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startForRequest } from './helpers.mjs';

test('a stale acknowledgement does not change the notice',async context=>{
    const request=await startForRequest(context);
    const stale=await request('/notices/restock/ack',2);
    assert.equal(stale.status,409);
    assert.equal((await (await request('/notices')).json()).notices[0].acknowledged,false);
});
