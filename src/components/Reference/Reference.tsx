import React from 'react';
import { useReference } from '../../context/ReferenceContext';
import { usePage } from '../../context/PageContext';
import { scrollToAnchor } from '../../helpers/scrollToAnchor';

const BACK_LABELS: Record<string, string> = {
  summary: 'Назад к шпаргалке',
  konspekt: 'Назад к конспекту',
};

type Props = {
  is: string;
};

export default function Reference({ is }: Props) {
  const {
    setReference,
    reference: { from, to, fromPage },
  } = useReference();
  const { setActivePage } = usePage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();

    setReference({ from, to: '' });
    if (fromPage) setActivePage(fromPage);
    setTimeout(() => scrollToAnchor(from), 50);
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
          {BACK_LABELS[from] ?? `Назад к ПДД-${from}`}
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
