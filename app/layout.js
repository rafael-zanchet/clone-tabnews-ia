import "./globals.css";

export const metadata = {
  title: "Clone do TabNews com IA | Em construção",
  description:
    "Estamos fazendo um Clone do TabNews, somente com IA, para pessoal que precisam consumir contéudos com valor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}