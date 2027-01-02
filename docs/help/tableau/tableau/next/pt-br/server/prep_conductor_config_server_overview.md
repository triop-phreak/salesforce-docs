---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd5027042a40bc35ad245d626b81a1595e0d7b71b786680d868abe0ddb154498
title: Habilitar e configurar o Tableau Prep Conductor no Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5798bfa399778f688c1dd70c7bcb50d4171aac4987100ec4664fe58aa746e36
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Habilitar e configurar o Tableau Prep Conductor no Tableau Server

_Azure compatível com o Tableau Server versão 2019.1 e posterior._

O Tableau Prep Conductor está licenciado por meio do Data Management de cada implantação, que está baseada em usuário ou núcleo. Uma implantação inclui uma instalação de produção licenciada do Tableau Server e instalações licenciadas de não produção do Tableau Server, que oferecem suporte à instalação de produção. Para obter mais informações sobre a implantação, consulte o [Guia de implantação do Tableau](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm).

Para obter mais informações sobre como funciona o licenciamento do Tableau Prep Conductor, consulte [Licença Data Management](https://help.tableau.com/v0.0/server/pt-br/dm_license.htm).

### Topologia do servidor

Quando você instala o Tableau Server e habilita o Tableau Prep Conductor, usando a chave do produto do Data Management, o Tableau Prep Conductor é habilitado automaticamente por padrão pelo programa de instalação.

Para instalações de vários nós, por padrão, uma instância do Tableau Prep Conductor é habilitada em qualquer nó que tenha o processador em segundo plano instalado. No exemplo abaixo, o Tableau Prep Conductor está habilitado nos nó 2 e 3, onde o processador em segundo plano também está habilitado, mas não nos nós 1,4 e 5.

![A página Status do Tableau Server mostrando o Tableau Prep Conductor habilitado nos nós 2 e 3, onde os processadores em segundo plano também estão habilitados, mas não nos nós 1,4 e 5.](/tableau/next/pt-br/server/pt-br/Img/prep_conductor_multinode.png)

Abaixo, uma representação visual desse fluxo de trabalho:

![Um fluxograma que orienta você no processo de instalação e configuração de um novo Tableau Server, bem como na atualização de um existente.](/tableau/next/pt-br/server/pt-br/Img/prep_conductor_config_server_workflow.png)

## Próxima etapa:

Novas instalações do Tableau Server: [Etapa 1 (nova instalação): instalar o Tableau Server com o Tableau Prep Conductor](https://help.tableau.com/v0.0/server/pt-br/prep_conductor_new_install.htm)

Instalações existentes do Tableau Server: [Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor](https://help.tableau.com/v0.0/server/pt-br/prep_conductor_add_to_existing_install.htm)

### Quem pode fazer isso

Os administradores de servidor podem instalar o Tableau Server e habilitar o Tableau Prep Conductor.

As configurações a nível de servidor podem ser configuradas pelos administradores do Tableau Server e configurações a nível de site podem ser configuradas pelos administradores do Tableau Server e do site.

## Outros artigos nesta seção