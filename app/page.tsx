import PortfolioJero from "./components/PortfolioJero";

export default function HomePage() {
  return (
    <main>
      <PortfolioJero />
      {/* Secciones que enlazan los botones del hero */}
      <section id="proyectos" className="mt-16" />
      <section id="contacto" className="mt-16" />
    </main>
  );
}
