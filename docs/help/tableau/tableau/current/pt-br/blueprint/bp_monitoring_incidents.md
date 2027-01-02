---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f63446852445f231c86a6ea361966b159a8dcab20652251759ef17a17c4e445d
title: Incidentes da Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8220e98c931e89cc198e301a1e6d5a6324bf94c7b823145fb7442f3625662d4f
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Pular para o conteúdo principal](#main-content)

# Incidentes da Resource Monitoring Tool

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

A partir da versão 2019.3, a [Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-intro.htm), licenciada como parte do [Tableau Advanced Management](https://help.tableau.com/current/server/pt-br/itm_intro.htm), fornece uma visão abrangente da integridade do Tableau Server usando uma interface de usuário da Web para todos os seus recursos. O [agente da Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-concepts.htm#agent-service) é executado em cada um dos nós no cluster do Tableau para monitorar o desempenho e a atividade deles. Os dados são então reunidos no [Servidor principal da Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-concepts.htm#master-service).

Os incidentes devem ser configurados e usados para ajudar a detectar quando ocorrem situações incomuns, que incluem uma série de eventos para o Tableau Server e o servidor em que ele está sendo executado. Incidentes globais podem ser configurados, mas podem ser substituídos por ambiente. Existem três níveis de incidentes: Informação, Aviso e Crítico Para mais informações, consulte [Resource Monitoring Tool do Tableau - Incidentes](https://help.tableau.com/v2019.3/server/pt-br/rmt-incidents-index-incidents.htm).

Além das ocorrências de queda do hardware e do ambiente descritas em [Monitoramento de hardware](https://help.tableau.com/current/blueprint/pt-br/bp_hardware_monitoring.htm), incidentes serão registrados pelos seguintes motivos:

- [Falhas na extração](https://help.tableau.com/current/server/pt-br/rmt-incidents-extract-failure.htm) - registrado como um aviso quando ocorre uma falha na extração no Tableau.
- [Lentidão nas consultas](https://help.tableau.com/current/server/pt-br/rmt-incidents-slow-query.htm) - registrado se uma consulta exceder o limite. Por padrão, um incidente de lentidão nas consultas acionará um aviso se alguma consulta de dados demorar pelo menos 30 segundos para ser executada.
- [Lentidão nas exibições](https://help.tableau.com/current/server/pt-br/rmt-incidents-slow-view.htm) - registrado se uma exibição exceder o limite. Por padrão, um incidente de lentidão nas exibições acionará um aviso se alguma solicitação de exibição demorar pelo menos 1 minuto para ser executada.
- [Agentes não licenciados](https://help.tableau.com/current/server/pt-br/rmt-incidents-agents-unlicensed.htm) - registrado como crítico se o Tableau Server não tiver sido licenciado corretamente para usar a Resource Monitoring Tool.