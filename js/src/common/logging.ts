function log(...args: unknown[]): void {
  console.log('[Breakpoints-Inspector]', ...args);
}

function warn(...args: unknown[]): void {
  console.warn('[Breakpoints-Inspector]', ...args);
}

export const logger = {
  log,
  warn,
};
