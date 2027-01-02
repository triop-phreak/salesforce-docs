---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aeb3995b19cc6f3097ff5e00b8e976b1759bd4b5279d266010a6c080ac0b7d2
title: Serviço VizData do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90be77c9ecfb4685a33ec25e698043d14ec73fed187567c6796b0d17ed00ff3a
description: Understand the Tableau Server VizData Service for published data sources.
---
[Pular para o conteúdo principal](#main-content)

# Serviço VizData do Tableau Server

O Serviço VizData (vizdataservice) é o novo serviço que manipula as conexões com fontes de dados publicadas no Tableau Server. As consultas da pasta de trabalho às fontes de dados publicadas no Tableau Server são processadas pelo VizData Service. As consultas do Prep Flow e Data Catalog são tratadas pelo Data Server.

Para garantir alta disponibilidade do VizData Service, configure um ou mais processos do VizData Service em vários nós no cluster do Tableau Server.

**Observação:** a partir de 2024.2.3, pelo menos uma instância do Serviço VizData é necessária para uma instalação do Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  VizData Service é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  VizData Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha do Serviço VizData? As solicitações para as fontes de dados publicadas que estão sendo manipuladas por essa instância falharão (não será possível renderizar a exibição da pasta de trabalho), mas as solicitações subsequentes serão roteadas para outras instâncias do VizData Service em execução. Supondo que o nó que contém o serviço VizData com falha ainda esteja em execução, os processos com falha deverão ser reiniciados automaticamente pelo Tableau Server.

O `control_vizdataservice_node*.log` contém informações sobre os serviços sendo iniciados e habilitados.

O `vizdataservice_node*.log` contém os erros ou problemas encontrados.

O Serviço VizData substituirá uma parte do tráfego do cliente do Servidor de Dados para o Serviço VizData quando os clientes consultarem e se conectarem às fontes de dados publicadas no Tableau Server. Se o processo do serviço VizData falhar, as consultas executadas por meio do serviço VizData falharão. As pastas de trabalho perderão a capacidade de consultar ou se conectar às fontes de dados publicadas.

### Recomendações

Recomendamos que você configure uma instância do VizData Service em um nó com as mesmas instâncias do Data Server e tenha ambos os serviços habilitados em um nó para fornecer e gerenciar conexões para publicar fontes de dados no Tableau Server para vários clientes.

Recomendamos que você configure uma instância do VizData Service em cada um dos nós onde você implanta o Data Server. Juntos, os serviços fornecerão e gerenciarão conexões com fontes de dados publicadas no Tableau Server. Adicionar instâncias adicionais do VizData Service a outros nós fornece duplicação de processos e reduz a possibilidade de tempo de inatividade da pasta de trabalho com nós do VizData Service.

Eventualmente, o Serviço VizData substituirá o Servidor de Dados em termos de conexão com a fonte de dados publicada no Tableau Server. Enquanto isso, ele ainda coexistirá com o serviço Data Server para compatibilidade com versões anteriores.