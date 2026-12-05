import { createFileRoute } from "@tanstack/react-router";
import coverAsset from "@/assets/rute-pablo-capa.jpg.asset.json";

const coverUrl = new URL(coverAsset.url, "https://rute-pablo-vale-verde.lovable.app").href;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rute & Pablo | Casamento — 21.05.2027" },
      { name: "description", content: "Celebre o casamento de Rute e Pablo em 21 de maio de 2027. Confira o convite, o local e confirme sua presença." },
      { property: "og:title", content: "Rute & Pablo | Casamento — 21.05.2027" },
      { property: "og:description", content: "O convite de casamento de Rute e Pablo: nossa história, cerimônia e confirmação de presença." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="h-screen w-full overflow-hidden bg-[#f5efe7]">
      <iframe
        title="Rute & Pablo — casamento"
        src="/site.html"
        className="h-full w-full border-0"
        allow="payment"
        onLoad={(event) => {
          const invitation = event.currentTarget.contentDocument;
          if (!invitation) return;
          const style = invitation.createElement("style");
          style.id = "invitation-cover-photo";
          style.textContent = `#inicio.hero { background-image: url("${coverUrl}") !important; background-position: center bottom !important; }`;
          invitation.getElementById(style.id)?.remove();
          invitation.head.appendChild(style);
        }}
      />
    </main>
  );
}
