---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0e591c4c6b04aca3d6d8810f1922fd0520611cbbcdc694808c629dd824629f9
title: Tableau Server na topologia do Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c00a0cb0f13e234a6a41a96c12538303deae6d60fbf5f1751ec0669c24b319c
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server na topologia do Microsoft Azure

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao implantar o Tableau Server no Microsoft Azure, é possível escolher o nível e a profundidade da integração entre o Tableau Desktop e o Tableau Server nas máquinas virtuais (VMs) do Microsoft Azure. É possível usar o Tableau Desktop e sua habilidade de extrair dados das fontes de dados para agir como uma ponte entre os dados e o Tableau Server. Como alternativa, com base nas suas necessidades, ou se você já tiver muitos dados no Microsoft Azure, é possível escolher potencializar toda a gama de serviços do Microsoft Azure em conjunto com o Tableau Server. O seguinte diagrama mostra a integração da fonte de dados com o Tableau Desktop e o Tableau Server.

![Um diagrama do processo de transformação de dados brutos para acesso do usuário por meio do Tableau Desktop e uma máquina virtual baseada na nuvem.](/tableau/current/pt-br/server/pt-br/Img/tableau_cloud_topology.png)

No seguinte diagrama, todos os dados estão hospedados no Microsoft Azure. É possível analisar dados estruturados e não estruturados gerenciados de maneira segura e escalável. É possível usar os dados existentes apenas no Microsoft Azure, os dados não gerenciados existentes fora do Microsoft Azure ou uma combinação de ambos. Essa flexibilidade aumenta em muito a habilidade da sua empresa de oferecer suporte a migrações para a nuvem a partir de dados locais, já que os dois tipos de dados possuem igual suporte.

![Um diagrama que ilustra o processo de coleta, armazenamento, análise e visualização de dados com dados do Azure.](/tableau/current/pt-br/server/pt-br/Img/tableau_azure_data_sources.png)