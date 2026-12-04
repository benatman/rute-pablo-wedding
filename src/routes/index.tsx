import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

const ACCESS_PASSWORD = "pablo123!";

function Index() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(
    () => typeof window !== "undefined" && sessionStorage.getItem("rp-preview-access") === "granted",
  );
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === ACCESS_PASSWORD) {
      sessionStorage.setItem("rp-preview-access", "granted");
      setUnlocked(true);
      setError("");
      return;
    }
    setError("Senha incorreta. Tente novamente.");
  }

  if (unlocked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6ef] px-6 text-center">
        <section className="max-w-lg">
          <p className="font-serif text-5xl tracking-[0.2em] text-[#7b8060]">R&nbsp;P</p>
          <div className="mx-auto my-6 h-px w-20 bg-[#b49a65]" />
          <h1 className="font-serif text-3xl text-[#45483a]">Rute &amp; Pablo</h1>
          <p className="mt-3 text-sm tracking-[0.25em] text-[#85836f]">21 · 05 · 2027</p>
          <p className="mt-8 text-sm text-[#777565]">Prévia em preparação</p>
        </section>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f6ef] px-5 py-12 text-[#4c4d3e]">
      <div className="pointer-events-none absolute inset-5 border border-[#d8cfb9] sm:inset-8" />
      <section className="relative z-10 w-full max-w-md text-center">
        <p className="font-serif text-5xl tracking-[0.2em] text-[#7b8060]">R&nbsp;P</p>
        <div className="mx-auto my-7 h-px w-20 bg-[#b49a65]" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#91866d]">Uma celebração de amor</p>
        <h1 className="mt-5 font-serif text-4xl font-normal">Rute &amp; Pablo</h1>
        <p className="mt-3 text-xs tracking-[0.3em] text-[#85836f]">21 · 05 · 2027</p>
        <p className="mx-auto mt-9 max-w-xs font-serif text-lg italic text-[#777565]">
          Este espaço está sendo preparado com carinho.
        </p>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-xs text-left">
          <label htmlFor="site-password" className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#777565]">
            Senha de acesso
          </label>
          <input
            id="site-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full border border-[#cfc6b2] bg-[#fffefa] px-4 py-3 text-sm outline-none transition focus:border-[#85896a]"
            placeholder="Digite a senha"
          />
          {error && <p role="alert" className="mt-2 text-xs text-[#9a5147]">{error}</p>}
          <button
            type="submit"
            className="mt-4 w-full bg-[#747b5c] px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-white transition hover:bg-[#62694d]"
          >
            Entrar
          </button>
        </form>
        <p className="mt-10 text-[9px] uppercase tracking-[0.2em] text-[#aaa28f]">Vale Verde · Serra dos Cristais</p>
      </section>
    </main>
  );
}
