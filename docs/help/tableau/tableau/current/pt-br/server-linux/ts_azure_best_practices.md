---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2d33b9f115d1a336d6ee7d8ded48ff893ba37d2d12afcf650675b24856b25b7
title: Práticas recomendadas para a instalação do Tableau Server no Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d6367bed297302b0e8a8b2eb77ac9c69441c6d9fda2a0bd0c1b5356eb6f52ed
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para a instalação do Tableau Server no Microsoft Azure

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
- Leia [O que você precisa antes de começar](https://help.tableau.com/current/server-linux/pt-br/ts_azure_prerequisites.htm).
- Leia a [Lista de verificação do reforço de segurança](https://help.tableau.com/current/server-linux/pt-br/security_harden.htm) para o Tableau Server.
- Se essa for a sua primeira vez na nuvem, use a [Versão gratuita do Azure](https://azure.microsoft.com/pt-br/free/) para se familiarizar com o funcionamento da nuvem antes de implantar o Tableau Server no Microsoft Azure.
- Leia sobre e entenda a [topologia de rede](https://docs.microsoft.com/pt-br/azure/architecture/reference-architectures/hybrid-networking/) no Microsoft Azure e como arquitetá-la.

## Como manter os custos baixos

O Microsoft Azure oferece serviços na nuvem com pagamento conforme o uso. Os custos são determinados pelos serviços executados e por quanto tempo são usados. Diferentes combinações de tipos e tamanhos de instâncias têm custos diferentes. Para obter mais informações sobre preço de serviços, consulte [Preços do Azure](https://azure.microsoft.com/pt-br/pricing/calculator/). É possível estimar os custos mensais totais por meio da [Calculadora de preços do Microsoft Azure](https://azure.microsoft.com/pt-br/pricing/calculator/). Também é possível comparar o custo do uso local versus o da nuvem por meio da [Calculadora do TCO (Custo Total de Propriedade) do Microsoft Azure](http://tco.microsoft.com/br).

Para ajudar no monitoramento e controlar os custos de uso de modo contínuo, é possível definir alertas de cobrança para o Microsoft Azure alertá-lo quando os custos mensais do Microsoft Azure atingirem seu limite de despesas predefinido. Para obter mais informações, consulte [Configurar alertas de cobrança ou de crédito para assinaturas do Microsoft Azure](https://docs.microsoft.com/pt-br/azure/billing/billing-set-up-alerts) no site do Microsoft Azure.