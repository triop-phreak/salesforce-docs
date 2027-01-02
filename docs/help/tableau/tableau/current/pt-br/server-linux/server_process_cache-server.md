---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0491dc1b10353beddafb3300914450b30402e35b8f8a0af936aed29335c54e2
title: Servidor cache do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba95617f8eaf5541919a4a3200d73478157c2961fd835feef0819b7cbf40d266
description: Understand the Tableau Server Cache Server process for query caching.
---
[Pular para o conteúdo principal](#main-content)

# Servidor cache do Tableau Server

O Servidor cache fornece um cache de consulta externo compartilhado. É um cache de pares de chaves/valores que contêm informações de consultas anteriores para acelerar as solicitações futuras. Para tornar o Servidor cache altamente disponível, configure um ou mais processos do Servidor cache em vários nós do cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Cache Server  é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Cache Server  são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece se ocorrer uma falha no Servidor cache? As consequências são relativamente moderadas. O Tableau Server ainda funcionará, mas as ações poderão demorar mais, pois não têm resultados armazenados em cache disponíveis. Conforme as consultas são executadas novamente, o Servidor cache reiniciado é preenchido novamente, acelerando eventualmente os processos para os usuários finais. Na verdade, o Servidor cache não tem impacto de disponibilidade; no entanto, ele tem impacto em vários cenários de desempenho do usuário final.

Para reduzir o impacto no desempenho do usuário, execute vários processos desse tipo em todo o cluster. Recomendamos que você instale no máximo seis instâncias de servidor de cache, com, no máximo, duas instâncias a cada nó. Nossos testes indicam que a instalação de mais de seis instâncias de servidor de cache em uma instalação do Tableau Server não oferece melhorias e pode ter um impacto negativo no desempenho.

Um processo do Servidor cache com falha é reiniciado automaticamente; desde que o computador não tenha problemas, o processo do Servidor cache será reiniciado.