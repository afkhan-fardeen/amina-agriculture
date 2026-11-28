import JsonLd from '@/components/JsonLd';
import Behaviors from '@/components/Behaviors';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Capacity from '@/components/Capacity';
import Work from '@/components/Work';
import Band from '@/components/Band';
import Clients from '@/components/Clients';
import Care from '@/components/Care';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

export default function Page() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <div className="after">
          <Services />
          <Capacity />
          <Work />
          <Band />
          <Clients />
          <Care />
          <Contact />
          <Footer />
        </div>
      </main>
      <WhatsAppFab />
      <Behaviors />
    </>
  );
}
