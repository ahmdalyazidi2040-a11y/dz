import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DesignState {
    piece: string;
    neck: string;
    sleeve: string;
    cut: string;
    length: string;
    fabric: string;
    color: string;
    addons: string[];

    // Actions
    setPiece: (piece: string) => void;
    setNeck: (neck: string) => void;
    setSleeve: (sleeve: string) => void;
    setCut: (cut: string) => void;
    setLength: (length: string) => void;
    setFabric: (fabric: string) => void;
    setColor: (color: string) => void;
    toggleAddon: (addon: string) => void;
    resetDesign: () => void;
}

export const useDesignStore = create<DesignState>()(
    persist(
        (set) => ({
            piece: 'abaya',
            neck: 'round',
            sleeve: 'long',
            cut: 'loose',
            length: 'long',
            fabric: 'crepe',
            color: 'black',
            addons: [],

            setPiece: (piece) => set({ piece }),
            setNeck: (neck) => set({ neck }),
            setSleeve: (sleeve) => set({ sleeve }),
            setCut: (cut) => set({ cut }),
            setLength: (length) => set({ length }),
            setFabric: (fabric) => set({ fabric }),
            setColor: (color) => set({ color }),
            toggleAddon: (addon) =>
                set((state) => ({
                    addons: state.addons.includes(addon)
                        ? state.addons.filter((a) => a !== addon)
                        : [...state.addons, addon],
                })),

            resetDesign: () => set({
                piece: 'abaya',
                neck: 'round',
                sleeve: 'long',
                cut: 'loose',
                length: 'long',
                fabric: 'crepe',
                color: 'black',
                addons: []
            })
        }),
        {
            name: 'design-storage',
        }
    )
);
