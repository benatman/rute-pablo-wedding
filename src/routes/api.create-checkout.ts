import { createFileRoute } from "@tanstack/react-router";

const jsonHeaders = { "Content-Type": "application/json; charset=utf-8" };

export const Route = createFileRoute("/api/create-checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { name?: unknown; price?: unknown };
          const name = String(body.name ?? "").trim().slice(0, 120);
          const price = Number(body.price);

          if (!name || !Number.isFinite(price) || price < 1 || price > 100000) {
            return new Response(
              JSON.stringify({ error: "Presente ou valor inválido." }),
              { status: 400, headers: jsonHeaders },
            );
          }

          const orderNsu =
            "RP-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
          const origin = new URL(request.url).origin;

          const response = await fetch("https://api.checkout.infinitepay.io/links", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              handle: "pablo-tavares",
              order_nsu: orderNsu,
              redirect_url:
                origin +
                "/?presente=obrigado&order_nsu=" +
                encodeURIComponent(orderNsu),
              items: [
                {
                  quantity: 1,
                  price: Math.round(price * 100),
                  description: "Presente de casamento - " + name,
                },
              ],
            }),
          });

          const data = (await response.json().catch(() => ({}))) as {
            url?: string;
            message?: string;
            error?: string;
          };

          if (!response.ok || !data.url) {
            console.error("InfinitePay checkout error:", response.status, data);
            return new Response(
              JSON.stringify({
                error:
                  data.message ||
                  data.error ||
                  "A InfinitePay não gerou o link. Confira se o Checkout Integrado está habilitado e se a InfiniteTag está correta.",
              }),
              { status: 502, headers: jsonHeaders },
            );
          }

          return new Response(JSON.stringify({ url: data.url }), {
            status: 200,
            headers: jsonHeaders,
          });
        } catch (error) {
          console.error("Checkout endpoint error:", error);
          return new Response(
            JSON.stringify({ error: "Não foi possível iniciar o pagamento. Tente novamente." }),
            { status: 500, headers: jsonHeaders },
          );
        }
      },
    },
  },
});
