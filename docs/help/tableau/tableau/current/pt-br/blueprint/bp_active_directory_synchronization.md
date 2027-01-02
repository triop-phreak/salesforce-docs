---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9390312dbc40185722393cb2a5c3f18ed9654205e44e5f7f989be0cc8e17c6fb
title: Provisionamento de usuários e sincronização de grupos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdc6209acf7bba81ad419549d80f3d8f535131ed08860801d64f4174f9cbc570
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Pular para o conteúdo principal](#main-content)

# Provisionamento de usuários e sincronização de grupos

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Se você usar a autenticação do Active Directory, sincronize todos os grupos do Active Directory regularmente usando a guia Geral da página Configurações do servidor. Se você executar o Tableau Server no Linux, a comunicação de diretório externo será configurada e gerenciada com um armazenamento de identidades LDAP. No contexto da sincronização de usuários e grupos, o Tableau Server configurado com o armazenamento de identidades LDAP é equivalente ao Active Directory. Os recursos de sincronização do Active Directory no Tableau Server funcionam perfeitamente com soluções de diretório LDAP configuradas corretamente ([Windows](https://help.tableau.com/current/server/pt-br/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/groups_globalsync.htm)).

## Tableau Cloud

Automatize a adição ou a remoção de usuários do Tableau Cloud ou de membros de grupos usando seu provedor de identidade (IdP). O gerenciamento de usuários do IdP do Tableau Cloud usa o padrão do Sistema de gerenciamento de usuários entre domínios (SCIM), que é aberto e automatiza a troca de informações de identidade de usuário. O SCIM suporta atualmente os IdPs Okta e OneLogin. Para obter mais informações, consulte [Automatizar o provisionamento de usuários e a sincronização de grupos por meio de um provedor de identidade externo](https://help.tableau.com/current/online/pt-br/scim_config_online.htm).