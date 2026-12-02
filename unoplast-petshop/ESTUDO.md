# Estudo: Linha Petshop Unoplast como landing page de conversão

Página original: https://unoplast.com.br/linha-petshop
Nova versão: `unoplast-petshop/index.html` (arquivo único, imagens em `img/`).

## 1. Diagnóstico da página atual

| Problema | Impacto |
|---|---|
| Menu com 5 links (Injeção, Matrizes, Sobre...), breadcrumb e rodapé com 7 páginas | O visitante sai antes de chamar. Para a linha pet, isso é vazamento de conversão. |
| H1 genérico: "Linha própria para revenda" | Não diz quem somos nem por que comprar. A proposta forte (margem 50% a 200%) só aparece no subtítulo. |
| Contato por formulário de 7 campos (inclui CNPJ) como caminho principal; WhatsApp é secundário | Atrito alto para um lead que já está quente. |
| Catálogo com 18 produtos, mas só 1 com ficha completa (medidas, peso, cores) | O lojista precisa chamar para saber o básico; sem isso, o CTA não tem contexto. |
| Sem prova social (depoimentos, clientes, número de lojas atendidas) | Só há ISO 9001 e "+30 anos" como autoridade. |
| FAQ manda para "o formulário" | Contradiz o objetivo de levar tudo para o WhatsApp. |
| Ícone de WhatsApp flutuante sem texto nem alt | Pouco chamativo, não acessível. |

## 2. O que foi mantido (100% do conteúdo comercial)

Margem de 50% (distribuidor) e 200% (loja); exemplo de R$ 10 mil virando R$ 15 mil / R$ 30 mil; kit ou unidade; linha própria fabricada em Cachoeirinha (RS); ISO 9001 Bureau Veritas; +30 anos; os 18 produtos com referências (101-106, 201-204, 301-308, kit); filtros por categoria; FAQ; endereço e telefone; número de WhatsApp do site atual.

## 3. O que mudou e por quê

1. **Hero agressivo e orientado ao lojista**: "Pare de comprar do atacado. Compre direto da fábrica e lucre até 200% na revenda." Em 3 segundos o visitante entende que somos a indústria e que existe ganho financeiro.
2. **Sem saídas**: removidos menu, breadcrumb e links internos. Só existem âncoras da própria página, telefone e WhatsApp.
3. **WhatsApp em todo lugar**: topo, hero, calculadora, "como funciona", cada produto, formulário, botão flutuante com texto (desktop) e barra fixa (celular).
4. **Qualificação sem atrito**: três botões de perfil no hero (pet shop / distribuidor / quero começar) abrem o WhatsApp com mensagem diferente, e o comercial já sabe com quem fala.
5. **Calculadora de margem**: transforma o exemplo estático em simulação interativa. A mensagem do WhatsApp sai com o valor simulado.
6. **Formulário curto que termina no WhatsApp**: nome, cidade/UF, perfil, faixa de investimento e CNPJ opcional. Monta a mensagem e abre o WhatsApp. Não depende de backend nem de e-mail.
7. **Produto com CTA próprio**: "Pedir preço" leva a referência do item na mensagem.
8. **Novas seções**: "Como funciona" em 3 passos (reduz o medo do desconhecido) e "Por que revender com quem fabrica".
9. **Removido**: breadcrumb, menu, links de rodapé, política de privacidade como link (ver pendências), crédito da agência.
10. **Rastreamento pronto**: cada clique dispara `fbq('track','Contact')`, `gtag('event','whatsapp_click')` e `dataLayer.push` (se o Pixel/GA/GTM estiverem instalados), com a posição do clique. Útil para campanhas.

## 4. Informações que faltam (maior ganho de qualificação)

Não inventei nada disso. Peça ao cliente e eu incluo:

- **Pedido mínimo** e se existe valor de kit inicial. É a pergunta nº 1 do lojista.
- **Preço sugerido ou faixa** (mesmo que por kit). Filtra curioso e atrai quem tem verba.
- **Cores, medidas e peso** de todos os produtos (hoje só o 301 tem).
- **Prazo de entrega e frete** (quem é o responsável, para quais regiões).
- **Prova social**: depoimentos, logos ou número de lojas/distribuidores atendidos, fotos de gôndola.
- **Mais vendidos** ou combos prontos ("Kit Pet Shop Pequeno / Médio").
- **Vídeo curto** (15 a 30 s) do pote automático funcionando e da fábrica.
- **Material** (PP, PU etc.) e garantia em prazo, se quiserem comunicar.
- **Política de privacidade**: como a página coleta nome/CNPJ no formulário, o ideal é manter um link ou texto curto de LGPD (hoje fica de fora para não ter saída).

## 5. Pontos para confirmar antes de publicar

- **Número de WhatsApp**: mantive `555191875609` (igual ao site). Tem 8 dígitos após o DDD; confirme que abre o WhatsApp certo.
- **Claims do hero**: "pare de comprar do atacado", "sem intermediário" e "sua concorrente pode estar comprando mais barato" são copy forte. Ajuste se o cliente não quiser confrontar atacadistas.
- **"Até 200%"** vem do site como valor de referência por região. Mantive o aviso de que preço e prazo são combinados no atendimento.
- **Capacidade dos potes 303/304**: o site só cita 4 L no nome do arquivo da imagem. Deixei de fora do texto.
- **OS5F (106)** aparece como "Em desenvolvimento", como no site.
- **Fontes e cores**: usei o azul do logo (#0045C3) e verde WhatsApp para CTA. Não consegui ler o CSS original (a extração foi só de texto), então a identidade visual é uma releitura.

## 6. Próximos passos sugeridos

1. Cliente validar números e claims (seção 5) e enviar os dados da seção 4.
2. Instalar Pixel/GA e marcar o evento "Contact" como conversão para a campanha.
3. Hospedar (qualquer hospedagem estática serve) em um subdomínio ou URL de campanha, com `noindex` se não quiser concorrer com o site atual.
4. Teste A/B de headline: "Compre direto da fábrica..." x "Revenda a linha pet com até 200% de margem".
