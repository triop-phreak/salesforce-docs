---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 967daf9db3bff95226a939ca90018af7d1f3fec2af8e9524b076ab411df19c68
title: Criar um grupo local
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80ab139827dbc6ff00211f14913c17f864ceaba807525b066cf2f99806cfe05f
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Pular para o conteúdo principal](#main-content)

# Criar um grupo local

Os grupos locais são criados usando o sistema interno de gerenciamento de usuários do Tableau Server. Depois de criar um grupo, você pode adicionar e remover usuários, bem como definir uma função mínima do site para conceder aos usuários do grupo quando eles fizerem logon.

1. Em um site, clique em **Grupos** e, em seguida, clique em Grupo local.
    
    ![Caixa de diálogo para criar um novo grupo local ou do Active Directory.](/tableau/current/pt-br/server-linux/pt-br/Img/grantrole_atgroup.png)
2. Digite um nome para o grupo.
3. Para definir uma função mínima do site para o grupo, selecione Conceder função do site no logon e selecione uma função mínima do site na lista suspensa.
    
    ![Formulário de criação Novo grupo local.](/tableau/current/pt-br/server-linux/pt-br/Img/grant_localgroup.png)
4. Clique em Criar.

## Associação dinâmica a grupos usando asserções

A partir do Tableau Server 2024.2, se você tiver a autenticação SAML configurada ou usar aplicativos conectados do Tableau para incorporar fluxos de trabalho, poderá controlar dinamicamente a associação ao grupo por meio de asserções. Quando configurado, em tempo de execução durante a autenticação do usuário, o Tableau recebe a declaração e avalia a associação em grupos e, portanto, o conteúdo cujas permissões dependem desses grupos. Os usuários são atribuídos ao grupo com base na asserção, e a associação só será válida enquanto os usuários estiverem conectados.

O processo para controlar dinamicamente a associação ao grupo por meio de asserções requer 1) habilitar a configuração e 2) garantir que as reivindicações de associação ao grupo sejam incluídas nas asserções.

**Observação:** usuários adicionados dinamicamente por meio de asserções não aparecem como usuários no Tableau Server.

### Etapa 1: ativar a configuração

Esse recurso tem duas configurações, uma configuração em todo o servidor e uma configuração em nível de site. A configuração em nível de site só poderá ser ativada se a configuração em todo o servidor tiver sido habilitada primeiro. Considere ativar a configuração no nível do site se você tiver o SAML do site ou aplicativos conectados configurados.

Por motivos de segurança, a associação ao grupo só será validada em um fluxo de trabalho de autenticação se a configuração estiver ativada.

1. Entre no Tableau Servidor e navegue para a página Configurações.
    
    **Observação:** para um servidor de vários sites, navegue até a página Configurações em todos os sites.
2. No título Asserções para associação de grupo, selecione a caixa de seleção Permitir asserções de grupo para permitir a associação ao grupo por meio de asserções SAML ou JWT.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/abac_assertions_setting_server.png)
3. (Opcional) Se você tiver SAML de site ou aplicativos conectados configurados no nível do site, faça o seguinte:
    
    1. Navegue até o site, acesse a página Configurações e, em seguida, no título Asserções para associação ao grupo, marque a caixa de seleção Permitir asserções de grupo para habilitar a associação ao grupo por meio de asserções SAML ou JWT.
    2. Marque a caixa de seleção do tipo de asserção aplicável para habilitar.

Para obter mais informações sobre as configurações, consulte um dos seguintes tópicos:

- [Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server-linux/pt-br/maintenance_set.htm)
- Nível do site - [Referência de configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm)

### Etapa 2: garantir que as reivindicações de associação ao grupo sejam incluídas na declaração

Duas declarações de associação de grupo personalizadas devem ser incluídas na respectiva declaração SAML, OIDC ou JWT para especificar a associação de grupo. As duas reivindicações de associação de grupo personalizada são:

- Grupo: `https://tableau.com/groups`
- Nomes de grupos: esses nomes devem corresponder aos nomes dos grupos locais em Tableau Server exatamente.

Para obter exemplos de afirmações, consulte uma das seguintes seções:

- [Associação dinâmica a grupos usando asserções SAML](https://help.tableau.com/current/server-linux/pt-br/saml_requ.htm#assertions)
- Aplicativos conectados – confiança direta: [JWTs de exemplo](https://help.tableau.com/current/server-linux/pt-br/connected_apps_direct.htm#example)