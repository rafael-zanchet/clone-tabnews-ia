const globalStyles = `
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f3f5ef;
  color: #18312d;
  font-family: Georgia, "Times New Roman", serif;
}

main {
  position: relative;
  isolation: isolate;
  display: grid;
  min-height: 100vh;
  min-height: 100svh;
  place-items: center;
  overflow: hidden;
  padding: 32px 22px;
}

main::before {
  position: absolute;
  z-index: -1;
  background-image: linear-gradient(rgba(24, 49, 45, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(24, 49, 45, 0.035) 1px, transparent 1px);
  background-size: 40px 40px;
  content: "";
  inset: 0;
  mask-image: radial-gradient(ellipse at center, #000 0%, transparent 75%);
}

.construction {
  position: relative;
  z-index: 1;
  width: min(100%, 780px);
  text-align: center;
}

.eyebrow {
  margin: 0 0 14px;
  color: #a4472e;
  font-family: Arial, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

h1 {
  margin: 0 0 24px;
  font-size: 3rem;
  font-weight: 400;
  line-height: 1.1;
}

.message {
  max-width: 650px;
  margin: 0 auto;
  font-size: 1.2rem;
  line-height: 1.65;
}

.content-total {
  display: grid;
  gap: 8px;
  width: min(100%, 500px);
  margin: 38px auto 28px;
  padding: 22px 0;
  border-top: 1px solid rgba(24, 49, 45, 0.2);
  border-bottom: 1px solid rgba(24, 49, 45, 0.2);
  font-family: Arial, sans-serif;
}

.content-total span {
  font-size: 0.9rem;
}

.content-total strong {
  color: #a4472e;
  font-size: 2rem;
  font-variant-numeric: tabular-nums;
}

.official-link {
  color: #18312d;
  font-family: Arial, sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration-color: #a4472e;
  text-underline-offset: 5px;
}

.official-link span {
  color: #a4472e;
}

.official-link:focus-visible {
  outline: 2px solid #a4472e;
  outline-offset: 5px;
}

@media (max-width: 600px) {
  h1 {
    font-size: 2.25rem;
  }

  .message {
    font-size: 1.05rem;
  }

  .content-total strong {
    font-size: 1.75rem;
  }
}
`;

export const metadata = {
  title: "Clone do TabNews com IA | Em construção",
  description:
    "Estamos fazendo um Clone do TabNews, somente com IA, para pessoal que precisam consumir contéudos com valor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
