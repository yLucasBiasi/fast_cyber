import Image from "next/image";

// 1. Importe o componente de Navegação/Cabeçalho
import { Header } from "./components/Header";

// 2. Importe o restante dos componentes
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Solutions } from "./components/Solutions";
import { Consulting } from "./components/Consulting";
import { Testimonials } from "./components/Testimonials";
// Embora não tenha sido explicitamente solicitado na ordem, o Contact.tsx
// é uma seção comum e está no seu projeto. Vou incluí-la logicamente antes do Footer.
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import Icon_whatsapp from "./components/Icon_whatsapp";


export default function Home() {
  return (
    <>
    <head>
      <title>FAST CYBER - Soluções em Tecnologia</title>
      <meta name="description" content="A FAST CYBER oferece soluções em segurança de dados, manutenção de equipamentos e licenciamento de software." />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    </head> 
      <Header />
      <Hero />
      <About />
      <Solutions />
      <Consulting />
      <Testimonials />
      <Contact />
      <Footer />
      <Icon_whatsapp />
    </>
  );
}