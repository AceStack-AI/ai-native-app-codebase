import { openBoard } from '../startup/app.mjs';
import fixture from '../../fixtures/notices.json' with { type:'json' };
const configPath = process.argv[2];
try {
    const {health,port}=await openBoard({configPath,port:process.env.NOTICE_PORT===undefined ? undefined : process.env.NOTICE_PORT,seed:fixture});
    console.log(JSON.stringify({health,port}));
} catch(error) {
    console.error(error.message);
    process.exitCode=1;
}
