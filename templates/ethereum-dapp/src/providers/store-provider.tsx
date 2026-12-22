import { type ReactNode, createContext, useState } from 'react';

import { createRootStore } from '@/store';

type Props = {
  children: ReactNode;
};

export type StoreApi = ReturnType<typeof createRootStore>;

export const StoreContext = createContext<StoreApi | undefined>(undefined);

const StoreProvider = ({ children }: Props) => {
  const [store] = useState(createRootStore);

  return <StoreContext value={store}>{children}</StoreContext>;
};

export default StoreProvider;
