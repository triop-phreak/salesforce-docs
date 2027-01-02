---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f08e05b018e4b86404837a036ebdd99b48186f7f9fea7fc1bb0dcf01565d31b
title: Limpar senhas de conexão de dados salvas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee12c365df8b800f1ef473f8530a897f68027deac03020459af175a63701aa7b
description: Clear saved data connection passwords for all Tableau Server users.
---
[Pular para o conteúdo principal](#main-content)

# Limpar senhas de conexão de dados salvas

Como administradorde servidor, se você permitir que os usuários salvem senhas das fontes de dados, os usuários do servidor podem salvar senhas das fontes de dados em diversas visitas e navegadores, para que as credenciais não sejam solicitadas cada vez que se conectarem a uma delas.

Você pode redefinir as senhas de fontes de dados para todos os usuários do Tableau Server. Isso os obrigará a entrar nas fontes de dados na próxima vez em que visitarem uma exibição que exija autenticação do banco de dados. Os usuários do servidor também podem limpar suas senhas de conexão de dados salvas individualmente usando a página [Preferências do usuário](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm).

### Para limpar senhas de conexões de dados salvas de todos os usuários do servidor:

1. Em um servidor de site único, clique em Configurações > Geral. Em um servidor de vários sites, clique em Gerenciar todos os sites e clique em Configurações > Geral.
    
    ![Guia Geral da página de configurações do site do Tableau.](/tableau/next/pt-br/server-linux/pt-br/Img/maintenance1a.png)
2. Em Credenciais Salvas, clique em Limpar todas as credenciais salvas.
    
    ![Configurações de credenciais salvas com o botão para limpar todas as credenciais salvas destacado.](/tableau/next/pt-br/server-linux/pt-br/Img/maintenance5.png)