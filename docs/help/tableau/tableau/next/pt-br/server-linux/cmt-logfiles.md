---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 942e1db77e9fd6e60793e474d7caa4985a2b8fc4445800b8543ced1698e32490
title: Arquivos de registro do Content Migration Tool do Tableau
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75e7219136cde91921333ad21f6d1f820ec4408bdc0a984669e71f336b432fb7
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Arquivos de registro do Content Migration Tool do Tableau

O Content Migration Tool do Tableau gera arquivos de registro ao executar migrações. Isso pode ser útil para solucionar problemas.

**Observação:** para obter informações sobre todas as configurações do Content Migration Tool, consulte [Configurações do Content Migration Tool do Tableau](https://help.tableau.com/v0.0/server-linux/pt-br/cmt-settings.htm).

## Content Migration Tool Local do arquivo de registro

Para localizar os arquivos de registro do Content Migration Tool de dentro do Content Migration Tool:

1. Inicie o Content Migration Tool.
2. Clique em Help e Settings:
    
    ![A opção Configurações no menu suspenso Ajuda.](/tableau/next/pt-br/server-linux/pt-br/Img/cmt-help-settings.png)
3. Na caixa de diálogo Settings , clique em Open Log Folder:
    
    ![Um cursor paira sobre o botão azul denominado “Abrir pasta de log”.](/tableau/next/pt-br/server-linux/pt-br/Img/cmt-logfile-folder.png)
    
    Uma janela é aberta com os arquivos de registro.

Se estiver trabalhando com o Suporte do Tableau e for solicitado a enviar os arquivos de registro, você deve compactar os arquivos antes de enviá-los. Para obter mais informações sobre como enviar arquivos de registro para o Tableau, consulte a [Base de dados de conhecimento do Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=pt-br).

## Quem pode fazer isso

Normalmente, as tarefas listadas acima só podem ser feitas por um usuário com acesso de administrador na máquina.