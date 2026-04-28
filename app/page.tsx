import LandingSection from "@/components/sections/landing";
import EditorialHeritage from "@/components/sections/editorial-heritage";
import MenuBento from "@/components/sections/menu-bento";
import BookingForm from "@/components/sections/booking-form";
import FloatingActions from "@/components/floating-actions";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#1A1A1A] text-[#F5F5F5] font-sans selection:bg-[#991B1B] selection:text-[#E8AF30]">
      <LandingSection />
      <EditorialHeritage />
      <MenuBento />
      <BookingForm />
      <Footer />
      <FloatingActions />
    </main>
  );
}
