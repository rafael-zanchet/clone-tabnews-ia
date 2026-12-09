import { Suspense } from "react";
import Confetti from "./confetti";

async function getPublishedContentTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { cache: "no-store" },
    );
    const total = response.headers.get("x-pagination-total-rows");

    if (!response.ok || total === null || !Number.isFinite(Number(total))) {
      return null;
    }

    return Number(total);
  } catch {
    return null;
  }
}

async function PublishedContentTotal() {
  const contentTotal = await getPublishedContentTotal();

  return (
    <strong>
      {contentTotal === null
        ? "Indisponível"
        : contentTotal.toLocaleString("pt-BR")}
    </strong>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <section className="construction" aria-labelledby="page-title">
        <p className="eyebrow">Projeto em construção</p>
        <h1 id="page-title">Home quebrada de propósito</h1>
        <p className="message">
          Estamos fazendo um Clone do TabNews, somente com IA, para pessoal que
          precisam consumir contéudos com valor.
        </p>
        <p className="content-total" aria-live="polite">
          <span>Total de conteúdos publicados no TabNews</span>
          <Suspense fallback={<strong>Consultando...</strong>}>
            <PublishedContentTotal />
          </Suspense>
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Acessar o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
