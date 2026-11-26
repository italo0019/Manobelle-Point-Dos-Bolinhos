import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection, type CustomCombo } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [combos, setCombos] = useState<CustomCombo[]>([]);
  const [addonNotes, setAddonNotes] = useState<Record<string, string>>({});

  function handleIncrement(itemId: string) {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
  }

  function handleDecrement(itemId: string) {
    setQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return {
        ...prev,
        [itemId]: current - 1,
      };
    });
  }

  function handleAddCombo(combo: CustomCombo) {
    setCombos((prev) => [...prev, combo]);
  }

  function handleRemoveCombo(uid: string) {
    setCombos((prev) => prev.filter((item) => item.uid !== uid));
  }

  function handleAddonNoteChange(groupTitle: string, value: string) {
    setAddonNotes((prev) => ({
      ...prev,
      [groupTitle]: value,
    }));
  }

  function handleClear() {
    setQuantities({});
    setCombos([]);
    setAddonNotes({});
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ice flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <MenuSection
            quantities={quantities}
            addonNotes={addonNotes}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onAddCombo={handleAddCombo}
            onAddonNoteChange={handleAddonNoteChange}
          />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
        <OrderDrawer
          quantities={quantities}
          combos={combos}
          addonNotes={addonNotes}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRemoveCombo={handleRemoveCombo}
          onClear={handleClear}
        />
      </div>
    </MotionConfig>
  );
}
