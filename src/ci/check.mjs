import { spawnSync } from 'node:child_process';
import { selectChecks } from './map.mjs';
import { interpretRun } from './report.mjs';

const selected=selectChecks(process.argv.slice(2));
const reporter=spawnSync(process.execPath,['--test','--test-reporter=tap',...selected],{ encoding:'utf8' });
const result=interpretRun(reporter.status,reporter.stdout??'');
console.log(JSON.stringify({selected,...result}));
if(result.state!=='passed') process.exitCode=1;
