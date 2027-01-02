---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c74a60bb47fe3c2a5c58a829bb7365c70648db5987fa1d544b84136f8150ce1
title: Criar um grupo e adicionar usuários a ele
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e0bff52fce7047c997ae175a55494e74495bd5cffadbb37ee747571952f7d34
description: Create a group and add users to it on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Criar um grupo e adicionar usuários a ele

Você pode organizar os usuários no Tableau Cloud em grupos para facilitar o gerenciamento de vários usuários. Os grupos também podem ser usados por usuários (como administradores de sites, proprietários de projetos e proprietários de conteúdo) para aplicar regras de permissão ao conteúdo do Tableau.

Os usuários podem pertencer a vários grupos.

## Criar um grupo

1. Em um site, clique em **Grupos** e, em seguida, clique em Novo grupo.
2. Digite um nome para o grupo.
    
    ![Formulário Novo grupo com opções para nome do grupo, acesso sob demanda e usuários licenciados.](/tableau/current/pt-br/online/pt-br/Img/online_new_group.png)
3. Como opção, execute um ou ambos os seguintes procedimentos:
    
    1. Se o seu site estiver licenciado com o modelo baseado em uso [Análise inserida](https://help.tableau.com/current/online/pt-br/license_product_keys.htm#embedding), selecione a caixa de seleção Permitir acesso sob demanda para ativar o recurso de acesso sob demanda e inserir fluxos de trabalho.
        
        Para obter mais informações, consulte um dos seguintes: [Acesso sob demanda usando aplicativos conectados com confiança direta](https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm#ondemand) ou [Acesso sob demanda usando aplicativos conectados com confiança OAuth 2.0](https://help.tableau.com/current/online/pt-br/connected_apps_eas.htm#ondemand).
    2. Selecione Conceder função ao entrar e selecione uma função mínima do site para o grupo. Para obter mais informações, consulte [Atribuição de licença no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm).
4. Clique em Criar.

**Observação:** cada usuário (excluindo usuários com acesso sob demanda) adicionado a um site do Tableau Cloud torna-se automaticamente membro do grupo Todos os usuários. Por padrão, o grupo Todos os usuários existe em todos os sites. Você não pode excluir este grupo, mas pode definir permissões para ele.

## Adicionar usuários a um grupo (página Usuários)

- Em um site, clique em Usuários.
- Selecione os usuários que você deseja adicionar ao grupo e depois selecione Ações > Associação a grupos.
    
    ![Uma lista de usuários com nomes de exibição, dois dos quais são selecionados para fazer parte de uma ação de grupo.](/tableau/current/pt-br/online/pt-br/Img/users7.png)
- Selecione os grupos e clique em Salvar.

## Adicionar usuários a um grupo (página Grupos)

- Em um esquerda do painel clique em **Grupos** e, em seguida, clique no nome do grupo.
- Na página do grupo, clique em **Adicionar usuários**.
    
    ![Página do grupo mostrando o botão Adicionar usuários.](/tableau/current/pt-br/online/pt-br/Img/groups_addusers.png)
- Selecione os usuários a serem adicionados e, em seguida, clique em **Adicionar usuários**.

![Tela Adicionar usuários com uma caixa de seleção antes de cada nome de usuário.](/tableau/current/pt-br/online/pt-br/Img/groups_addusers2.png)

## Associação dinâmica a grupos usando asserções

A partir de junho de 2024 (Tableau 2024.2), se você tiver a autenticação OIDC ou SAML configurada ou usar aplicativos conectados do Tableau ou tokens de acesso unificado (UATs) para incorporar fluxos de trabalho, poderá controlar dinamicamente a associação de grupos por meio de asserções. Quando configurado, em tempo de execução durante a autenticação do usuário, o Tableau recebe a declaração e avalia a associação em grupos e, portanto, o conteúdo cujas permissões dependem desses grupos. Os usuários são atribuídos ao grupo com base na asserção, e a associação só será válida enquanto os usuários estiverem conectados.

O processo para controlar dinamicamente a associação ao grupo por meio de asserções requer 1) habilitar a configuração e 2) garantir que as reivindicações de associação ao grupo sejam incluídas nas asserções.

**Observação:** usuários adicionados dinamicamente por meio de asserções não aparecem como usuários no Tableau Cloud.

### Etapa 1: ativar a configuração

Por motivos de segurança, a associação ao grupo só será validada em um fluxo de trabalho de autenticação se a configuração do site estiver ativada.

1. Entre no Tableau Cloud e acesse Configurações > Geral.
2. No título Asserções para associação de grupo, selecione a caixa de seleção Permitir asserções de grupo para permitir a associação ao grupo por meio de asserções SAML, SAML, OIDC ou JWT.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/abac_assertions_setting_cloud.png)
3. Em seguida, marque a caixa de seleção do tipo de asserção aplicável para habilitar.

Para obter informações sobre configurações do site, consulte [Asserções para associações em grupo](https://help.tableau.com/current/online/pt-br/sites_add.htm#assertions).

### Etapa 2: garantir que as reivindicações de associação ao grupo sejam incluídas na declaração

Duas declarações de associação de grupo personalizados devem ser incluídas na respectiva asserção OIDC, SAML ou JWT (usando aplicativos conectados do Tableau ou tokens de acesso unificados) para especificar a associação de grupo. As duas reivindicações de associação de grupo personalizada são:

- Grupo: `https://tableau.com/groups`
- Nomes de grupos. Esses nomes devem corresponder exatamente aos nomes dos grupos locais em Tableau Cloud.

**Observação:** conjuntos de grupos não podem ser declarados.

Para obter exemplos de afirmações, consulte uma das seguintes seções:

- [Associação de grupo dinâmica em declarações OIDC](https://help.tableau.com/current/online/pt-br/openid_auth.htm#assertions)
- [Associação dinâmica a grupos usando asserções SAML](https://help.tableau.com/current/online/pt-br/saml_online_requ.htm#assertions)
- Aplicativos conectados – confiança direta: [JWTs de exemplo](https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm#example)
- Aplicativos conectados – confiança OAuth 2.0: [Etapa 1: antes de começar](https://help.tableau.com/current/online/pt-br/connected_apps_eas.htm#jwt)