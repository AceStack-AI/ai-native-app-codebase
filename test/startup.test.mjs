import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openBoard } from '../src/startup/app.mjs';

test('board can answer a health request on its real socket',async context=>{
    const board=await openBoard({port:0});
    context.after(()=>new Promise(resolve=>board.listener.close(resolve)));
    assert.equal((await (await fetch(board.health)).json()).ready,true);
});
