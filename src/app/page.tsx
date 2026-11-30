import Menu from "./components/menu/page";
import Background from "./components/background/page";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="relative min-h-screen">
        <Menu />
        <Background />
        <section className="relative z-5 flex min-h-screen items-center justify-center px-6 py-24">
          <div className="w-full max-w-md rounded-2xl border border-white/20 bg-green-400/5 p-8 text-white shadow-xl backdrop-blur-xxs">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
              Efeito de vidro
            </p>
            <h1 className="text-2xl font-semibold">Glassmorphism</h1>
            <p className="mt-3 text-green-400/80">
              Uma superfície translúcida com desfoque do fundo, borda suave e sombra.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
