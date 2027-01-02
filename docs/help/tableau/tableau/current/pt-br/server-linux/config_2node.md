---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cd0f122aaa3c1192d2a98c99132533da462537f8148c4e3dfbf34e823a2c003
title: Instalar o Tableau Server em um cluster de dois nós
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7572492fb0ff4b688ee0f2be5436c780cb7664dd4ff4f0cbee106810c26ea192
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server em um cluster de dois nós

Quando você instala o Tableau Server em um cluster de dois nós, pode instalar processos de servidor em um ou ambos os nós. Um cluster de dois nós pode melhorar o desempenho do Tableau Server, já que o trabalho fica espalhado entre várias máquinas.

Observe o seguinte sobre clusters de dois nós:

- Um cluster de dois nós não oferece failover ou tem suporte a alta disponibilidade.
- Não é possível instalar mais de uma instância do repositório em um cluster de dois nós, e o repositório deve estar no nó inicial.

Se precisar de failover ou alta disponibilidade, ou se desejar uma segunda instância do repositório, você deve instalar o Tableau Server em um cluster de pelo menos três computadores. Em um cluster que inclui pelo menos três nós, é possível configurar duas instâncias do repositório, que oferece recursos de failover de cluster.