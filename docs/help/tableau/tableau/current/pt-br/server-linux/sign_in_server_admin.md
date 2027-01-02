---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8773348ab2aa7494f1d3fb1e0179012c01db80f50a33a67e5e7c9a0fc4a7efc
title: Fazer logon na área de administração do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 919c93435d768a5f04bba4bc44a5fa39fcd4bc1f06d32382acc5fcd5d3056664
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Pular para o conteúdo principal](#main-content)

# Fazer logon na área de administração do Tableau Server

Como um administrador de servidor no Tableau Server, você pode acessar configurações de administração para configurar sites, usuários, projetos e executar outras tarefas relacionadas ao conteúdo.

Se desejar alterar configurações do servidor como processador, armazenamento em cache, autenticação, implantação distribuída e outras configurações relacionadas, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).

Se você usa o Tableau Desktop e quer entrar no Tableau Server para publicar ou acessar conteúdo e fontes de dados, consulte [Entrar no Tableau Server do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm).

Como fazer logon nas páginas de administração do Tableau Server:

1. Abra o seu navegador e insira a URL do servidor.Aqui estão alguns exemplos de como a URL pode ser:
    
    `http://localhost/` (se estiver trabalhando diretamente no computador do servidor)
    
    `http://MarketingServer/` (se você souber o nome do servidor)
    
    `http://10.0.0.2/` (se você souber o endereço IP do servidor)
    
    Se o servidor _não_ estiver usando a porta 80, é necessário incluir o número da porta na URL como nesses exemplos:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... em que `8000` ou `8080` ou `8888` é a porta que você configurou.
    
    O Tableau Server exibe uma das seguintes páginas, dependendo se [pools de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm) estão configurados:
    
    - Quando nenhum pool de identidades estiver configurado, uma página onde você pode inserir um nome de usuário e senha.
        
        ![Tela de logon do Tableau com campos para nome de usuário e senha.](/tableau/current/pt-br/server-linux/pt-br/Img/idpools_no_landing_page.png)
    
    - Quando os pools de identidades são configurados, a página de destino do Tableau Server com opções de entrada primária (pool inicial \[TSM configurado\]) e secundária (pools de identidades).
        
        ![A página inicial de logon do Tableau com opções separadas para contratados gerais e consultores fazerem logon.](/tableau/current/pt-br/server-linux/pt-br/Img/idpools_landing_page.png)
2. Insira as credenciais para o administrador de servidor criado ao terminar a instalação do Tableau Server.
    
    Você é então levado para a página principal do site Padrão e está pronto para criar usuários e sites, e para gerenciar conteúdo.

## Redefinir a conta e senha do administrador do servidor

Se você perdeu a senha da conta inicial de administrador do servidor, execute os seguintes comandos:

1. [tsm reset](https://help.tableau.com/current/server-linux/pt-br/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Consulte [initialuser](https://help.tableau.com/current/server-linux/pt-br/tabcmd_cmd.htm#initialu).

## Outros artigos nesta seção