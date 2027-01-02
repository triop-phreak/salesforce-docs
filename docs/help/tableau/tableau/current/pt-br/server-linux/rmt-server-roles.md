---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07de49fbe25abfb9b8ec0220358643a6d9247f33e978c5a0f2166d4394a8c4f2
title: Gerenciar usuários e autenticação no Resource Monitoring Tool do Tableau (RMT)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6eed40de6e2e5a86ac88cd601f0a4a6aa83b12999b59a8e56b9616d14b89ce54
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar usuários e autenticação no Resource Monitoring Tool do Tableau (RMT)

Quando você instala o RMT, cria um usuário administrador durante a configuração. Esse usuário tem permissões para executar todas as tarefas no RMT Server. Posteriormente, você pode adicionar outros usuários e especificar quais tarefas eles podem executar relacionadas ao RMT.

## Adicionar um usuário local

Para adicionar usuários ao RMT, clique no botão Administrador menu e selecione Usuários (esta opção pode não estar disponível caso você não tenha configurado um ambiente).

Para adicionar um novo usuário em Resource Monitoring Tool:

1. No menu **Admin**, selecione Users.
2. Clique em New User.
3. Forneça um nome de usuário, senha e aplique as funções de servidor.
4. Clique em Save.

## Adicionar um usuário delegado

A partir da versão 2023.1, os usuários podem ser autenticados usando suas credenciais de conta de domínio em vez de usar uma senha separada armazenada localmente no RMT. Quando um usuário configurado para autenticação delegada entra no RMT, o RMT passa o usuário e a senha digitada para o sistema operacional (SO) do computador para verificação.

**Observação:** a partir da versão 2025.2, você pode usar a autenticação PAM para autenticação delegada. Para obter detalhes, consulte [Autenticação baseada em PAM no Resource Monitoring Tool do Tableau (RMT)](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-authentication-PAM.htm).

Para adicionar um novo usuário delegado em Resource Monitoring Tool:

1. No menu **Admin**, selecione Users.
2. Clique em New User. O padrão é um usuário local.
3. Selecione Sistema operacional (delegado).
4. Forneça um Nome de usuário.
    
    Certifique-se de digitar _apenas_ o nome de usuário. Não inclua domínios.
    
    Ao entrar no RMT, o usuário fornecerá sua senha de rede padrão e o sistema operacional verificará isso.
5. Delecione as funções de servidor que o usuário deve ter. Para obter mais detalhes sobre as funções do servidor, consulte abaixo.
6. Clique em Save.

## Alterar a autenticação do usuário

Com a versão 2023.1.0 ou posterior, você pode alterar um usuário existente de um tipo de autenticação para outro. Para alterar a autenticação de um usuário existente:

1. Clique no ícone Editar.
2. Selecione osModo de autenticação desejado:
    - Se você está mudando para o modo Sistema operacional (delegado), só precisa digitar o nome de usuário (sem domínio). O usuário fornecerá sua própria senha ao entrar. E a senha existente armazenada no RMT é excluída e não pode ser restaurada.
    - Se você está mudando para o modo RMT (Local), você precisa digitar um nome de usuário e senha. Eles são armazenados localmente pelo RMT.
3. Confirme as Funções do Servidor selecionadas para o usuário.
4. Clique em **Salvar** para salvar suas alterações.

## Funções de servidor no Resource Monitoring Tool do Tableau

O Resource Monitoring Tool do Tableau tem várias funções de servidor que você pode atribuir a um usuário para dar permissões de executar certas tarefas.

A tabela a seguir lista as funções disponíveis e o que cada função permite que o usuário faça:

| Funções de servidor | Descrição da função |
| --- | --- |
| Baixar pacotes de registro | Baixar arquivos de registro. |
| Baixar arquivos TDS | Baixar arquivos **.tds.** |
| Gerar relatórios de chargeback | Criar relatórios de chargeback. |
| Gerenciamento de servidores/ambientes | Tem permissões para atualizar todas as configurações. |
| Gerenciamento de usuários | Criar e editar usuários. |
| Gerenciamento de webhook | Gerenciar configurações de notificação do Slack. |

### Solucionar problemas de autenticação

Para obter detalhes sobre como solucionar problemas de entrada e autenticação do usuário, consulte [Solucionar problemas de autenticação de usuário](https://help.tableau.com/current/server-linux/pt-br/rmt-troubleshoot-user-signin.htm).

## Outros artigos nesta seção