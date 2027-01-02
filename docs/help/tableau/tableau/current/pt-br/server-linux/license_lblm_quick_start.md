---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef30beca2274e5375cec46df17dc9d327f7837a69c8262c42f9a03572428be1d
title: "Início rápido: use o gerenciamento de licenças baseado em login com Tableau Server"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf6ccc950495ba78559fd6663b46c637e874520608d88e4b23205a4f338d30a1
description: Quick start for using login-based license management with Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Início rápido: use o gerenciamento de licenças baseado em login com Tableau Server

Você pode usar as etapas a seguir para começar a trabalhar rapidamente com gerenciamento de licenças baseadas em logon.

### Etapa 1: instalar Tableau Server

Para usar o gerenciamento de licenças baseadas em logon para ativar o Tableau, você deve instalar a versão 2021.1 do Tableau Server ou posterior e ativá-lo com uma chave de produto habilitada para gerenciamento de licenças baseadas em logon.O Gerenciamento de licenças baseadas em logon permite que os usuários do Tableau Creator façam login e ativem o Tableau Desktop ou o Tableau Prep Builder.

**Observação:** se a chavde do produto Tableau Server não está habilitada para gerenciamento de licenças baseadas em logon no Portal do cliente do Tableau, entre em contato com seu representante de conta do Tableau.

Os tópicos a seguir fornecem informações adicionais sobre a instalação do Tableau Server e uso do gerenciamento de licenças baseadas em logon para ativar Tableau Desktop e Tableau Prep Builder:

- [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/install_config_top.htm)
- [Introdução ao Tableau Server no Linux](https://help.tableau.com/current/server-linux/pt-br/get_started_server.htm)

Para alterar as definições de configuração do gerenciamento de licenças baseadas em logon ou para desabilitar gerenciamento de licenças baseadas em logon no Tableau Server, consulte [Alterar as configurações de gerenciamento de licença com base em login](https://help.tableau.com/current/server-linux/pt-br/license_lblm.htm#Step_2).

### Etapa 2: adicionar usuários autorizados a Tableau Server

Depois de ativar o Tableau Server, você pode [adicionar usuários autorizados](https://help.tableau.com/current/server-linux/pt-br/users_add.htm).Ao adicionar usuários, você precisará selecionar a função do site para esse usuário, por exemplo, Creator, Explorer ou Administrador do site.Usuários que irão ativar o Tableau Desktop ou Tableau Prep Builder deve ser atribuído a uma função de site Creator (Creator ou Creator administrador do site).Para obter mais informações sobre as funções de site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).

### Etapa 3: ativar Tableau Desktop ou Tableau Prep Builder

Um usuário criador deve baixar e instalar Tableau Desktop e/ou Tableau Prep Builder em seu computador antes que eles possam ser ativados usando gerenciamento de licenças baseadas em logon.Para obter mais informações, consulte [Instalar o Tableau Desktop ou Tableau Prep Builder da interface do usuário](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_download_and_install.htm).

1. Inicie o Tableau Desktop ou Tableau Prep Builder.
    
    Se esta for a primeira vez que você iniciou o Tableau Desktop ou Tableau Prep Builder, você tem a opção de iniciar uma avaliação gratuita de 14 dias do Tableau Prep Builder, baixar o Tableau Desktop Free Edition ou ativar o Tableau.
2. Clique em Ativar o Tableau.
3. Na tela Ativar o Tableau, clique em Ativar entrando em um servidor, para entrar e ativar o Tableau usandogerenciamento de licenças baseadas em logon.
4. Quando solicitado, especifique a URL para Tableau Server para entrar usando suas credenciais.
5. Depois de ser autenticado por Tableau Server,Tableau Desktop e/ou Tableau Prep Builder estão ativados e prontos para uso.