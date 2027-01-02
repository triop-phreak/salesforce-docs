---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaa4780339bab19e737f883c431d58f21e1f5a75133a3925bd92a6ce5f91b967
title: Implantação do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4b4912faa6601c28946bda0572b03e528fad600bff00b06d8eeb338f2c484bb
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Pular para o conteúdo principal](#main-content)

# Implantação do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Este é o melhor momento para priorizar os dados e a análise. Sua empresa, seja qual for o tamanho dela, já está coletando dados e, muito provavelmente, analisando somente uma parcela deles para solucionar seus problemas corporativos, ganhar vantagens competitivas e impulsionar a transformação organizacional Com o crescimento explosivo dos dados empresariais e das tecnologias de banco de dados, além da demanda elevada por habilidades analíticas, as organizações de TI mais eficientes da atualidade mudaram seu foco para o autoatendimento. Elas vêm implantando e executando o Tableau de forma escalonável, organizando, orquestrando e unificando fontes de dados distintas para que os usuários corporativos e especialistas possam criar e consumir conteúdo.

O Tableau prioriza a escolha ao dar flexibilidade para ajustar, em vez de ditar, a arquitetura corporativa. O Tableau Server e o Tableau Cloud aproveitam seus investimentos existentes em tecnologia e se integram à sua infraestrutura de TI para fornecer uma plataforma de análise de autoatendimento moderna para seus usuários. Com opções locais, na nuvem e hospedadas, sempre vai haver uma versão do Tableau para atender aos seus requisitos. Confira abaixo uma comparação dos três tipos:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Tipo</td><td>Prós</td><td>Contras</td></tr></thead><tbody><tr><td>Tableau Server – Na infraestrutura local</td><td><p>Controle total do hardware e do software</p><p>Infraestrutura e dados são protegidos pelo seu firewall</p></td><td><p>Precisa de administradores dedicados para gerenciar hardware e software</p><p>Infraestrutura adicional necessária para acessar fora da rede (dispositivos móveis, acesso externo)</p></td></tr><tr><td>Tableau Server – Nuvem pública (IaaS)</td><td><p>Controle total do software em hardware gerenciado</p><p>Coloca a infraestrutura no mesmo local que os dados (para migração para a nuvem)</p><p>Flexibilidade para ativar/desativar o hardware, conforme necessário</p></td><td><p>Precisa de administradores dedicados para gerenciar software</p><p>Infraestrutura adicional necessária para acessar fora da rede (dispositivos móveis, acesso externo)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Solução totalmente hospedada (atualizações de hardware, software)</p><p>Implantação rápida</p><p>Facilidade de acesso para o público externo</p></td><td><p>Site único em ambiente de multilocação</p><p>Cubos não são suportados</p><p>Contas convidadas não têm acesso</p></td></tr></tbody></table>

Durante a etapa de descoberta, a TI concluiu a [Pesquisa de arquitetura do Tableau Enterprise](https://help.tableau.com/current/blueprint/pt-br/bp_enterprise_architecture.htm) para o tipo de implantação correspondente e realizou a [Pesquisa de dados e análise do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_data_analytics_survey.htm) com os departamentos e as equipes da organização. A Pesquisa de arquitetura empresarial ajuda a identificar os padrões e processos corporativos das tecnologias e plataformas que você integrará ao Tableau.

Dependendo das suas funções e responsabilidades organizacionais, o Tableau Server deverá ser instalado por um administrador de sistemas e pelo administrador do Tableau Server designado, em coordenação com as funções de TI apropriadas. Para o Tableau Cloud, você faz a integração com a tecnologia que já possui e define as configurações do site. A Pesquisa de dados e análise, concluída por equipes de negócios, identifica e prioriza casos de uso de dados, tamanho do público e usuários. Você usará as informações coletadas nas duas pesquisas para planejar sua estratégia de implantação, incluindo dimensionamento, instalação e configuração do Tableau Server ou integração e configuração do Tableau Cloud. Além de instalar o Tableau Server ou configurar o Tableau Cloud, os administradores também precisarão planejar a instalação do software cliente do Tableau Prep Builder, do Tableau Desktop, do Tableau Mobile e do Tableau Bridge para o Tableau Cloud, quando aplicável.

Este documento aborda as práticas recomendadas de integração e implantação de sistemas. Ele ajudará você a planejar sua estratégia de implantação. Antes da instalação do Tableau Server, revise o Planejamento ([Windows](https://help.tableau.com/current/server/pt-br/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/plan.htm)) e as Configurações básicas ([Windows](https://help.tableau.com/current/server/pt-br/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/server_baseline_config.htm)). Para a documentação completa, visite Introdução ao Tableau Server ([Windows](https://help.tableau.com/current/server/pt-br/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/get_started_server.htm)). Administradores de TI empresariais também devem visitar o [Guia de implantação corporativa do Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_intro.htm), que fornece orientações prescritivas de implantação para ambientes empresariais no contexto de uma arquitetura de referência. A arquitetura de referência reflete implantações empresariais padrão do setor. Nós testamos a arquitetura de referência para verificar a conformidade com a segurança, a escalabilidade e os benchmarks de desempenho, que estão alinhados às práticas recomendadas padrões do setor.

Para a administração e a configuração do site do Tableau Cloud, confira [Administrar um site](https://help.tableau.com/current/online/pt-br/to_site_startup.htm).

## Outros artigos nesta seção