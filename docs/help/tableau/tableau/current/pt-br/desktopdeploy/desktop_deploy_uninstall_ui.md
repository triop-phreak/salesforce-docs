---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dcd12a7460e4f0ef6fac13fefd6e9a9dba910c471484d6169211b773cead71b
title: Uso do desinstalador da interface do usuário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a668be678dd7d9f97259595e46fb17dfda66abe23226fdd0c8d7904855e10075
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Uso do desinstalador da interface do usuário

Você pode ter várias instalações do Tableau Desktop e do Tableau Prep Builder em seu computador. Se você deseja remover versões mais antigas ou realizar uma instalação limpa com configurações padrão, é possível remover completamente os produtos, incluindo preferências, estado do aplicativo salvo e arquivos de amostra.

**Windows**

1. Vá para Painel de controle > Programas > Programas e recursos.
2. Na lista de programas, clique com o botão direito do mouse no produto Tableau e selecione Desinstalar/Alterar.
3. No menu Modificar configuração, selecione Desinstalar.
4. Navegue até C:/Program Files/Tableau.
5. Exclua a pasta Tableau <versão\> para a versão do produto Tableau que você desinstalou.

**Mac**

1. Na pasta Aplicativos, exclua o aplicativo Tableau.
2. Na pasta Documentos, exclua Meu repositório do Tableau . Certifique-se de preservar todos os arquivos criados pelo usuário. Como alternativa para excluir Meu repositório do Tableau, você pode renomear a pasta. Por exemplo: _Backup do Meu repositório do Tableau_.
3. Em Preferências na pasta Biblioteca, exclua todos os arquivos cujos nomes comecem com com.tableau.
4. Em Estado do aplicativo salvo na pasta Biblioteca, exclua todas as pastas cujos nomes comecem com com.tableau.

Algumas pastas estão ocultas no Mac.

- Para mostrar pastas ocultas, pressione Command+Shift+Dot.
- Para navegar para pastas ocultas:
    1. No Finder, selecione Ir > Ir para a pasta... (Command+Shift+G).
    2. Na caixa de diálogo, digite o nome da pasta, como ~/Library/Preferences.

> O ~ é um atalho para o diretório inicial do usuário atual, localizado em /Users/<_username_\>. Se o Tableau Desktop ou o Tableau Prep for usado por vários usuários no computador afetado, repita as etapas 2 a 4 para cada usuário.