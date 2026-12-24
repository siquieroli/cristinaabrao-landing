# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projeto

Site da Dra. Cristina Abrão (ortodontista, Brasília), em português, inglês e francês. Textos e código em português do Brasil. Ela edita textos e fotos na própria página: entra por `/painel` (cadeado ao lado das bandeiras), com login do Google.

## Comandos

- `npm run dev`: desenvolvimento em http://localhost:3000
- `npm run build`: build de produção, com checagem de tipos
- `npm run lint`: ESLint
- Não há testes automatizados.

A documentação da versão instalada do Next.js está em `node_modules/next/dist/docs/`.

## Conteúdo

- `conteudo/site.ts` tem os tipos e o conteúdo **inicial**. Depois do primeiro salvamento no painel, vale o que está gravado: editar textos ali não muda mais o site. Leia sempre por `lerSite()` (`servidor/conteudo.ts`), em cache até o painel salvar.
- `conteudo/campos.ts` lista o que o painel edita, cria e exclui. Formulário e validação no servidor usam a mesma lista. Campo novo: tipo e valor em `site.ts`, entrada em `campos.ts`. Seção nova: também em `completar()`, em `servidor/conteudo.ts`.
- `conteudo/textos.ts` tem os textos fixos da interface (menus, botões, formulário), fora do painel.
- Textos `Traduzido` têm `pt`, `en` e `fr`; só o português é obrigatório, e tradução vazia mostra o português (`traduzir()`). Quebras de linha são `\n`, mostradas pela classe `linhas`.

## Arquitetura

- Página única em `app/[idioma]/page.tsx`. `/` é reescrito para `/pt` em `next.config.ts`; as outras são `/en` e `/fr`. Trocar de idioma recarrega a página, porque o idioma fica no layout raiz.
- `servidor/acoes.ts` tem as Server Actions; toda alteração passa por `alterar()`, que confere a sessão e guarda a versão anterior para o Desfazer (um passo).
- `servidor/armazenamento.ts` grava no Netlify Blobs (loja `painel`) ou, no computador, em `.dados/` (apague a pasta para voltar ao conteúdo inicial). Fotos saem por `/enviadas/[nome]`.
- Login: `/painel` abre o painel se já houver sessão ou passa por `app/api/painel/entrar`, que leva ao Google e `app/api/painel/retorno` confere a conta e abre a sessão (`servidor/sessao.ts`). O resultado volta em `/?painel=...`, lido por `Painel.tsx`.
- `componentes/painel/Painel.tsx` tem `Controles` e `Novo`, os botões ao lado de cada conteúdo. Não aparecem para visitantes, e a página continua estática.
- `componentes/Formulario.tsx` envia direto do navegador pelo EmailJS, com hCaptcha. Os nomes dos campos são usados no modelo do e-mail, editado no painel do EmailJS, fora deste repositório.

## Variáveis de ambiente

- `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`: cliente OAuth do Google. O endereço de retorno autorizado é `<site>/api/painel/retorno`, um por domínio. O segredo também assina a sessão.
- `PAINEL_EMAILS`: contas que podem editar, separadas por vírgula.
- `URL`: preenchida pela Netlify com o domínio principal; o login usa esse endereço (`servidor/origem.ts`).

Mudou uma variável na Netlify, publique de novo.

## Publicação

- Domínio `cristinaabrao.com.br`, com DNS no Registro.br. Hospedado na Netlify, projeto `cristinaabrao`, na conta da Dra. Cristina. O GitHub **não** está conectado: enviar código não publica.
- Para publicar: `npx netlify-cli deploy --prod --context production` (antes, `login` e `link`, se for outro computador). Tire o `.env.local` da pasta durante a publicação, para ele não entrar no pacote.
- O conteúdo do painel fica no Netlify Blobs: publicar de novo não apaga o que foi salvo.
- As páginas não são geradas no build, porque ali o armazenamento não é acessível. Não volte a listar os idiomas em `generateStaticParams`: o site publicaria um texto antigo.
