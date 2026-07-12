import app from 'flarum/forum/app';
import { installForumBreakpointsDebug } from '../common/breakpoints-debug/BreakpointsDebugComponent';


export { default as extend } from './extend';

app.initializers.add('antoniossss-breakpoint-inspector', () => {
  console.log('[antoniossss/flarum-breakpoint-inspector] Hello, forum!');
  installForumBreakpointsDebug();
});
