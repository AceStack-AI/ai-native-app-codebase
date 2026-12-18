import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startForRequest } from './helpers.mjs';

test('ordinary reads and acknowledgements return the current notice',async context=>{
    const request=await startForRequest(context);
    assert.equal((await (await request('/notices')).json()).notices[0].revision,3);
    const response=await request('/notices/restock/ack',3);
    assert.equal(response.status,200);
    assert.equal((await response.json()).notice.acknowledged,true);
});

test('unknown notices and invalid versions have distinct failures',async context=>{
    const request=await startForRequest(context);
    assert.equal((await request('/notices/missing/ack',3)).status,404);
    assert.equal((await request('/notices/restock/ack',0)).status,400);
});
