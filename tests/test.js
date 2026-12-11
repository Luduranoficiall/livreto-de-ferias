"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+": "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);});

t("registro válido",()=>assert.deepStrictEqual(C.validar({data:"2026-12-10",destino:"Praia",titulo:"Chegada",nota:5}),[]));
t("nota opcional",()=>assert.strictEqual(C.normalizar({data:"2026-12-10",nota:""}).nota,null));
t("nota fora da faixa falha",()=>assert.ok(C.validar({data:"2026-12-10",destino:"X",titulo:"Y",nota:6}).length));
t("ordem dos dias",()=>assert.deepStrictEqual(C.emOrdem([{data:"2026-12-12",titulo:"B"},{data:"2026-12-10",titulo:"A"}]).map(r=>r.titulo),["A","B"]));
t("dia repetido conta uma vez",()=>assert.strictEqual(C.diasRegistrados([{data:"2026-12-10"},{data:"2026-12-10"},{data:"2026-12-11"}]),2));
t("destinos únicos",()=>assert.deepStrictEqual(C.destinos([{destino:"Serra"},{destino:"Praia"},{destino:"Praia"}]),["Praia","Serra"]));
t("resumo",()=>assert.deepStrictEqual(C.resumo([{data:"2026-12-10",destino:"Praia",favorito:true}]).map(x=>x[1]),[1,1,1,1]));
t("favoritos com data brasileira",()=>assert.ok(C.painelExtra([{data:"2026-12-10",destino:"Praia",titulo:"Pôr do sol",favorito:true}]).linhas[0].startsWith("10/12/2026")));
t("data real",()=>assert.ok(C.validar({data:"2026-02-29",destino:"X",titulo:"Y"}).length));

t("CSV seguro contra fórmula",()=>{const r=C.normalizar({});r.titulo="=2+2";const csv=C.gerarCSV([r]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio tem cabeçalho",()=>assert.ok(C.gerarCSV([]).length>10));
console.log(n+"/"+n+" testes passaram.");
