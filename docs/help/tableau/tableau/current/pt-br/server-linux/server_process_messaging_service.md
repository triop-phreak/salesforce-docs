---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de449bec92351822cd8803105f1c934aa2bb6922e4a8c66f439bdf8903e92e01
title: Serviço de mensagens do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bfc39e78685c46891ea8ea38a90d20cb025cdbe7a47873f4431613b66fa38a2
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Pular para o conteúdo principal](#main-content)

# Serviço de mensagens do Tableau Server

A partir da versão 2019.4, o serviço de mensagens do Tableau Server usa o Apache ActiveMQ. Ele é uma plataforma de publicação/assinatura que permite uma comunicação orientada para mensagens segura, escalável, de bom desempenho e altamente disponível para microsserviços. O Serviço de mensagens é usado para oferecer suporte à comunicação entre microsserviços no Tableau Server.

O servidor executa uma única instância do Serviço de mensagens por padrão. Na versão 2020.1 e posterior, se você tiver uma instância de vários nós do Tableau Server, poderá configurar uma segunda instância do serviço de mensagens.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Serviço de mensagens</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do Serviço de mensagens fica visível na Página de status e na linha de comando, usando o comando <code>tsm status -v</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados pelo repositório são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o Serviço de mensagens não estiver funcionando corretamente

Se o Serviço de mensagens parar ou falhar ao iniciar dependerá se você tem uma ou duas instâncias do Serviço de mensagens configuradas.

### Várias instâncias do Serviço de mensagens (vários nós, versão 2020.1 e posterior)

Você pode configurar duas instâncias do Serviço de mensagens configuradas se tiver a versão 2020.1 ou posterior _e,_ se tiver uma instalação de vários nós do Tableau Server. Nesse caso, se uma instância falhar, a outra instância tratará de todo o tráfego e você poderá remover e reinstalar a instância com falha.

### Um exemplo do Serviço de mensagens

Se você tiver uma instalação de nó único do Tableau Server, estará limitado a uma única instância do Serviço de mensagens. Nesse caso, se a instância configurada falhar, o Tableau Server continuará funcionando, mas o status será exibido como “Degradado” e qualquer mensagem de evento enviada ao serviço de mensagens enquanto ele estava inativo poderá ser perdida, mesmo que o serviço reinicia. As mensagens de eventos incluem alterações de permissão em projetos.

Se o Serviço de mensagem parar, ele deve reiniciar automaticamente, desde que o computador não tenha problemas.

## Serviço de mensagens em um cluster de vários nós

A configuração do Serviço de mensagens em um cluster de vários nós dependerá da versão do Tableau Server que estiver em execução. Em todos os casos, você deverá executar uma instância do Serviço de mensagens.

A partir da versão 2020.1, você pode executar duas instâncias do serviço em um ambiente de vários nós. É recomendável executar duas instâncias, pois isso oferece redundância. Você pode adicionar uma segunda instância a qualquer nó que ainda não tenha o Serviço de mensagens configurado. Você não pode adicionar mais do que um total combinado de duas instâncias no cluster de vários nós.