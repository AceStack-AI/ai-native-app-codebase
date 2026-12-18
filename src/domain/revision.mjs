export function validRevision(value) {
    return Number.isSafeInteger(value) && value >= 1;
}
