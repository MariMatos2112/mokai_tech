import { CallToActionSection } from '../sections/landing/CallToActionSection'
import { DeliverySection } from '../sections/landing/DeliverySection'
import { FooterSection } from '../sections/landing/FooterSection'
import { HeaderBar } from '../sections/landing/HeaderBar'
import { HeroSection } from '../sections/landing/HeroSection'
import { OverviewSection } from '../sections/landing/OverviewSection'

export function LandingPage() {
  return (
    <div className="page-shell">
      <HeaderBar />
      <HeroSection />
      <main>
        <OverviewSection />
        <DeliverySection />
        <CallToActionSection />
      </main>
      <FooterSection />
    </div>
  )
}
