import { CodeXml, ExternalLink, MessageSquareWarning, Star } from 'lucide-react';
import { Icon } from 'shotbrush-core/components/Icon';
import panoplieLogo from '@/assets/panoplie.svg';
import { i18n } from '@/utils/i18n';
import { contributeUrl, issueReportUrl, panoplieUrl, storeReviewUrl } from '@/utils/support-links';
import './support-links.scss';

export function SupportLinks() {
  const links = [
    {
      href: panoplieUrl,
      icon: <img className="support-links__logo" src={panoplieLogo} alt="" />,
      label: i18n.t('support.panoplie'),
      hint: i18n.t('support.panoplieHint'),
    },
    {
      href: storeReviewUrl,
      icon: <Icon icon={Star} />,
      label: i18n.t('support.rate'),
      hint: i18n.t(storeReviewUrl === null ? 'support.rateSoon' : 'support.rateHint'),
    },
    {
      href: contributeUrl,
      icon: <Icon icon={CodeXml} />,
      label: i18n.t('support.source'),
      hint: i18n.t('support.sourceHint'),
    },
    {
      href: issueReportUrl,
      icon: <Icon icon={MessageSquareWarning} />,
      label: i18n.t('support.report'),
      hint: i18n.t('support.reportHint'),
    },
  ];

  return (
    <ul className="support-links">
      {links.map(({ href, icon, label, hint }) => {
        const content = (
          <>
            <span className="support-links__icon">{icon}</span>
            <span className="support-links__text">
              <span className="support-links__label">{label}</span>
              <span className="support-links__hint">{hint}</span>
            </span>
          </>
        );
        return (
          <li key={label} className="support-links__item">
            {href === null ? (
              <button
                className="support-links__link support-links__link--disabled"
                type="button"
                disabled
              >
                {content}
              </button>
            ) : (
              <a className="support-links__link" href={href} target="_blank" rel="noreferrer">
                {content}
                <Icon icon={ExternalLink} small />
                <span className="visually-hidden"> {i18n.t('credit.newTab')}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
