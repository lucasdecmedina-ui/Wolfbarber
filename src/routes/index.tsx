import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  Building2,
  Clock,
  Crown,
  Droplets,
  MapPin,
  MessageCircle,
  Package,
  Scissors,
  Sparkles,
  Star,
  Users,
  Wand2,
  Waves,
} from "lucide-react";

import { Header } from "@/components/wolf/Header";
import { Footer } from "@/components/wolf/Footer";
import { Reveal } from "@/components/wolf/Reveal";
import { BOOKING_URL, WHATSAPP_URL } from "@/components/wolf/data";

import sobreVideo from "@/assets/videos/Sobre.mp4";
import interno from "@/assets/images/interno.png";
import interno1 from "@/assets/images/interno_1.png";
import lounge from "@/assets/images/Loungebar.png";
import fachadaMarape from "@/assets/images/Fachada_marape.png";
import fachadaGonzaga from "@/assets/images/Fachada_gonzaga.png";
import corte from "@/assets/images/corte.jpg";

const TITLE = "Wolf Barbershop | Corte, Estilo e Confiança em Santos";
const DESC =
  "Barbearia premium em Santos com duas unidades. Corte, barba, barboterapia e Plano Mensal Wolf. Agende seu horário online.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const differentials = [
  { icon: Crown, title: "Atendimento Premium", text: "Cada cliente recebido como prioridade." },
  { icon: Users, title: "Profissionais Especializados", text: "Time treinado em técnica e acabamento." },
  { icon: Clock, title: "Mais de 5 anos", text: "Experiência construída corte após corte." },
  { icon: Building2, title: "Ambiente Moderno", text: "Estrutura urbana, confortável e cinematográfica." },
  { icon: Sparkles, title: "Técnicas Atualizadas", text: "Sempre alinhados às tendências reais." },
  { icon: Package, title: "Produtos Profissionais", text: "Linhas de alta performance para o seu visual." },
  { icon: MapPin, title: "Duas unidades em Santos", text: "Marapé e Gonzaga, sempre perto de você." },
];

const services = [
  { icon: Scissors, label: "Corte" },
  { icon: Wand2, label: "Barba" },
  { icon: Sparkles, label: "Pigmentação" },
  { icon: Waves, label: "Barboterapia" },
  { icon: Droplets, label: "Limpeza de Pele" },
  { icon: Award, label: "Hidratação Capilar" },
];

const plans = [
  { name: "Corte", price: "R$ 170,00" },
  { name: "Corte + Barba", price: "R$ 250,00" },
  { name: "Corte + Barboterapia", price: "R$ 290,00" },
];

const reviews = [
  {
    name: "Rafael M.",
    text: "Melhor barbearia de Santos. Atendimento impecável e acabamento perfeito. Saio sempre com a sensação de outro nível.",
  },
  {
    name: "Diego S.",
    text: "Ambiente moderno, profissionais que entendem o que você quer. O plano mensal virou parte da minha rotina.",
  },
  {
    name: "Lucas A.",
    text: "Precisão no corte e na barba. Sem pressa, sem enrolação. Experiência premium do começo ao fim.",
  },
  {
    name: "Bruno C.",
    text: "Já passei por várias barbearias, aqui é outro padrão. Atenção ao detalhe faz toda a diferença.",
  },
  {
    name: "Thiago R.",
    text: "Estrutura, música, atendimento e resultado. Vale cada minuto e cada real investido.",
  },
];

const units = [
  {
    name: "Wolf Barbershop Marapé",
    image: fachadaMarape,
    // Letreiro no topo e porta de vidro ao centro: mantém a fachada inteira legível
    position: "center 42%",
    maps: "https://maps.app.goo.gl/QypTiQfZ46HzQk2s8",
    phone: "(13) 99796-0239",
  },
  {
    name: "Wolf Barbershop Gonzaga",
    image: fachadaGonzaga,
    // Letreiro no canto superior esquerdo: sobe o enquadramento para não cortá-lo
    position: "30% 38%",
    maps: "https://maps.app.goo.gl/oKgwoVioMxc1GpHt9",
    phone: "(13) 99796-0239",
  },
];


function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section id="inicio" className="relative flex min-h-svh items-end overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={sobreVideo}
            autoPlay
            muted
            loop
            playsInline
            poster={interno}
          />
          <div className="absolute inset-0 bg-background/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />

          <div className="relative mx-auto w-full max-w-7xl px-6 pb-28 pt-44 lg:px-10 lg:pb-40 lg:pt-48">
            <Reveal>
              <span className="eyebrow">Santos · Desde 2019</span>
              <h1 className="mt-10 max-w-4xl text-[clamp(2.75rem,9vw,7rem)] leading-[0.92] lg:mt-12">
                Corte.
                <br />
                Estilo.
                <br />
                <span className="text-gold">Confiança.</span>
              </h1>
              <p className="mt-12 max-w-xl text-base leading-relaxed text-muted-foreground lg:mt-14">
                Mais de 5 anos entregando uma experiência premium para quem leva sua imagem a sério.
              </p>
              <div className="mt-12 flex flex-wrap gap-4 lg:mt-14">

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-gold"
                >
                  Agendar Horário
                </a>
                <a href="#unidades" className="btn-base btn-ghost">
                  Conhecer Unidades
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERIÊNCIA */}
        <section id="experiencia" className="border-t border-border py-24 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:px-10">
            <Reveal>
              <span className="eyebrow">Experiência</span>
              <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)] leading-[0.95]">
                A experiência <span className="text-gold">Wolf</span>
              </h2>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
                Entrar na Wolf é mais do que marcar um corte. É viver uma experiência onde técnica,
                atendimento e ambiente trabalham juntos para entregar o melhor resultado. Cada
                detalhe foi pensado para que você saia daqui com mais estilo, confiança e
                personalidade.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                {[
                  ["5+", "Anos de estrada"],
                  ["2", "Unidades em Santos"],
                  ["4.9", "Nota no Google"],
                ].map(([n, l]) => (
                  <div key={l} className="min-w-0">
                    <p className="display text-3xl text-gold">{n}</p>
                    <p className="mt-1 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {l}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-gold mt-10"
              >
                Agendar Agora
              </a>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative mx-auto w-full max-w-lg">
                <div className="photo-frame aspect-9/16 bg-card">
                  <video
                    className="h-full w-full object-cover"
                    src={sobreVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </Reveal>

          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="border-t border-border bg-surface py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <span className="eyebrow">Serviços</span>
              <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4vw,3rem)] leading-[0.98]">
                Tudo o que o seu visual precisa
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.label} delay={i * 60}>
                  <div className="group flex h-full items-center gap-4 bg-surface p-7 transition-colors hover:bg-card">
                    <s.icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                    <span className="display text-lg tracking-wide">{s.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section id="diferenciais" className="border-t border-border py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal>
                <span className="eyebrow">Diferenciais</span>
                <h2 className="mt-5 text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
                  Precisão em <span className="text-gold">cada detalhe</span>
                </h2>
                <div className="photo-frame mt-10 aspect-4/5">
                  <img
                    src={corte}
                    alt="Acabamento de corte na Wolf Barbershop"
                    loading="lazy"
                    width={1280}
                    height={1600}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>

              <div className="grid gap-px self-start overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
                {differentials.map((d, i) => (
                  <Reveal key={d.title} delay={i * 60}>
                    <div className="h-full bg-card p-7 transition-colors hover:bg-surface">
                      <d.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                      <h3 className="mt-5 text-base tracking-wide">{d.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal>
              <div className="mt-16 grid gap-6 lg:grid-cols-2">
                <figure className="photo-frame aspect-4/3">
                  <img
                    src={interno1}
                    alt="Barbeiros da Wolf Barbershop atendendo clientes no salão"
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "center 45%" }}
                  />
                </figure>
                <figure className="photo-frame aspect-4/3">
                  <img
                    src={lounge}
                    alt="Lounge bar da Wolf Barbershop com drinks da casa"
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "center 55%" }}
                  />
                </figure>
              </div>
            </Reveal>

          </div>
        </section>

        {/* PLANO */}
        <section id="plano" className="relative overflow-hidden border-t border-border bg-surface py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
              <Reveal>
                <span className="eyebrow">Clube Wolf</span>
                <h2 className="mt-5 text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
                  Faça parte do <span className="text-gold">Clube Wolf</span>
                </h2>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Quem cuida do visual o ano inteiro merece vantagens exclusivas. Com o Plano Mensal
                  Wolf você garante 4 atendimentos por mês e ainda recebe desconto em todos os
                  produtos da barbearia.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  {["4 atendimentos por mês", "Desconto em todos os produtos"].map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-3 rounded-sm border border-gold/30 bg-card px-5 py-4"
                    >
                      <Star className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                      <span className="text-sm font-medium">{b}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
                  <div className="flex items-baseline justify-between border-b border-border pb-4">
                    <span className="eyebrow">Plano</span>
                    <span className="eyebrow">Valor</span>
                  </div>
                  <ul>
                    {plans.map((p) => (
                      <li
                        key={p.name}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-6"
                      >
                        <span className="display min-w-0 text-lg tracking-wide">{p.name}</span>
                        <span className="display shrink-0 text-xl text-gold">{p.price}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-gold mt-8 w-full"
                  >
                    Quero fazer parte do Plano Wolf
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* AVALIAÇÕES */}
        <section id="avaliacoes" className="border-t border-border py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                <div className="min-w-0">
                  <span className="eyebrow">Avaliações</span>
                  <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[0.98]">
                    Quem vive a experiência, recomenda.
                  </h2>
                </div>
                <div className="shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="display text-5xl text-gold">4.9</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    +900 avaliações no Google
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="-mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:-mx-10 lg:px-10">
              {reviews.map((r) => (
                <article
                  key={r.name}
                  className="min-w-[300px] max-w-[360px] flex-1 shrink-0 snap-start rounded-sm border border-border bg-card p-7 transition-colors hover:border-gold/40"
                >
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">“{r.text}”</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em]">{r.name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* UNIDADES */}
        <section id="unidades" className="border-t border-border bg-surface py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <span className="eyebrow">Unidades</span>
              <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[0.98]">
                Duas casas, o mesmo <span className="text-gold">padrão</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {units.map((u, i) => (
                <Reveal key={u.name} delay={i * 120}>
                  <article className="group h-full overflow-hidden rounded-sm border border-border bg-card">
                    <div className="photo-frame aspect-5/4 rounded-none border-0 border-b border-border">
                      <img
                        src={u.image}
                        alt={`Fachada da ${u.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: u.position }}
                      />
                    </div>

                    <div className="p-8">
                      <h3 className="text-xl tracking-wide">{u.name}</h3>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" /> {u.phone}
                      </a>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-base btn-gold"
                        >
                          Agendar
                        </a>
                        <a
                          href={u.maps}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-base btn-ghost"
                        >
                          Como chegar
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden border-t border-border">
          <img
            src={interno}
            alt="Ambiente interno da Wolf Barbershop com barbeiros atendendo"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center 40%" }}
          />

          <div className="absolute inset-0 bg-background/85" />
          <div className="relative mx-auto max-w-3xl px-6 py-28 text-center lg:py-40">
            <Reveal>
              <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95]">
                Sua próxima <span className="text-gold">melhor versão</span> começa aqui
              </h2>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-gold mt-10"
              >
                Escolher Unidade e Agendar
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
