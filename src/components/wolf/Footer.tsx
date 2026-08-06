import { Instagram, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/images/logo.png";
import { BOOKING_URL, INSTAGRAM_URL, WHATSAPP_URL } from "./data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <img src={logo} alt="Wolf Barbershop" className="h-9 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Corte, estilo e confiança. Duas unidades em Santos para quem leva a própria imagem a
              sério.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-gold mt-8"
            >
              Agendar Horário
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="eyebrow">Contato</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <Instagram className="h-4 w-4 shrink-0" /> Instagram
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <MessageCircle className="h-4 w-4 shrink-0" /> (13) 99796-0239
            </a>
            <a
              href="#unidades"
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <MapPin className="h-4 w-4 shrink-0" /> Mapa e unidades
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-6">
          <p className="text-xs tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} Wolf Barbershop. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
