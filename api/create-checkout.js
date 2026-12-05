export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método não permitido." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const name = String(body.name || "").trim().slice(0, 120);
    const price = Number(body.price);

    if (!name || !Number.isFinite(price) || price < 1 || price > 100000) {
      return res.status(400).json({ error: "Presente ou valor inválido." });
    }

    const orderNsu = "RP-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    const forwardedProto = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    const origin = host ? forwardedProto + "://" + host : "https://casamentoruteepablo.com.br";

    const payload = {
      handle: "pablo-tavares",
      order_nsu: orderNsu,
      redirect_url: origin + "/site.html?presente=obrigado&order_nsu=" + encodeURIComponent(orderNsu),
      items: [{
        quantity: 1,
        price: Math.round(price * 100),
        description: "Presente de casamento - " + name
      }]
    };

    const response = await fetch("https://api.checkout.infinitepay.io/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.url) {
      console.error("InfinitePay checkout error:", response.status, data);
      return res.status(502).json({ error: "A InfinitePay não conseguiu gerar o link de pagamento. Confira se o Checkout Integrado está habilitado e se a InfiniteTag está correta." });
    }

    return res.status(200).json({ url: data.url });
  } catch (error) {
    console.error("Checkout endpoint error:", error);
    return res.status(500).json({ error: "Não foi possível iniciar o pagamento. Tente novamente." });
  }
}
