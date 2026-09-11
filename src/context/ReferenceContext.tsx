import React, { createContext, useContext, useState } from 'react';
import { Page } from '../pages/pages';

export interface ReferenceContextState {
  from: string;
  to: string;
  /** Вкладка, на которой находится якорь from (если не текущая) */
  fromPage?: Page;
}

type SetReferenceFunc = (reference: ReferenceContextState) => void;

export interface ReferenceContext {
  reference: ReferenceContextState;
  setReference: SetReferenceFunc;
}

export const ReferenceContext = createContext({} as ReferenceContext);

export const useReference = () => useContext<ReferenceContext>(ReferenceContext);

type ReferenceProviderProps = {
  children: React.ReactNode;
};

export const ReferenceProvider = ({ children }: ReferenceProviderProps) => {
  const [state, setState] = useState<ReferenceContextState>({
    from: '',
    to: '',
  });

  return (
    <ReferenceContext.Provider
      value={{
        reference: state,
        setReference: setState,
      }}
    >
      {children}
    </ReferenceContext.Provider>
  );
};
