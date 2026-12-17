import { connection } from "next/server";

const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function fetchContentTotal(): Promise<number | null> {
  try {
    const response = await fetch(CONTENTS_URL, {
      // Only successful responses are cached, so an API failure is retried.
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    // The API reports the total in a pagination header, not in the body.
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isInteger(total) && total > 0 ? total : null;
  } catch (error) {
    console.error("Failed to fetch the TabNews content total", error);
    return null;
  }
}

export async function ContentTotal() {
  await connection();
  const total = await fetchContentTotal();

  if (total === null) {
    return <p>Não foi possível carregar o total de conteúdos agora.</p>;
  }

  return (
    <p>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </p>
  );
}
