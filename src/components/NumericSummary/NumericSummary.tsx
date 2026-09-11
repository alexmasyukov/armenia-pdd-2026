import React, { useState } from 'react';
import { numericSummary, QUESTIONS_BASE_URL } from '../../data/numericSummary';
import { renderTokens } from '../../helpers/renderTokens';
import ReferenceLink from '../ReferenceLink/ReferenceLink';

export const SUMMARY_ANCHOR = 'summary';

const STORAGE_KEY = 'numeric-summary-open';

const readOpen = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== '0';
  } catch (_) {
    return true;
  }
};

export default function NumericSummary() {
  const [open, setOpen] = useState(readOpen);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch (_) {
      /* ignore */
    }
  };

  return (
    <section className='numeric-summary'>
      <span id={SUMMARY_ANCHOR} />

      <div className='numeric-summary__header' onClick={toggle}>
        <h2>Числа в ПДД: шпаргалка</h2>
        <span className='numeric-summary__toggle'>{open ? 'Свернуть' : 'Развернуть'}</span>
      </div>

      {open && (
        <div className='numeric-summary__grid'>
          {numericSummary.map(({ title, slug, rows }) => (
            <div className='numeric-summary__section' key={title}>
              <h3>
                {title}
                <a
                  className='numeric-summary__questions'
                  href={`${QUESTIONS_BASE_URL}/${slug}`}
                  target='_blank'
                  rel='noreferrer'
                >
                  вопросы
                </a>
              </h3>
              <table>
                <tbody>
                  {rows.map(({ value, what, ref }, i) => (
                    <tr key={i}>
                      <td className='numeric-summary__value'>{value}</td>
                      <td>
                        {renderTokens(what)}
                        {ref && (
                          <span className='numeric-summary__ref'>
                            <ReferenceLink from={SUMMARY_ANCHOR} to={ref.to}>
                              {ref.label}
                            </ReferenceLink>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
