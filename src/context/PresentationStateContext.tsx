import React, { createContext, useContext, useState } from 'react';

interface PresentationInteractiveState {
  selectedTermId: string;
  setSelectedTermId: (id: string) => void;
  flowIndex: number;
  setFlowIndex: (idx: number) => void;
  revealedCards: Record<string, boolean>;
  toggleRevealCard: (id: string) => void;
  setAllRevealedCards: (open: boolean) => void;
  activeSpectrumId: string;
  setActiveSpectrumId: (id: string) => void;
  activeRealmId: string;
  setActiveRealmId: (id: string) => void;
  activeLayerId: string;
  setActiveLayerId: (id: string) => void;
  activeQuadrantId: string;
  setActiveQuadrantId: (id: string) => void;
  activeAqalElementId: string;
  setActiveAqalElementId: (id: string) => void;
  stateStageView: 'both' | 'states' | 'stages';
  setStateStageView: (v: 'both' | 'states' | 'stages') => void;
  preTransFocus: 'prepersonal' | 'transpersonal';
  setPreTransFocus: (v: 'prepersonal' | 'transpersonal') => void;
  caseLens: 'none' | 'james' | 'wilber' | 'both';
  setCaseLens: React.Dispatch<React.SetStateAction<'none' | 'james' | 'wilber' | 'both'>>;
  pollVotes: Record<string, number>;
  selectedPollId: string | null;
  votePoll: (optionId: string) => void;
  resetPoll: () => void;
  localNotes: string[];
  addLocalNote: (text: string) => void;
}

const PresentationStateContext = createContext<PresentationInteractiveState | null>(null);

export function PresentationStateProvider({ children }: { children: React.ReactNode }) {
  const [selectedTermId, setSelectedTermId] = useState<string>('kesadaran');
  const [flowIndex, setFlowIndex] = useState<number>(0);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({
    ineffability: true,
  });
  const [activeSpectrumId, setActiveSpectrumId] = useState<string>('kesadaran-spiritualitas');
  const [activeRealmId, setActiveRealmId] = useState<string>('prepersonal');
  const [activeLayerId, setActiveLayerId] = useState<string>('psychic');
  const [activeQuadrantId, setActiveQuadrantId] = useState<string>('I');
  const [activeAqalElementId, setActiveAqalElementId] = useState<string>('quadrants');
  const [stateStageView, setStateStageView] = useState<'both' | 'states' | 'stages'>('both');
  const [preTransFocus, setPreTransFocus] = useState<'prepersonal' | 'transpersonal'>('prepersonal');
  const [caseLens, setCaseLens] = useState<'none' | 'james' | 'wilber' | 'both'>('none');
  const [pollVotes, setPollVotes] = useState<Record<string, number>>({
    'state-only': 0,
    'bridge-reflection': 0,
    'context-needed': 0,
  });
  const [selectedPollId, setSelectedPollId] = useState<string | null>(null);
  const [localNotes, setLocalNotes] = useState<string[]>([]);

  const toggleRevealCard = (id: string) => {
    setRevealedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllRevealedCards = (open: boolean) => {
    if (open) {
      setRevealedCards({
        ineffability: true,
        noetic: true,
        transiency: true,
        passivity: true,
      });
    } else {
      setRevealedCards({});
    }
  };

  const votePoll = (optionId: string) => {
    setPollVotes((prev) => {
      const next = { ...prev };
      if (selectedPollId && next[selectedPollId] > 0) {
        next[selectedPollId] -= 1;
      }
      next[optionId] = (next[optionId] || 0) + 1;
      return next;
    });
    setSelectedPollId(optionId);
  };

  const resetPoll = () => {
    setPollVotes({ 'state-only': 0, 'bridge-reflection': 0, 'context-needed': 0 });
    setSelectedPollId(null);
  };

  const addLocalNote = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLocalNotes((prev) => [trimmed, ...prev].slice(0, 6));
  };

  return (
    <PresentationStateContext.Provider
      value={{
        selectedTermId,
        setSelectedTermId,
        flowIndex,
        setFlowIndex,
        revealedCards,
        toggleRevealCard,
        setAllRevealedCards,
        activeSpectrumId,
        setActiveSpectrumId,
        activeRealmId,
        setActiveRealmId,
        activeLayerId,
        setActiveLayerId,
        activeQuadrantId,
        setActiveQuadrantId,
        activeAqalElementId,
        setActiveAqalElementId,
        stateStageView,
        setStateStageView,
        preTransFocus,
        setPreTransFocus,
        caseLens,
        setCaseLens,
        pollVotes,
        selectedPollId,
        votePoll,
        resetPoll,
        localNotes,
        addLocalNote,
      }}
    >
      {children}
    </PresentationStateContext.Provider>
  );
}

export function usePresentationState() {
  const ctx = useContext(PresentationStateContext);
  if (!ctx) {
    throw new Error('usePresentationState must be used within PresentationStateProvider');
  }
  return ctx;
}
