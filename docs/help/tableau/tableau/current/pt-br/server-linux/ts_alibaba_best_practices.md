---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e2bb790cf559e6ebed4ab014bfade55a4e48ab0ce31b1e886b685ea55adea71
title: Práticas recomendadas para a instalação do Tableau Server em Alibaba Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77e43e361cad9326a55fac07bf44287ef885736f6edb523f53ddf615b0f3c3ca
description: This feature is retired.
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para a instalação do Tableau Server em Alibaba Cloud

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
- Leia o Tableau Server nos [Pré-requisitos da Alibaba Cloud](https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_prerequisites.htm).
- Leia a [Lista de verificação do reforço de segurança](https://help.tableau.com/current/server-linux/pt-br/security_harden.htm) para o Tableau Server.
- Se essa é a sua primeira vez na nuvem, use a [Versão gratuita da Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) para se familiarizar com o funcionamento da nuvem antes de implantar o Tableau Server na Alibaba Cloud.
- Leia sobre e entenda a [topologia de rede](https://www.alibabacloud.com/help/doc-detail/34217.htm) na Alibaba Cloud e como arquitetá-la.

## Como manter os custos baixos

A Alibaba Cloud oferece serviços com base na nuvem na base do pague o quanto usar. Os custos são determinados pelos serviços executados e por quanto tempo são usados. Diferentes combinações de tipos e tamanhos de instâncias têm custos diferentes. Para obter mais informações sobre preço de serviços, consulte [Preços da Alibaba Cloud](https://www.alibabacloud.com/pricing). É possível estimar os custos mensais totais por meio da [Calculadora de preços da Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/).

Para ajudar no monitoramento e controlar os custos de uso de modo contínuo, é possível definir um alerta de cobrança na Alibaba Cloud, para enviar um e-mail quando os custos mensais da Alibaba Cloud atingirem seu limite de despesas predefinido:

1. No console da Alibaba Cloud, clique em Gerenciamento de cobrança.
2. Na página Visão geral da conta, ao lado de Alerta de despesas mensais, clique em Configuração.
3. Na caixa de diálogo Alerta de despesas mensais, ative os alertas de despesas mensais, insira o limite de despesas e defina o destinatário de e-mail que deve ser notificado quando as despesas atingirem o limite definido.
4. Clique em Salvar.

Para obter mais informações sobre como rastrear as despesas, consulte [Como ver as despesas da instância](https://www.alibabacloud.com/help/doc-detail/106929.htm) no site da Alibaba.