import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  CodeXml,
  Layers3,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";

const stack = ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "APIs"];

const whatsapp = {
  phone: "5582996822030",
  message: "Olá, Igor! Encontrei seu portfólio e gostaria de conversar sobre um projeto.",
};

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Interfaces que fazem sentido",
    description:
      "Experiências rápidas, responsivas e intuitivas — pensadas para pessoas, não só para telas.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    number: "02",
    icon: Server,
    title: "Back-end pronto para crescer",
    description:
      "APIs bem estruturadas e integrações confiáveis para manter cada parte do produto conectada.",
    tags: ["Node.js", "APIs", "Dados"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Produto de ponta a ponta",
    description:
      "Do primeiro rascunho à entrega: decisões técnicas alinhadas com os objetivos do projeto.",
    tags: ["Full stack", "Acessibilidade", "Performance"],
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#090b0a] text-[#f3f5f2]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-[#b7f36b]/[0.07] blur-[120px]" />
        <div className="absolute right-[-14rem] top-[35rem] h-[34rem] w-[34rem] rounded-full bg-[#b7f36b]/[0.05] blur-[140px]" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <a
          href="#inicio"
          aria-label="Igor Santos, início"
          className="group flex items-center gap-3"
        >
          <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b7f36b] transition group-hover:border-[#b7f36b]/40">
            <Braces size={19} strokeWidth={1.8} />
          </span>
          <span className="text-sm font-semibold tracking-wide">
            igor<span className="text-[#b7f36b]">.</span>santos
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 text-sm text-white/55 md:flex"
        >
          <a className="transition hover:text-white" href="#sobre">
            Sobre
          </a>
          <a className="transition hover:text-white" href="#atuacao">
            O que faço
          </a>
          <a className="transition hover:text-white" href="#stack">
            Stack
          </a>
        </nav>

        <a
          href={`https://wa.me/${whatsapp.phone}?text=${encodeURIComponent(whatsapp.message)}`}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#b7f36b]/50 hover:text-[#b7f36b] sm:px-5 sm:text-sm"
        >
          Vamos conversar
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </header>

      <section
        id="inicio"
        className="relative mx-auto grid min-h-[calc(100svh-88px)] w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16 lg:pb-24 lg:pt-4"
      >
        <div className="relative z-10 max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#b7f36b]/20 bg-[#b7f36b]/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-[#d0f7a5]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#b7f36b] opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-[#b7f36b]" />
            </span>
            DESENVOLVEDOR FULL STACK
          </div>

          <h1 className="text-[clamp(3.2rem,7.3vw,6.6rem)] font-medium leading-[0.98] tracking-[-0.075em]">
            Código com
            <br />
            <span className="text-[#b7f36b]">propósito.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
            Olá, eu sou o Igor. Transformo ideias em experiências digitais
            completas — do detalhe da interface à lógica por trás de cada
            funcionalidade.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#atuacao"
              className="group inline-flex items-center gap-3 rounded-full bg-[#b7f36b] px-6 py-3.5 text-sm font-semibold text-[#11150d] transition hover:bg-[#c7ff80]"
            >
              Conheça meu trabalho
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm text-white/60 transition hover:text-white"
            >
              Sobre mim <ArrowDown size={15} />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs tracking-wide text-white/40 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Code2 size={15} className="text-[#b7f36b]/80" />
              Front-end
            </span>
            <span className="inline-flex items-center gap-2">
              <Server size={15} className="text-[#b7f36b]/80" />
              Back-end
            </span>
            <span className="inline-flex items-center gap-2">
              <Layers3 size={15} className="text-[#b7f36b]/80" />
              Visão de produto
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[31rem] lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2.5rem] border border-white/[0.06] sm:-inset-7"
          />
          <div className="absolute -right-3 top-12 z-10 rounded-2xl border border-white/10 bg-[#151815]/90 p-3 shadow-2xl backdrop-blur-md sm:-right-8 sm:p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[#b7f36b]/10 text-[#b7f36b]">
                <Sparkles size={19} />
              </span>
              <div>
                <p className="text-xs font-medium text-white/90">Ideia em mente?</p>
                <p className="mt-1 text-[11px] text-white/45">Vamos tirar do papel.</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-[#171a17]">
            <Image
              src="/igor-santos.jpeg"
              alt="Igor Santos, desenvolvedor full stack"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 85vw, 42vw"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090b0a]/85 via-transparent to-black/5" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
              <div>
                <p className="text-2xl font-medium tracking-tight">Igor Santos</p>
                <p className="mt-1.5 text-sm text-white/60">Desenvolvedor Full Stack</p>
              </div>
              <span className="grid size-11 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm">
                <ArrowDownRight size={19} />
              </span>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 z-10 rounded-2xl border border-white/10 bg-[#151815]/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:-left-9 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white/[0.06] text-[#b7f36b]">
                <Code2 size={17} />
              </span>
              <div className="font-mono text-xs leading-5">
                <span className="text-[#b7f36b]">{"<"}</span>
                <span className="text-white/75">ideia</span>
                <span className="text-[#b7f36b]">{">"}</span>
                <span className="text-white/40"> → </span>
                <span className="text-white/75">produto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="sobre"
        className="relative border-y border-white/[0.07] bg-white/[0.02]"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16 lg:py-28">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#b7f36b]">
              01 / SOBRE MIM
            </p>
            <h2 className="max-w-md text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
              Curioso por natureza.{" "}
              <span className="text-white/40">Desenvolvedor por escolha.</span>
            </h2>
          </div>
          <div className="max-w-2xl space-y-5 text-base leading-8 text-white/55 sm:text-lg">
            <p>
              Gosto de entender o problema antes de escrever a primeira linha de
              código. Assim, cada decisão técnica tem um motivo — e cada parte
              do produto trabalha em conjunto.
            </p>
            <p>
              Como desenvolvedor full stack, transito entre interface, regras
              de negócio e integração de dados para criar soluções digitais
              claras, úteis e preparadas para evoluir.
            </p>
            <a
              href="#contato"
              className="group mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#b7f36b]"
            >
              Mais sobre como posso ajudar
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </section>

      <section
        id="atuacao"
        className="relative mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mb-11 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#b7f36b]">
              02 / O QUE EU FAÇO
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              Do primeiro commit ao produto.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/45">
            Uma abordagem completa para construir experiências digitais que
            funcionam bem — por dentro e por fora.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {capabilities.map(({ number, icon: Icon, title, description, tags }) => (
            <article
              key={number}
              className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b7f36b]/25 hover:bg-white/[0.04] sm:p-8"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border border-[#b7f36b]/15 bg-[#b7f36b]/[0.06] text-[#b7f36b]">
                  <Icon size={21} strokeWidth={1.7} />
                </span>
                <span className="font-mono text-xs text-white/25">{number}</span>
              </div>
              <h3 className="text-xl font-medium tracking-tight">{title}</h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-white/45">
                {description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[11px] text-white/45"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="stack"
        className="border-y border-white/[0.07] bg-white/[0.02]"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-16">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#b7f36b]">
              <Terminal size={20} strokeWidth={1.7} />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/40">
                03 / FERRAMENTAS
              </p>
              <h2 className="mt-1 text-xl font-medium tracking-tight">
                Minha stack de trabalho
              </h2>
            </div>
          </div>
          <div className="flex max-w-2xl flex-wrap gap-2.5">
            {stack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm text-white/65 transition hover:border-[#b7f36b]/30 hover:text-[#d0f7a5]"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#b7f36b]/15 bg-[#b7f36b]/[0.055] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-[#b7f36b]/10 blur-[90px]"
          />
          <div className="relative">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#b7f36b]">
              TEM UM PROJETO EM MENTE?
            </p>
            <h2 className="mx-auto max-w-3xl text-4xl font-medium leading-tight tracking-[-0.05em] sm:text-6xl">
              Vamos construir algo{" "}
              <span className="text-[#b7f36b]">incrível.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Boas ideias começam com uma conversa. Me encontre no GitHub e
              vamos falar sobre o que você está planejando.
            </p>
            <a
              href="https://github.com/ssigordev"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#b7f36b] px-6 py-3.5 text-sm font-semibold text-[#11150d] transition hover:bg-[#c7ff80]"
            >
              <CodeXml size={17} />
              Me encontre no GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </section>

      <footer className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/[0.07] px-6 py-7 text-xs text-white/35 sm:flex-row sm:px-10 lg:px-16">
        <p>
          © 2026 Igor Santos. Feito com cuidado e muito café.
        </p>
        <a
          href="#inicio"
          className="inline-flex items-center gap-1.5 transition hover:text-[#b7f36b]"
        >
          Voltar ao topo <ArrowUpRight size={13} />
        </a>
      </footer>
    </main>
  );
}
