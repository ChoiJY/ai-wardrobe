import React, { createContext, useContext, useEffect, useState } from 'react';
import { wardrobeRepository } from './repository';
import { initialOwned } from './seed';
import { FitFeedback, OwnedGarment } from './types';
type ContextValue = { items: OwnedGarment[]; ready: boolean; updateFeedback: (id: string, feedback: FitFeedback) => Promise<void>; reset: () => Promise<void> };
const Context = createContext<ContextValue | null>(null);
export function WardrobeProvider({ children }: React.PropsWithChildren) { const [items, setItems] = useState(initialOwned); const [ready, setReady] = useState(false); useEffect(() => { wardrobeRepository.load().then(setItems).finally(() => setReady(true)); }, []); const updateFeedback = async (id: string, feedback: FitFeedback) => setItems(await wardrobeRepository.updateFeedback(id, feedback)); const reset = async () => setItems(await wardrobeRepository.reset()); return <Context.Provider value={{ items, ready, updateFeedback, reset }}>{children}</Context.Provider>; }
export function useWardrobe() { const value = useContext(Context); if (!value) throw new Error('WardrobeProvider is missing'); return value; }
