import { once } from 'node:events';

export async function bind(server, address) {
    server.listen(address.port,address.host);
    await once(server,'listening');
    return {port:server.address().port,host:address.host};
}
