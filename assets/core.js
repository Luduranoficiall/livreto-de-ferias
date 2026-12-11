(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.LivretoFeriasCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csvGenerico(registros,colunas){var linhas=[colunas.map(function(c){return c[0];})];(registros||[]).forEach(function(r){linhas.push(colunas.map(function(c){var v=typeof c[1]==="function"?c[1](r):r[c[1]];return typeof v==="boolean"?(v?"Sim":"Não"):v;}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function dinheiro(v){return (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function contarPor(registros,campo){var m={};(registros||[]).forEach(function(r){var k=texto(r[campo])||"Sem classificação";m[k]=(m[k]||0)+1;});return m;}

function validar(r){var e=[];r=r||{};if(!dataValida(r.data))e.push("Informe uma data válida.");if(!texto(r.destino))e.push("Informe o destino ou o lugar.");if(!texto(r.titulo))e.push("Dê um título ao dia ou ao momento.");if(r.nota!==""&&r.nota!=null){var n=numero(r.nota);if(!Number.isInteger(n)||n<1||n>5)e.push("A sua nota deve ser um número inteiro entre 1 e 5, ou ficar vazia.");}return e;}
function normalizar(r){return {id:texto(r.id),data:texto(r.data),destino:texto(r.destino),titulo:texto(r.titulo),memoria:texto(r.memoria),pessoas:texto(r.pessoas),frase:texto(r.frase),nota:r.nota===""||r.nota==null?null:numero(r.nota),favorito:!!r.favorito};}
function emOrdem(rs){return (rs||[]).slice().sort(function(a,b){return String(a.data).localeCompare(String(b.data))||String(a.titulo).localeCompare(String(b.titulo),"pt-BR");});}
function diasRegistrados(rs){var s={};(rs||[]).forEach(function(r){if(r.data)s[r.data]=1;});return Object.keys(s).length;}
function destinos(rs){return Object.keys(contarPor(rs,"destino")).sort(function(a,b){return a.localeCompare(b,"pt-BR");});}
function resumo(rs){rs=rs||[];return [["Registros no livreto",rs.length],["Dias registrados",diasRegistrados(rs)],["Destinos anotados",destinos(rs).length],["Momentos favoritos",rs.filter(function(r){return r.favorito;}).length]];}
function painelExtra(rs){var fav=emOrdem(rs).filter(function(r){return r.favorito;});return {titulo:"Momentos favoritos, na ordem dos dias",linhas:fav.length?fav.map(function(r){return r.data.split("-").reverse().join("/")+", "+r.destino+": "+r.titulo+(r.frase?". "+r.frase:"");}):["Nenhum momento marcado como favorito ainda."]};}
function gerarCSV(rs){return csvGenerico(emOrdem(rs),[["Data","data"],["Destino ou lugar","destino"],["Título","titulo"],["Memória","memoria"],["Quem estava junto","pessoas"],["Frase para lembrar","frase"],["Sua nota",function(r){return r.nota==null?"":r.nota;}],["Favorito","favorito"]]);}
return {escapeHtml:escapeHtml,numero:numero,dataValida:dataValida,validar:validar,normalizar:normalizar,emOrdem:emOrdem,diasRegistrados:diasRegistrados,destinos:destinos,resumo:resumo,painelExtra:painelExtra,gerarCSV:gerarCSV};
});
