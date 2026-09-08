import React from 'react';
import { useReference } from '../../context/ReferenceContext';

type Props = {
  is: string;
};

export default function Reference({ is }: Props) {
  const {
    setReference,
    reference: { from, to },
  } = useReference();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();

    setReference({
      from,
      to: '',
    });

    setTimeout(() => {
      const targetElement = document.querySelector(`span[id="${from}"]`) as HTMLDivElement | null;

      if (!targetElement) return;

      // Без smooth: при включённом «уменьшить движение» Chrome игнорирует плавный scrollTo
      targetElement.scrollIntoView({ block: 'start' });
    }, 300);
  };

  if (to === is) {
    return (
      <span
        id={is}
        style={{
          background: 'var(--reference-bg)',
          color: 'var(--reference-color)',
          padding: '3px',
        }}
      >
        <a
          onClick={handleClick}
          href={`#${from}`}
          style={{
            color: 'var(--reference-color)',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          {from === 'summary' ? 'Назад к шпаргалке' : `Назад к ПДД-${from}`}
        </a>
      </span>
    );
  }

  if (from === is) {
    return (
      <span
        id={is}
        style={{
          background: 'var(--reference-bg)',
          color: 'var(--reference-color)',
          padding: '3px',
        }}
      >
        Здесь:
      </span>
    );
  }

  return <span id={is} />;
}
