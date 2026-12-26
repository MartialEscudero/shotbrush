import { i18n } from '@/utils/i18n';
import { authorUrl, panoplieUrl } from '@/utils/support-links';
import './credit.scss';

export function Credit() {
  return (
    <p className="credit">
      {i18n.t('credit.tool')}{' '}
      <a className="credit__link" href={panoplieUrl} target="_blank" rel="noreferrer">
        Panoplie
        <span className="visually-hidden"> {i18n.t('credit.newTab')}</span>
      </a>
      , {i18n.t('credit.author')}{' '}
      <a className="credit__link" href={authorUrl} target="_blank" rel="noreferrer">
        Martial Escudero
        <span className="visually-hidden"> {i18n.t('credit.newTab')}</span>
      </a>
    </p>
  );
}
