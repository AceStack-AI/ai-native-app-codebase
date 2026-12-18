import { once } from 'node:events';
import { noticeStore } from '../src/storage/notices.mjs';
import { noticeService } from '../src/app/notices.mjs';
import { noticesHandler } from '../src/http/router.mjs';
import { createServer } from 'node:http';

export const seed=[{id:'restock',revision:3,title:'Inventory check',acknowledged:false}];

export async function startForRequest(context) {
    const store=noticeStore(seed);
    const server=createServer(noticesHandler(noticeService(store),{ready:true}));
    server.listen(0,'127.0.0.1');await once(server,'listening');
    context.after(()=>new Promise(resolve=>server.close(resolve)));
    return (path, revision) => fetch('http://127.0.0.1:'+server.address().port+path, revision===undefined ? undefined : {
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision}),
    });
}
