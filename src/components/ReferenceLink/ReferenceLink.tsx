import React from 'react';
import { useReference } from '../../context/ReferenceContext';

type Props = {
  from: string;
  to: string;
  children?: React.ReactNode;
};

export default function ReferenceLink({ from, to, children }: Props) {
  const { setReference } = useReference();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();

    setTimeout(() => {
      const targetElement = document.querySelector(`span[id="${to}"]`) as HTMLDivElement | null;

      if (!targetElement) return;

      // Без smooth: при включённом «уменьшить движение» Chrome игнорирует плавный scrollTo
      targetElement.scrollIntoView({ block: 'start' });
    }, 300);

    setReference({
      from,
      to,
    });
  };

  return (
    <a
      href={`#${to}`}
      onClick={handleClick}
      style={{
        color: 'var(--reference-link)',
        textDecoration: 'underline',
        cursor: 'pointer',
      }}
    >
      {children ?? to}
    </a>
  );
}
