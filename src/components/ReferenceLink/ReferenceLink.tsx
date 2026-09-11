import React from 'react';
import { useReference } from '../../context/ReferenceContext';
import { usePage } from '../../context/PageContext';
import { Page } from '../../pages/pages';
import { scrollToAnchor } from '../../helpers/scrollToAnchor';

type Props = {
  from: string;
  to: string;
  children?: React.ReactNode;
  /** Вкладка, на которой лежит якорь from (если ссылка ведёт с другой вкладки) */
  fromPage?: Page;
  /** Вкладка, на которую нужно переключиться, чтобы увидеть якорь to */
  toPage?: Page;
};

export default function ReferenceLink({ from, to, children, fromPage, toPage }: Props) {
  const { setReference } = useReference();
  const { setActivePage } = usePage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();

    if (toPage) setActivePage(toPage);
    setReference({ from, to, fromPage });
    setTimeout(() => scrollToAnchor(to), 50);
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
