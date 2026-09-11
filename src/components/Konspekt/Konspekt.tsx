import React from 'react';
import { konspekt, KonspektItem, KonspektRef } from '../../data/konspekt';
import { renderTokens } from '../../helpers/renderTokens';
import ReferenceLink from '../ReferenceLink/ReferenceLink';
import { Page } from '../../pages/pages';

export const KONSPEKT_ANCHOR = 'konspekt';

/**
 * Ссылка на источник тезиса. Пункты Правил ведут на вкладку с текстом,
 * остальные источники (описания знаков, номера вопросов) показываются как текст.
 */
const Ref = ({ label, to }: KonspektRef) =>
  to ? (
    <ReferenceLink from={KONSPEKT_ANCHOR} to={to} fromPage={Page.Konspekt} toPage={Page.TrafficRules}>
      {label}
    </ReferenceLink>
  ) : (
    <>{label}</>
  );

const Item = ({ value, text, source }: KonspektItem) => (
  <li className={value ? 'konspekt__item konspekt__item--value' : 'konspekt__item'}>
    {value && <span className='konspekt__value'>{value}</span>}
    <span className='konspekt__text'>
      {renderTokens(text)}
      {source && (
        <span className='konspekt__ref'>
          <Ref {...source} />
        </span>
      )}
    </span>
  </li>
);

export default function Konspekt() {
  return (
    <div className='konspekt'>
      <span id={KONSPEKT_ANCHOR} />

      <p className='konspekt__intro'>
        Короткие тезисы для запоминания перед экзаменом. Каждый тезис ведёт на пункт Правил, из которого он взят.
      </p>

      <nav className='konspekt__toc'>
        {konspekt.map(({ id, title }) => (
          <a key={id} href={`#k-${id}`}>
            {title}
          </a>
        ))}
      </nav>

      {konspekt.map(({ id, title, blocks }) => (
        <section className='konspekt__section' key={id} id={`k-${id}`}>
          <h2>{title}</h2>

          <div className='konspekt__blocks'>
            {blocks.map((block, bi) => (
              <div className='konspekt__block' key={bi}>
                {block.title && <h3>{block.title}</h3>}
                <ul>
                  {block.items.map((item, i) => (
                    <Item key={i} {...item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
