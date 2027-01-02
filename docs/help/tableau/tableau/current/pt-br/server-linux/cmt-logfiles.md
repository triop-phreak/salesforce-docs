---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61929ed8c4d4648d681cd863c9256b2c231182e192320cc0a9dfcaaf2721c5c9
title: Arquivos de registro do Content Migration Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40e80f20e0e7057e49e2d184c4192cbd42db654c8fd6280f6ce0da2b5ee7fba5
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Arquivos de registro do Content Migration Tool do Tableau

O Content Migration Tool do Tableau gera arquivos de registro ao executar migrações. Isso pode ser útil para solucionar problemas.

**Observação:** para obter informações sobre todas as configurações do Content Migration Tool, consulte [Configurações do Content Migration Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/cmt-settings.htm).

## Content Migration Tool Local do arquivo de registro

Para localizar os arquivos de registro do Content Migration Tool de dentro do Content Migration Tool:

1. Inicie o Content Migration Tool.
2. Clique em Help e Settings:
    
    ![A opção Configurações no menu suspenso Ajuda.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-help-settings.png)
3. Na caixa de diálogo Settings , clique em Open Log Folder:
    
    ![Um cursor paira sobre o botão azul denominado “Abrir pasta de log”.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-logfile-folder.png)
    
    Uma janela é aberta com os arquivos de registro.

Se estiver trabalhando com o Suporte do Tableau e for solicitado a enviar os arquivos de registro, você deve compactar os arquivos antes de enviá-los. Para obter mais informações sobre como enviar arquivos de registro para o Tableau, consulte a [Base de dados de conhecimento do Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=pt-br).

## Quem pode fazer isso

Normalmente, as tarefas listadas acima só podem ser feitas por um usuário com acesso de administrador na máquina.