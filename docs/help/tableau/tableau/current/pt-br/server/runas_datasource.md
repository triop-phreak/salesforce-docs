---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbf24d511efc8454942674c98c8cd8292819a0a1c62c1cc2d6fbd967358d9576
title: Definir as configurações de conexão da fonte de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/pt-br/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04759781e3607457f79ec7fcfcbbc1b0a692792fa0d780a016fdb04cb0b6d76e
description: Configure data source connection settings for Windows-authenticated data.
---
[Pular para o conteúdo principal](#main-content)

# Definir as configurações de conexão da fonte de dados

Para autenticar automaticamente seus usuários quando a pasta de trabalho que eles estiverem acessando se conectar a uma fonte de dados ativa, autenticada por Windows, configure sua conexão de dados do Tableau com a opção Usar a Autenticação do Windows selecionada:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Autenticação do Windows</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Nome de usuário e senha</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Autentica com a conta de usuário Run As do servidor</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Cada usuário do Tableau Server é solicitado a fornecer credenciais de banco de dados</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/pt-br/Img/auth1.png" style="text-align: left;" alt="Uma caixa de diálogo com campos vazios para entrar em um Microsoft SQL Server para usar na autenticação."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/pt-br/Img/auth2.png" style="text-align: left;" alt="Uma caixa de diálogo com um nome de usuário e uma senha inseridos para entrar em um Microsoft SQL Server para autenticação."></td></tr></tbody></table>

É importante entender como a conta de serviço Run As acessa os dados em nome dos usuários da organização. Em alguns casos, os usuários podem acessar inadvertidamente dados para os quais suas contas de usuário não estão explicitamente autorizadas. Antes de permitir que os usuários acessem os dados com a conta de serviço Run As, analise o [Acesso aos dados com a conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas_access.htm).