import { createServer } from 'node:http';
import { noticeStore } from '../storage/notices.mjs';
import { noticesHandler } from '../http/router.mjs';
import { noticeService } from '../app/notices.mjs';
import { loadConfig } from './config.mjs';
import { bind } from './listener.mjs';

export async function openBoard(options) {
    const readiness={ready:false};
    const store=noticeStore(options.seed ?? []);
    const listener=createServer(noticesHandler(noticeService(store),readiness));
    const address=await bind(listener,{host:'127.0.0.1',port:options.port ?? 0});
    const config=await loadConfig(options.configPath,options);
    await options.initialize?.(store);
    readiness.ready=true;
    return { listener,port:config.port,health:'http://127.0.0.1:'+address.port+'/health' };
}
