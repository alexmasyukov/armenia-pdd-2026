import React, { useState } from 'react';
import { numericSummary } from '../../data/numericSummary';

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
      <div className='numeric-summary__header' onClick={toggle}>
        <h2>Числа в ПДД: шпаргалка</h2>
        <span className='numeric-summary__toggle'>{open ? 'Свернуть' : 'Развернуть'}</span>
      </div>

      {open && (
        <div className='numeric-summary__grid'>
          {numericSummary.map(({ title, rows }) => (
            <div className='numeric-summary__section' key={title}>
              <h3>{title}</h3>
              <table>
                <tbody>
                  {rows.map(({ value, what, ref }, i) => (
                    <tr key={i}>
                      <td className='numeric-summary__value'>{value}</td>
                      <td>
                        {what}
                        {ref && <span className='numeric-summary__ref'>{ref}</span>}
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
