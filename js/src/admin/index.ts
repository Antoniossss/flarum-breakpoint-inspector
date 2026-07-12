import app from 'flarum/admin/app';
import { installAdminExtensionPageBreakpointsDebug } from '../common/breakpoints-debug/BreakpointsDebugComponent';

export { default as extend } from './extend';

app.initializers.add('antoniossss-breakpoint-inspector', () => {
  console.log('[antoniossss/flarum-breakpoint-inspector] Hello, admin!');
  installAdminExtensionPageBreakpointsDebug();
});
