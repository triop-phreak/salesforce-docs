---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2c7b40c3c856385916170412a4adb75609917baed7405de3125afbbafbf62f0
title: Processamento de hiperconsulta (beta)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6215ab898c2d1af7e3d64f753cb32f3c3c0f0ea1dda1696566de7e4cdbcea08e
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Pular para o conteúdo principal](#main-content)

# Processamento de hiperconsulta (beta)

**Observação:** como o processamento de hiperconsulta é uma versão beta, o nome pode mudar antes da versão geral.

O conector Plataforma de dados do cliente (CDP) agora é alimentado com o Mecanimo de processamento de hiperconsulta. Ele oferece suporte a análises interativas com processamento rápido de consultas de dados e simplifica a experiência de conexão aos dados para uma exploração de dados mais rápida. O mecanismo de processamento de hiperconsulta acelera o tempo de consulta ao consultar dados da plataforma de dados do cliente do Tableau com conexões em tempo real e extrações de dados do Tableau.

> [!IMPORTANT]
> 
> **Recurso beta:** o recurso beta de processamento de hiperconsulta oferece funcionalidade extra sem nenhum custo. Você pode optar por experimentar este serviço a seu exclusivo critério. Qualquer uso do Serviço Beta está sujeito aos Termos aplicáveis dos Serviços Beta fornecidos em [Acordos e Termos](https://www.salesforce.com/company/legal/agreements/).

## Habilitar processamento de hiperconsulta no Tableau Server

Conclua as etapas a seguir para habilitar o processamento de hiperconsulta.

1\. Conecte-se ao Salesforce CDP.

2\. Siga as instruções na tela para instalar o driver hyper jdbc.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` ou baixe o arquivo .jar [aqui](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Mova o arquivo baixado para qualquer um dos seguintes caminhos de diretório, dependendo do seu sistema.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. Depois de mover o driver para o caminho correto, conecte-se novamente. O conector da plataforma de dados do cliente está pronto para uso no Tableau Server.

**Observação:** o suporte ao processamento de hiperconsulta é uma versão beta. Está disponível para o Tableau Server. O Tableau Desktop e o Tableau Online terão suporte a partir de dezembro de 2022. Estas datas estão sujeitas a alterações.

### Consulte também

- Ajuda do Tableau: [Conecte o Tableau Server à plataforma de dados do cliente](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc_cdp.htm)
- Ajuda do Salesforce: [Configurar o Tableau no Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- Ajuda do Salesforce: [Habilitar o Customer Data Platform no Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Ajuda do Salesforce: [Como usar dados do Customer Data Platform no Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)