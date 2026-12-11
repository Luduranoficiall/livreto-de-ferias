# Arquitetura do produto Livreto de Férias

## Decisão central

Eu construí HTML, CSS e JavaScript puros, sem framework, sem fonte externa e sem chamada de rede. O produto precisa abrir rápido, funcionar como arquivo estático e continuar fácil de auditar.

## Camadas

1. `assets/core.js` guarda regras puras. Ele funciona no navegador e no Node, o que permite testar a mesma lógica que a tela usa.
2. `assets/app.js` guarda estado, eventos, renderização e persistência.
3. `index.html` guarda estrutura semântica, rótulos, avisos e preço.
4. `assets/styles.css` guarda responsividade, foco visível e impressão.

## Modelo de dados

Cada registro guarda identificador, data, destino, título, memória, pessoas, frase, nota opcional e marca de favorito. Eu não criei campo de foto, localização ou documento.

## Regras

* O livreto e o CSV saem na ordem dos dias.
* Dois registros no mesmo dia contam um dia só.
* A nota é opcional e, quando existe, fica entre 1 e 5.
* A impressão esconde formulário e botões e deixa o texto do livreto.

## Segurança

A página declara Content Security Policy restritiva em meta. Todo texto da pessoa passa por escape de HTML antes da renderização. O CSV usa aspas, dobra aspas internas e neutraliza campo iniciado por sinal de fórmula. Não há `eval`, script externo ou envio de dados.

A CSP em meta não substitui cabeçalhos do servidor em uma publicação futura. Eu registro esse limite para a etapa de publicação.

## Acessibilidade e responsividade

Eu usei rótulo em cada campo, link para pular ao conteúdo, foco visível, mensagens com `aria-live`, contraste forte e uma coluna no celular. Os cartões quebram texto longo para evitar sobreposição.

## Persistência

A chave `luduran.livreto-de-ferias.v1` guarda os registros no localStorage. A leitura inválida volta para estado vazio sem quebrar a página. Não há sincronização entre aparelhos, e a tela diz isso com clareza.

## Testes

`tests/test.js` usa apenas o módulo `assert` do Node e prova as regras próprias, as validações, o escape e o CSV. A conferência visual e de teclado continua necessária antes de qualquer publicação.
