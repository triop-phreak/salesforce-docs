---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ab4ca267bd55c9ba8b055d36f58d9ad749721dc9370a2e277eba918df9eb046
title: Práticas recomendadas para a instalação do Tableau Server no Google Cloud Platform
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd5bcbd4e04215bc8a62e9a1ba4052c05f972f32635b630fb51f266270d2ef38
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para a instalação do Tableau Server no Google Cloud Platform

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

As práticas recomendadas a seguir tornam a instalação do Tableau Server na nuvem uma experiência melhor.

- Leia a seção [Planejamento da sua implantação](https://help.tableau.com/current/server-linux/pt-br/plan.htm) do Tableau Server.
- Leia o Tableau Server nos [Pré-requisitos do Tableau Server no Google Cloud Platform](https://help.tableau.com/current/server-linux/pt-br/ts_gcp_prerequisites.htm).
- Leia a [Lista de verificação do reforço de segurança](https://help.tableau.com/current/server-linux/pt-br/security_harden.htm) para o Tableau Server.
- Se essa é a sua primeira vez na nuvem, use a [Versão gratuita do Google Cloud Platform](https://cloud.google.com/free/) para se familiarizar com o funcionamento da nuvem antes de implantar o Tableau Server no Google Cloud Platform.
- Leia as práticas recomendadas da Plataforma Google Cloud [para organizações corporativas](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations).
- Leia sobre e entenda a [topologia de rede](https://cloud.google.com/vpc/docs/vpc) no Google Cloud Platform e como arquitetá-la.

## Como manter os custos baixos

O Google Cloud Platform oferece serviços com base na nuvem na base do pague o quanto usar. Os custos são determinados pelos serviços executados e por quanto tempo são usados. Diferentes combinações de tipos e tamanhos de instâncias têm custos diferentes. Para obter mais informações sobre preço de serviços, consulte [Preços do Google Cloud Platform](https://cloud.google.com/pricing/). É possível estimar os custos mensais totais por meio da [Calculadora de preços do Google Cloud Platform](https://cloud.google.com/products/calculator/). Também é possível comparar o custo do uso local ao da nuvem por meio das [Calculadoras de TCO (Custo total de propriedade) do Google Cloud Platform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators).

Para ajudar no monitoramento e controlar os custos de uso de modo contínuo, é possível definir alertas de cobrança para o Google Cloud Platform alertá-lo quando os custos mensais do Google Cloud Platform atingirem seu limite de despesas predefinido. Para obter mais informações, consulte [Definir orçamentos e alertas](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) no site do Google.