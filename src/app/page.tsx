import { EditorialFooter } from "@/components/EditorialFooter";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialPaymentCards } from "@/components/EditorialPaymentCards";
import { FloatingNav } from "@/components/FloatingNav";
import { FunStickerSection } from "@/components/FunStickerSection";
import { GrandTotalSection } from "@/components/GrandTotalSection";
import { PurpleCountdownSection } from "@/components/PurpleCountdownSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F8F7F4] text-[#171717]">
      <FloatingNav />
      <main>
        <EditorialHero />
        <PurpleCountdownSection />
        <EditorialPaymentCards />
        <GrandTotalSection />
        <FunStickerSection />
      </main>
      <EditorialFooter />
    </div>
  );
}
