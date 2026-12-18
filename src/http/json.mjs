export async function body(request) {
    let text='';
    for await (const part of request) {
        text+=part;
        if (Buffer.byteLength(text)>4096) throw new TypeError('The request exceeds the input limit.');
    }
    try { return JSON.parse(text); }
    catch { throw new TypeError('Send a valid JSON body.'); }
}

export function write(response, result) {
    const {status=200,...payload}=result;
    response.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
    response.end(JSON.stringify(payload));
}
