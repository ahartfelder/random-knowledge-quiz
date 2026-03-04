import "./globals.css";

export const metadata = {
  title: "Verdade ou Mito?",
  description: "Jogo de quiz para 1 ou 2 jogadores com perguntas de diversos temas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Syne+Mono&display=swap" rel="stylesheet" />
      </head>
      <body className="noise-bg">{children}</body>
    </html>
  );
}
