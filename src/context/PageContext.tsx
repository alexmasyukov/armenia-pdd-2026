import React, { createContext, useContext } from 'react';
import { Page } from '../pages/pages';

export interface PageContextValue {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const PageContext = createContext<PageContextValue>({
  activePage: Page.TrafficRules,
  setActivePage: () => undefined,
});

export const usePage = () => useContext(PageContext);

type Props = PageContextValue & { children: React.ReactNode };

export const PageProvider = ({ children, ...value }: Props) => (
  <PageContext.Provider value={value}>{children}</PageContext.Provider>
);
