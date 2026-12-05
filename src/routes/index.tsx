import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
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
      />
    </main>
  );
}
