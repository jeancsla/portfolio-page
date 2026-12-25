# Instruções para agentes

Site estático de janiceto.com.br, sem build. Leia o [`README.md`](README.md) antes de mudar algo:
"Regras para não quebrar o site" vale para toda alteração.

- **Publicação:** a `main` vai para produção na Vercel. Trabalhe em branch e abra PR.
- **CSP:** nada de CSS ou JavaScript dentro do HTML e nada carregado de outros sites. O
  `npx serve .` não aplica a CSP; confira na preview da Vercel.
- **Dados da empresa e políticas** (CNPJ, suporte, reembolso, privacidade): só mude com pedido do
  Jean.
- **Arquivo que não é do site** entra no `.vercelignore`, senão vira URL pública.
- **Este repositório é público:** nada de segredo nem de dado de cliente.
