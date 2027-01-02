---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0608eb2d829910ae09028442895eb5989ac7b671dc1292b2ec44a2cb8f5c1a5b
title: Gerenciador de limites de recursos do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 190980331af4bee86c84d11aed395476e75457b397cf5d015829469007618431
description: Understand the Tableau Server Resource Limits Manager process.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciador de limites de recursos do Tableau Server

Essa opção foi apresentada no Tableau Server 2022.1.

O Gerenciador de Limites de Recursos do Tableau Server rastreia o uso de recursos de segundo plano em relação aos limites de recursos definidos para garantir que os limites de recursos sejam aplicados corretamente.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A situação do Resource Limits Manager é visível apenas no TSM CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Registros gerados por  Content Exploration Service são encontrados em <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Os registros de configuração são incluídos nos registros do Processador em segundo plano</li><li>Os registros de consumo de recursos são incluídos nos registros do vizportal.</li></ul><p>Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</p></td></tr></tbody></table>

O Gerenciador de Limites de Recurso é instalado automaticamente e por padrão no nó inicial do Tableau Server. Não recomendamos adicionar mais processos ou configurá-los em nós adicionais do Tableau Server.

O uso máximo de memória é definido como 512 MB.

**O que acontece quando o Gerenciador de Limites de Recursos falha?**

Os limites de recursos não serão mais aplicados, mas os trabalhos continuarão a ser executados usando os recursos disponíveis do Processador em segundo plano. O comportamento será semelhante ao cenário em que não há limites de recursos definidos.

Você pode ver o status usando o comando tsm - tsm status -v