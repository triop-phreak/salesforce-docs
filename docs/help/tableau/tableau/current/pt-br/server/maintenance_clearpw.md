---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b45f981a7fcce6fe04aa057f2d76680998214d184cde1d6ab09be8f5008a896
title: Limpar senhas de conexão de dados salvas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/pt-br/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 803e1ea83c70c49646d27659e6ba309ed233824a8d3915ec80378fd2df09989d
description: Clear saved data connection passwords for all Tableau Server users.
---
[Pular para o conteúdo principal](#main-content)

# Limpar senhas de conexão de dados salvas

Como administradorde servidor, se você permitir que os usuários salvem senhas das fontes de dados, os usuários do servidor podem salvar senhas das fontes de dados em diversas visitas e navegadores, para que as credenciais não sejam solicitadas cada vez que se conectarem a uma delas.

Você pode redefinir as senhas de fontes de dados para todos os usuários do Tableau Server. Isso os obrigará a entrar nas fontes de dados na próxima vez em que visitarem uma exibição que exija autenticação do banco de dados. Os usuários do servidor também podem limpar suas senhas de conexão de dados salvas individualmente usando a página [Preferências do usuário](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm).

### Para limpar senhas de conexões de dados salvas de todos os usuários do servidor:

1. Em um servidor de site único, clique em Configurações > Geral. Em um servidor de vários sites, clique em Gerenciar todos os sites e clique em Configurações > Geral.
    
    ![Guia Geral da página de configurações do site do Tableau.](/tableau/current/pt-br/server/pt-br/Img/maintenance1a.png)
2. Em Credenciais Salvas, clique em Limpar todas as credenciais salvas.
    
    ![Configurações de credenciais salvas com o botão para limpar todas as credenciais salvas destacado.](/tableau/current/pt-br/server/pt-br/Img/maintenance5.png)