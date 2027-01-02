---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bed9a6e5bf912c8635281587c465243d104042f2859cef91538472f58496723
title: Balanceamento de carga de consulta de extração
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/load_balancing_eq.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a12371ed4b6cf4b4221b920aa442411f62a565541e4453e4b420769b60a65a1b
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Balanceamento de carga de consulta de extração

Na versão 2020.2 do Tableau Server e posterior, o balanceamento de carga para consultas baseadas em extrações foi aprimorado e pode resultar em tempos de carga mais rápidos para painéis baseados em extração. Grandes implantações com muitas extrações e um alto volume de carregamentos de painel provavelmente verão a grande melhoria, especialmente se tiverem Hyper em execução em nós independentes. Implantações menores onde o Hyper está em execução em nós compartilhados com outros processos de servidor também podem ver melhorias no desempenho.

O hyper registra uma métrica de integridade do servidor sobre a quantidade de recursos que o Hyper está consumindo e também leva em conta a carga de outros processos do Tableau que podem estar sendo executados no mesmo nó do servidor. Com base nessas informações, as consultas de extração serão enviadas para um nó que tenha recursos disponíveis para processar a consulta. Além de avaliar os recursos do sistema, o balanceador de carga melhora a chance de que o nó para o qual você está é encaminhado tenha a extração já armazenada em cache. Isso reduz o número de extrações duplicadas entre os nós e melhora o uso de memória e I/O.

Para usar esse recurso, o Processo do servidor de cache deve estar ativo. Para obter mais informações, consulte [Servidor cache do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/server_process_cache-server.htm). Se o Processo do servidor de cache não estiver ativado, o balanceamento de carga será automaticamente revertido para a funcionalidade anterior.

Esse recurso é ativado por padrão. Para desativá-lo, use os seguintes comandos tsm:

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

Aplique as alterações usando o seguinte comando tsm: `tsm pending-changes apply`

Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/v0.0/server/pt-br/cli_configuration-set_tsm.htm).