import { override } from 'flarum/common/extend';
import Component from 'flarum/common/Component';
import { logger } from '../logging';

export function installForumBreakpointsDebug() {
  logger.log('Overriding Footer#view method');
  override('flarum/forum/components/Footer', 'view', (): JSX.Element => {
    return <BreakpointsDebugComponent />;
  });
}

export function installAdminExtensionPageBreakpointsDebug() {
  logger.log('Overriding ExtensionPage#view method');
  override('flarum/admin/components/ExtensionPage', 'view', (originalView, attrs) => {
    return [originalView(attrs), <BreakpointsDebugComponent />];
  });
}

class BreakpointsDebugComponent extends Component {
  view() {
    return (
      <div class="breakpoints-debug">
        <div class="elements">
          <div class="desktop-xxxl">@desktop-xxxl</div>
          <div class="desktop-xxl">@desktop-xxl</div>
          <div class="desktop-xl">@desktop-xl</div>
          <div class="desktop-hd">@desktop-hd</div>
          <div class="desktop-up">@desktop-up</div>
          <div class="desktop">@desktop</div>
          <div class="tablet-up">@tablet-up</div>
          <div class="tablet">@tablet</div>
          <div class="phone">@phone</div>
          <div class="small-phone">@small-phone</div>
        </div>
      </div>
    );
  }
}
export default {};
