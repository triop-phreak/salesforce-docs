---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6e725a328794e5cf8e67fd122add046414580f756df3f30557df22f61da3dbf
title: Topologia do Tableau Server na AWS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 760a1b5fb1b042ea9dab821c97fe4084c5e5507344b706e79698c2e344ff1876
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Topologia do Tableau Server na AWS

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao implantar o Tableau Server na AWS, é possível escolher o nível e a profundidade da integração entre o Tableau Desktop e o Tableau Server nas suas instâncias EC2 da Amazon. É possível usar o Tableau Desktop e sua habilidade de extrair dados das fontes de dados para agir como uma ponte entre os dados e o Tableau Server. Baseado nas suas necessidades, ou se você já tiver muitos dados na nuvem do AWS, em vez disso é possível escolher potencializar toda a gama de serviços do AWS em conjunto com o Tableau Server. O seguinte diagrama mostra a integração da fonte de dados com o Tableau Desktop e o Tableau Server.

![Um diagrama do processo de transformação de dados brutos para acesso do usuário por meio do Tableau Desktop e uma máquina virtual baseada na nuvem.](/tableau/current/pt-br/server-linux/pt-br/Img/tableau_cloud_topology.png)

No seguinte diagrama, todos os dados estão hospedados na AWS. É possível analisar dados estruturados e não estruturados gerenciados de maneira segura e escalável. É possível potencializar apenas os dados que residem na AWS, os dados não gerenciados que vivem fora da AWS ou uma combinação de ambos. Essa flexibilidade aumenta em muito a habilidade da sua empresa de oferecer suporte a migrações para a nuvem a partir de dados locais, já que os dois tipos de dados possuem igual suporte.

![Um diagrama ilustrando o processo de coleta, armazenamento, análise e visualização de dados com dados da AWS.](/tableau/current/pt-br/server-linux/pt-br/Img/tableau_aws_data_sources.png)