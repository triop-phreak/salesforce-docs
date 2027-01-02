---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e30b501ef08036d42d198780d35ae3d52f5bbe7a23869622d6b8acbbd81e19c
title: Habilitar e configurar o Tableau Prep Conductor no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server/pt-br/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f35321893b02ff3e46413ead68898c7eafa01ffe3ff12ee9dba7beb167cd1387
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Habilitar e configurar o Tableau Prep Conductor no Tableau Server

_Azure compatível com o Tableau Server versão 2019.1 e posterior._

O Tableau Prep Conductor está licenciado por meio do Data Management de cada implantação, que está baseada em usuário ou núcleo. Uma implantação inclui uma instalação de produção licenciada do Tableau Server e instalações licenciadas de não produção do Tableau Server, que oferecem suporte à instalação de produção. Para obter mais informações sobre a implantação, consulte o [Guia de implantação do Tableau](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm).

Para obter mais informações sobre como funciona o licenciamento do Tableau Prep Conductor, consulte [Licença Data Management](https://help.tableau.com/current/server/pt-br/dm_license.htm).

### Topologia do servidor

Quando você instala o Tableau Server e habilita o Tableau Prep Conductor, usando a chave do produto do Data Management, o Tableau Prep Conductor é habilitado automaticamente por padrão pelo programa de instalação.

Para instalações de vários nós, por padrão, uma instância do Tableau Prep Conductor é habilitada em qualquer nó que tenha o processador em segundo plano instalado. No exemplo abaixo, o Tableau Prep Conductor está habilitado nos nó 2 e 3, onde o processador em segundo plano também está habilitado, mas não nos nós 1,4 e 5.

![A página Status do Tableau Server mostrando o Tableau Prep Conductor habilitado nos nós 2 e 3, onde os processadores em segundo plano também estão habilitados, mas não nos nós 1,4 e 5.](/tableau/current/pt-br/server/pt-br/Img/prep_conductor_multinode.png)

Abaixo, uma representação visual desse fluxo de trabalho:

![Um fluxograma que orienta você no processo de instalação e configuração de um novo Tableau Server, bem como na atualização de um existente.](/tableau/current/pt-br/server/pt-br/Img/prep_conductor_config_server_workflow.png)

## Próxima etapa:

Novas instalações do Tableau Server: [Etapa 1 (nova instalação): instalar o Tableau Server com o Tableau Prep Conductor](https://help.tableau.com/current/server/pt-br/prep_conductor_new_install.htm)

Instalações existentes do Tableau Server: [Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor](https://help.tableau.com/current/server/pt-br/prep_conductor_add_to_existing_install.htm)

### Quem pode fazer isso

Os administradores de servidor podem instalar o Tableau Server e habilitar o Tableau Prep Conductor.

As configurações a nível de servidor podem ser configuradas pelos administradores do Tableau Server e configurações a nível de site podem ser configuradas pelos administradores do Tableau Server e do site.

## Outros artigos nesta seção