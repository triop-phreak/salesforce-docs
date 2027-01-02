---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 175106467d2ea3658bd32ea270fa520c17018e231a359071abc369a79c7ffeb7
title: Práticas recomendadas para a instalação do Tableau Server no Microsoft Azure
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ce8d639c486db7aef99e1c15854f1033fc1e4bf29bb48854a16acf2f38a6044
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

- Leia a seção [Planejamento da sua implantação](https://help.tableau.com/v0.0/server-linux/pt-br/plan.htm) do Tableau Server.
- Leia [O que você precisa antes de começar](https://help.tableau.com/v0.0/server-linux/pt-br/ts_azure_prerequisites.htm).
- Leia a [Lista de verificação do reforço de segurança](https://help.tableau.com/v0.0/server-linux/pt-br/security_harden.htm) para o Tableau Server.
- Se essa for a sua primeira vez na nuvem, use a [Versão gratuita do Azure](https://azure.microsoft.com/pt-br/free/) para se familiarizar com o funcionamento da nuvem antes de implantar o Tableau Server no Microsoft Azure.
- Leia sobre e entenda a [topologia de rede](https://docs.microsoft.com/pt-br/azure/architecture/reference-architectures/hybrid-networking/) no Microsoft Azure e como arquitetá-la.

## Como manter os custos baixos

O Microsoft Azure oferece serviços na nuvem com pagamento conforme o uso. Os custos são determinados pelos serviços executados e por quanto tempo são usados. Diferentes combinações de tipos e tamanhos de instâncias têm custos diferentes. Para obter mais informações sobre preço de serviços, consulte [Preços do Azure](https://azure.microsoft.com/pt-br/pricing/calculator/). É possível estimar os custos mensais totais por meio da [Calculadora de preços do Microsoft Azure](https://azure.microsoft.com/pt-br/pricing/calculator/). Também é possível comparar o custo do uso local versus o da nuvem por meio da [Calculadora do TCO (Custo Total de Propriedade) do Microsoft Azure](http://tco.microsoft.com/br).

Para ajudar no monitoramento e controlar os custos de uso de modo contínuo, é possível definir alertas de cobrança para o Microsoft Azure alertá-lo quando os custos mensais do Microsoft Azure atingirem seu limite de despesas predefinido. Para obter mais informações, consulte [Configurar alertas de cobrança ou de crédito para assinaturas do Microsoft Azure](https://docs.microsoft.com/pt-br/azure/billing/billing-set-up-alerts) no site do Microsoft Azure.