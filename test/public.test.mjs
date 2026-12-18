import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openBoard } from '../src/startup/app.mjs';

test('an ephemeral listening port is reported accurately',async context=>{
    const board=await openBoard({port:0});
    context.after(()=>new Promise(resolve=>board.listener.close(resolve)));
    assert.ok(board.port > 0);
    assert.equal(board.port,board.listener.address().port);
    assert.equal((await fetch(board.health)).status,200);
});
