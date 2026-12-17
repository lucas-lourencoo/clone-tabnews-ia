import { Suspense } from "react";
import { Confetti } from "./confetti";
import { ContentTotal } from "./content-total";

export default function Page() {
  return (
    <main
      style={{
        minHeight: "90vh",
        maxWidth: "40rem",
        margin: "0 auto",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
        lineHeight: 1.5,
      }}
    >
      <Confetti />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense fallback={<p>Carregando total de conteúdos…</p>}>
        <ContentTotal />
      </Suspense>
      <a href="https://www.tabnews.com.br">Visitar o TabNews oficial</a>
    </main>
  );
}
