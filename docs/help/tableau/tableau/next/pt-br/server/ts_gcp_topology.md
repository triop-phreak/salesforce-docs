---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4afc0301ed1da14969afc744856db6aeb47e34f73f8fcdc9e4b3d792e77f9508
title: Tableau Server na topologia da Google Cloud Platform
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/ts_gcp_topology.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9209f47bcd9040658b355cbeac75e0338b870682783d3dc1a80be84974058d7
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server na topologia da Google Cloud Platform

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao implantar o Tableau Server na Google Cloud Platform, é possível escolher o nível e a profundidade da integração entre o Tableau Desktop e o Tableau Server nas máquinas virtuais (VMs) do Google Compute Engine (GCE). É possível usar o Tableau Desktop e sua habilidade de extrair dados das fontes de dados para agir como uma ponte entre os dados e o Tableau Server. Como alternativa, com base nas suas necessidades, ou se você já tiver muitos dados no na Google Cloud Platform, é possível escolher potencializar toda a gama de serviços da Google Cloud Platform em conjunto com o Tableau Server. O seguinte diagrama mostra a integração da fonte de dados com o Tableau Desktop e o Tableau Server.

![Um diagrama do processo de transformação de dados brutos para acesso do usuário por meio do Tableau Desktop e uma máquina virtual baseada na nuvem.](/tableau/next/pt-br/server/pt-br/Img/tableau_cloud_topology.png)

No seguinte diagrama, todos os dados estão hospedados na Google Cloud Platform. É possível analisar dados estruturados e não estruturados gerenciados de maneira segura e escalável. É possível usar os dados existentes apenas na Google Cloud Platform, os dados não gerenciados existentes fora da Google Cloud Platform ou uma combinação de ambos. Essa flexibilidade aumenta em muito a habilidade da sua empresa de oferecer suporte a migrações para a nuvem a partir de dados locais, já que os dois tipos de dados possuem igual suporte.

![Um diagrama ilustrando o processo de coleta, armazenamento, análise e visualização de dados com dados do Google](/tableau/next/pt-br/server/pt-br/Img/tableau_google_data_sources.png)