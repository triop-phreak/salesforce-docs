---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30d3923d35e4ec637e5707a28ae930d44a351817a07c321794d9a88165ec4652
title: Arquitetura da plataforma do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b142d77809690f734cff187f43f18124e506e3b93371b399ec42e0a3890687c9
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Arquitetura da plataforma do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

O Tableau Server oferece uma plataforma de análise moderna e completa para seus usuários. A arquitetura do Tableau é flexível, permitindo executar a plataforma praticamente em qualquer lugar. Você pode instalar o Tableau Server localmente, em seu data center ou sua nuvem privada, no Amazon EC2, no Google Cloud Plataform, no Microsoft Azure ou no Alibaba Cloud. O Tableau Server também pode ser executado em plataformas de virtualização.

Diferentes processos de servidor trabalham juntos para fornecer serviços em várias camadas. Para saber como os processos funcionam juntos, consulte [Processos do Tableau Server](https://public.tableau.com/pt-br/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) no Tableau Public. Como o Tableau Server se integra a vários componentes da sua infraestrutura de TI, é importante entender como o Tableau Server se integra com sua infraestrutura de TI. Para obter mais informações sobre processos, consulte Processos do Tableau Server ([Windows](https://help.tableau.com/current/server/pt-br/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/processes.htm)). Para saber mais sobre os processos do Tableau Server conforme implantados na arquitetura de referência para uma implantação do Tableau Server com os requisitos mínimos apropriados para o ambiente corporativo, consulte a Parte 2 do Guia de implantação corporativa do Tableau Server: [Parte 2 - Compreensão da Arquitetura de referência de implantação do Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_part2.htm).

## Tableau Cloud

O Tableau Cloud é uma implantação de software como serviço (SaaS) desenvolvida para atender a milhares de sites com milhares de usuários distribuídos geograficamente em um ambiente multilocatário (computação compartilhada). Ele aproveita os recursos de alta disponibilidade oferecidos nas práticas recomendadas de arquitetura de produto e nuvem para proporcionar uma experiência confiável. O Tableau Cloud oferece suporte a uma arquitetura de dados híbrida com uma combinação de redes, incluindo local, nuvem privada e nuvem pública. O diagrama a seguir é uma ilustração resumida da implantação interna do Tableau Cloud na Tableau:

![Um diagrama ilustra o caminho das solicitações de dados a partir dos clientes, por meio de vários bancos de dados e plataformas de nuvem, até um servidor do Tableau Cloud.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_tol_architecture.png)

O Tableau gerencia muitas fontes de dados diferentes, incluindo SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query e arquivos simples em diferentes redes. Geralmente, as conexões de dados da nuvem pública são feitas diretamente. Para conexões privadas, um conjunto de serviços do Tableau Bridge facilita os recursos de consulta de banco de dados VPC ou local em tempo real e atualizações de extração agendadas.

Para obter mais informações, consulte:

- [Whitepaper sobre a escalabilidade do Tableau Cloud](https://www.tableau.com/pt-br/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Conexões diretas para dados na nuvem](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm)
- [Introdução ao Tableau Bridge](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm)
- [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm)