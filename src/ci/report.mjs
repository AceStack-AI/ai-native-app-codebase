export function interpretRun(exitCode, text) {
    const parsed=/^# tests (\d+)$/m.exec(text);
    return { state:exitCode===0?'passed':'failed', tests:parsed?Number(parsed[1]):0 };
}
