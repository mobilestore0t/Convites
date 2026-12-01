/* Gera o convite com a pré-visualização (WhatsApp) personalizada: /convidado/Maria-Silva */

/* ===== EDITE AQUI ===== */
const T = { casal: "Constança & Roberto", desc: "16 de maio de 2027 · Contamos com a sua presença!" };

const E = s => s.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

module.exports = async (req, res) => {
  try {
    const bruto = String(req.query.nome || "");
    const nome = bruto.replace(/-/g, " ").trim().slice(0, 60).split(/\s+/).filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    const base = "https://" + (req.headers["x-forwarded-host"] || req.headers.host);
    const titulo = nome ? `Convite para ${nome} · Casamento de ${T.casal}` : `Convite de Casamento · ${T.casal}`;

    const tags = `<base href="/">
<meta property="og:type" content="website">
<meta property="og:title" content="${E(titulo)}">
<meta property="og:description" content="${E(T.desc)}">
<meta property="og:image" content="${base}/assets/img/preview.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="${base}/convidado/${encodeURIComponent(bruto)}">
<meta name="twitter:card" content="summary_large_image">`;

    /* Vai buscar o index.html já publicado (evita erros de caminho no servidor) */
    const r = await fetch(base + "/index.html");
    if (!r.ok) throw new Error("index.html não encontrado (código " + r.status + ")");
    const html = (await r.text())
      .replace("<!--OG-->", tags)
      .replace(/<title>.*?<\/title>/, `<title>${E(titulo)}</title>`);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600");
    res.status(200).send(html);
  } catch (e) {
    res.status(500).send("Erro: " + e.message);
  }
};
