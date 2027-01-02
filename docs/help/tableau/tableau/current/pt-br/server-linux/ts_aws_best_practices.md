---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e440f8d8e3ec5b842c86cd0ec4b1a675edda9cdd1f60760e1d4e09799ad9635
title: Práticas recomendadas para a instalação do Tableau Server na Amazon Web Services
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cac7ad641ceeae73925af52dca083412e8ef804841442233144692c5a75a994
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para a instalação do Tableau Server na Amazon Web Services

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
- Leia [O que você precisa antes de começar](https://help.tableau.com/current/server-linux/pt-br/ts_aws_prerequisites.htm).
- Leia a [Lista de verificação do reforço de segurança](https://help.tableau.com/current/server-linux/pt-br/security_harden.htm) para o Tableau Server.
- Se essa é a sua primeira vez usando a nuvem, use a [Versão gratuita da AWS](https://aws.amazon.com/free/) para se familiarizar com o funcionamento da nuvem antes de implantar o Tableau Server na AWS.
- Leia sobre e entenda a [topologia de rede da AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) e como arquitetá-la.
- Utilize uma [interface de rede elástica da Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) para fornecer um endereço MAC estático para a instância Amazon EC2.

## Como manter os custos baixos

A AWS oferece serviços com base na nuvem na base do pague o quanto usar. Os custos são determinados pelos serviços executados e por quanto tempo são usados. Diferentes combinações de tipos e tamanhos de instâncias têm custos diferentes. Para obter mais informações sobre o preço dos serviços, consulte [Preços da AWS](https://aws.amazon.com/pricing/) no site da AWS. É possível estimar os custos mensais totais por meio da [Calculadora mensal simples da AWS](http://calculator.s3.amazonaws.com/index.html) no site da AWS. Também é possível comparar o custo do uso local versus o da nuvem por meio das [Calculadoras de custo total (Total Cost of Ownership, TCO) da AWS](https://aws.amazon.com/tco-calculator/) no site da AWS.

Para ajudar no monitoramento e controlar os custos de uso de modo contínuo, é possível usar a Amazon CloudWatch para alertá-lo quando os custos mensais da AWS atingirem um limite de despesas predefinido. Para obter mais informações, consulte [Como monitorar seus custos estimados por meio da CloudWatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) no Guia do usuário da Amazon CloudWatch no site da AWS.