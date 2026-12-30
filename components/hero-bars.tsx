import { FallingBars } from "@/components/falling-bars";
import { festiveOffer } from "@/lib/offers";

/** The falling bars behind an inner page's dark hero. During the festive offer the theme's snow takes their place. */
export function HeroBars() {
  return festiveOffer.active ? null : <FallingBars />;
}
