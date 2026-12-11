# Livreto de Férias

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei este livreto para você registrar cada dia das férias com as suas palavras e imprimir ou salvar em PDF antes de a memória embaralhar os detalhes.

## Preço

* Português: a partir de R$ 47.
* Inglês: from US$ 10.
* Espanhol: desde 8 €.

## O que eu entrego

* Registro por dia ou momento, com destino, título e memória sua.
* Quem estava junto, frase para lembrar e nota sua opcional.
* Momentos favoritos reunidos na ordem dos dias.
* Contagem de dias e destinos registrados.
* Impressão ou PDF do livreto, CSV, edição e exclusão.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Este produto guarda somente texto da pessoa. Eu não recebo foto, não localizo ninguém e não publico nada. Evite documento e dado sensível de outra pessoa.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador ou sincronização. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, validações, regras próprias do produto, resumo e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
