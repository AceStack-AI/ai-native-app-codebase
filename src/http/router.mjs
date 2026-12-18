import { body, write } from './json.mjs';

export function noticesHandler(service, readiness) {
    return async (request,response)=>{
        const url=new URL(request.url,'http://127.0.0.1');
        if (request.method==='GET'&&url.pathname==='/health') {
            return write(response,readiness.ready ? {ready:true} : {status:503,ready:false});
        }
        if (request.method==='GET'&&url.pathname==='/notices') return write(response,service.list());
        const route=/^\/notices\/([a-z0-9-]+)\/ack$/.exec(url.pathname);
        if (request.method==='POST'&&route) {
            try {
                return write(response,service.acknowledge(route[1],(await body(request))?.revision));
            } catch (error) {
                if (!(error instanceof TypeError)) return write(response,{status:500,error:'unexpected_failure'});
                return write(response,{status:400,error:error.message});
            }
        }
        return write(response,{status:404,error:'route_missing'});
    };
}
