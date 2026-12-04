# Akili Pilates, site de prévia

Site estático. Para publicar: arraste esta pasta no Netlify (Add new site, Deploy manually). Não precisa de build no servidor.

## O que trocar, e onde

Tudo que depende do estúdio fica em **`config.json`**. Depois de editar, rode:

```bash
node build.mjs
```

Isso gera o `index.html` (precisa do Node 18 ou mais novo). Suba a pasta de novo.

| O quê | Onde |
|---|---|
| WhatsApp | `config.json`, campo `whatsapp`, formato `55DDDNUMERO` (ex.: `5524999044304`). Vazio = o botão abre o WhatsApp sem destinatário. |
| Mensagem do WhatsApp | `mensagemWhatsapp` |
| Horários | `horarios`. Com `horarios_confirmado: true` some a marca de "a confirmar" e o site passa a mostrar "aberto agora". |
| Nota do Google | `google` (`nota`, `avaliacoes`, `mostrar`) |
| Planos e valores | `planos` (lista de `{ nome, preco }`). Vazio = "Sob consulta, pelo WhatsApp", sem números. |
| Wellhub e TotalPass | `aceitaWellhub`, `aceitaTotalPass` (só aparecem se `true`) |
| Estrutura (ar-condicionado, armários, etc.) | `estrutura`: marque `confirmado: true` só nos itens confirmados. Nenhum confirmado = a seção não aparece. |
| Avaliações do Google | `avaliacoes`: cole de 3 a 5 como `{ "nome": "...", "texto": "..." }`. Vazio = a seção não aparece. |
| Instagram | `instagram` |

Textos das seções (passos da primeira aula, "para quem é", pilates e musculação): edite `index.template.html` e rode `node build.mjs`. Os textos foram escritos como proposta e precisam ser ajustados à rotina real do estúdio.

## Fotos

As fotos atuais são **fotos-modelo de banco gratuito (Wikimedia Commons)**, só para a prévia. Para trocar, coloque as fotos reais em `assets/img/` (WebP, 1280 de largura), aponte os `src` e `srcset` no `index.template.html`, escreva um `alt` novo e rode `node build.mjs`. Os créditos das fotos-modelo estão em `credits.html`; remova a linha de créditos do rodapé quando todas forem do estúdio.

## Antes de publicar de verdade

- Remover `noindex, nofollow` (meta no `index.template.html` e cabeçalho no `netlify.toml`).
- Ativar o `canonical` com o domínio do cliente (linha comentada no `<head>`).
- Remover o aviso "Site de prévia" do rodapé.
- Endereço: o site mostra só rua e bairro. O número e a sala ficam em `config.json` apenas para consulta.
