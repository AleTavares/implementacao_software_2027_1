import "./estilo.css";

type Aviso = { id: number; titulo: string; texto: string; criado_em: string };
declare global { interface Window { CONFIG: { apiUrl: string; ambiente: string } } }

const { apiUrl, ambiente } = window.CONFIG;
const estado = document.querySelector<HTMLParagraphElement>("#estado")!;
const lista = document.querySelector<HTMLUListElement>("#avisos")!;
const rodape = document.querySelector<HTMLElement>("#rodape")!;

async function carregar() {
  try {
    const [saude, dados] = await Promise.all([
      fetch(`${apiUrl}/health`).then((r) => r.json()),
      fetch(`${apiUrl}/avisos`).then((r) => r.json()) as Promise<{ avisos: Aviso[] }>,
    ]);
    estado.textContent = `${dados.avisos.length} aviso(s)`;
    lista.replaceChildren(...dados.avisos.map((a) => {
      const li = document.createElement("li");
      const h = document.createElement("strong");
      h.textContent = a.titulo;
      const p = document.createElement("p");
      p.textContent = a.texto;
      li.append(h, p);
      return li;
    }));
    rodape.textContent = `ambiente: ${ambiente} · API ${saude.versao} · SPA ${import.meta.env.VITE_VERSAO ?? "dev"}`;
  } catch {
    estado.textContent = "a API não respondeu";
  }
}
carregar();
