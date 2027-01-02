---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3285eb0dcb8ed24bd138184a421bc2fc98b51e99922d9f0c18a3c0f8391b7dac
title: Adicionar uma conta de administrador
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/startup.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7836f308bf53eb007a58e76323e9b71361eb301e8ac5c6be2a9ac36ba2ee605d
description: Add the initial administrator account to activate Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar uma conta de administrador

A etapa final na ativação do Tableau Server é adicionar a conta inicial de administrador. O administrador terá acesso completo ao servidor, incluindo a capacidade de gerenciar usuários, grupos e projetos.

O servidor deve estar em execução ao criar o usuário administrativo inicial.

Se tiver configurado o repositório de identidades do Tableau Server para usar o LDAP ou Active Directory, o usuário administrativo inicial especificado deverá ser uma conta no diretório. O usuário administrativo inicial é geralmente diferente da conta do usuário no computador do Tableau Server usado para executar `tsm`.

No entanto, estas contas podem ser as mesmas configuradas para o repositório de identidades do Tableau Server para usar o Active Directory, e o usuário administrativo inicial é um membro do Administrador local grupo no computador do Tableau Server.

## Pré-requisitos

Antes de continuar com os procedimentos nesse tópico, conclua pré-requisitos a seguir, como descrito em [Instalação e configuração do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/install_config_top.htm):

- [Instalar o TSM](https://help.tableau.com/v0.0/server/pt-br/setup.htm)
- [Ativar e registrar o Tableau Server](https://help.tableau.com/v0.0/server/pt-br/activate.htm)
- [Configurar as definições do nó inicial](https://help.tableau.com/v0.0/server/pt-br/config_general.htm)

Ao concluir a inicialização do Tableau Server, o programa de instalação exibirá uma página para criar o administrador do Tableau Server.

- Se tiver configurado um armazenamento de identidades local, especifique um nome e senha que deseja usar.
- Caso tenha configurado um repositório de identidades do LDAP ou do Active Directory durante a instalação, será preciso especificar uma conta de usuário membro do diretório.
- O valor de `username` não pode incluir uma arroba (@), a menos que o sufixo do nome de usuário corresponda ao domínio primário do Tableau Server. Por exemplo, se o Tableau Server se conectar ao domínio "myco.com", o nome de usuário "user@example.com@myco.com" não pode ser usado.

Se a instalação for remota, é necessário fazer logon no TSM do computador físico onde o Tableau Server está sendo instalado, ou é possível acessar remotamente o computador e executar o comando [initialuser](https://help.tableau.com/v0.0/server/pt-br/tabcmd_cmd.htm#initialu) do tabcmd de um shell.

Crie a conta administrativa inicial do Tableau Server.

- Se tiver configurado um armazenamento de identidades local, especifique um nome e senha que deseja usar.
- Caso tenha configurado um repositório de identidades do LDAP ou do Active Directory durante a instalação, será preciso especificar uma conta de usuário membro do diretório.
- O valor de `username` não pode incluir uma arroba (@), a menos que o sufixo do nome de usuário corresponda ao domínio primário do Tableau Server. Por exemplo, se o Tableau Server se conectar ao domínio "myco.com", o nome de usuário "user@example.com@myco.com" não pode ser usado.

Para criar o usuário inicial, execute o comando `tabcmd` a seguir:

`tabcmd initialuser --server http://localhost --username "<new-admin-username>"`

Por exemplo:

`tabcmd initialuser --server http://localhost --username "tableau-admin"`

Se você estiver executando o protocolo HTTP em uma porta diferente da 80, especifique a porta após o nome do host, por exemplo: `--server http://localhost:8080`.

Depois de executar o comando, o shell solicitará uma senha administrativa.

## Próximas etapas

Após criar a conta de administrador do Tableau Server, continue a instalação trabalhando por meio dos tópicos de configuração nas [Tarefas pós-instalação](https://help.tableau.com/v0.0/server/pt-br/config_post_install.htm).