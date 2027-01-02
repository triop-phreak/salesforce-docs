---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82c575ef849a4e009e7a5cc2f448b7d5d70403268b7822654901d6abe4d042e5
title: Referência do tipo de evento de site do registro de atividades
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db7e1d154bfadebc15eb7cf2c7eb15792852b8f7d0efa679c79590d83fd78b97
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Referência do tipo de evento de site do registro de atividades

Este tópico descreve os tipos e atributos de evento de site do Registro de atividades.

## Detalhes do tipo de evento

O conteúdo a seguir descreve os tipos de eventos e atributos do site no Registro de atividades.Use a lista de tipos de eventos em ordem alfabética à direita ou **ctrl/cmd-f** para ir diretamente às palavras-chave que você tem em mente.

**Observação:** os registros de data e hora dos eventos são registrados no padrão ISO 8601 UTC.

## Atributos comuns

A tabela contém atributos comuns para todos os eventos de site do Registro de atividades.Para atributos específicos de eventos, revise as tabelas de eventos individuais neste tópico.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>actorUserId</td><td>inteiro</td><td>A ID do usuário que executou a ação que iniciou o evento</td></tr><tr><td>actorUserLuid</td><td>cadeia de caracteres</td><td>A LUID do usuário que executou a ação que iniciou o evento</td></tr><tr><td>eventOutcome</td><td>cadeia de caracteres</td><td>Representa o resultado final da operação.Os possíveis valores são:<ul><li><b>sucesso:</b> a tentativa de operação foi concluída com sucesso.</li><li><b>não autorizado:</b> o usuário iniciador não estava autorizado a executar a operação.</li><li><b>client_error:</b> a operação falhou devido a uma causa atribuível ao cliente/chamador.Por exemplo, parâmetros de solicitação de API inválidos, tempo limite de conexão do cliente ou limitação.</li><li><b>internal_error:</b> a operação falhou devido a um erro interno inesperado.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>cadeia de caracteres</td><td>Fornece detalhes adicionais sobre o resultado do evento</td></tr><tr><td>eventProcessedTime</td><td>cadeia de caracteres</td><td>Carimbo de data/hora de quando o evento ficou disponível no Registro de atividade.Esse atributo se aplica a eventos gravados após a migração do Hyperforce em março de 2026.Para ver o carimbo de data/hora de quando o evento ocorreu, use o atributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>cadeia de caracteres</td><td>Carimbo de data/hora de quando o evento ocorreu</td></tr><tr><td>initiatingUserId</td><td>inteiro</td><td>ID do usuário que iniciou.Este valor geralmente é o mesmo que <code>actorUserId</code> e difere apenas para autenticação delegada, como tíquetes confiáveis ou representação.Durante a representação, é a ID do usuário administrativo que iniciou a sessão.Quando a sessão não tem usuário iniciador ou não existe sessão, <code>initiatingUserId</code> usa o valor de <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>cadeia de caracteres</td><td>LUID do usuário que iniciou.Para representação, é a LUID do usuário administrativo que iniciou a representação.Para login padrão, o valor é o mesmo que <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>cadeia de caracteres</td><td>Nome da função de licenciamento do usuário quando o evento ocorreu</td></tr><tr><td>serviceName</td><td>cadeia de caracteres</td><td>Nome do serviço que iniciou o evento, como vizportal, vizqlserver ou sitesaml.</td></tr><tr><td>siteLuid</td><td>cadeia de caracteres</td><td>LUID do site do Tableau em que ocorreu o evento</td></tr><tr><td>siteRoleId</td><td>inteiro</td><td>A ID de função de site do usuário.O valor 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = Guest, 8 = Não licenciado, 9 = Visualizador, 10 = Criador e 11 = SiteAdministratorCreator.</td></tr><tr><td>systemAdminLevel</td><td>inteiro</td><td>Indica se o usuário é um administrador de sistema.O valor 10 = Administrador de sistema e 0 = Não é um administrador de sistema.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

O evento `add_delete_user_to_group` é registrado quando um usuário é adicionado ou removido de um grupo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>groupId</td><td>inteiro</td><td>A ID do grupo</td></tr><tr><td>groupLuid</td><td>cadeia de caracteres</td><td>A LUID do grupo</td></tr><tr><td>groupOperation</td><td>cadeia de caracteres</td><td>Operação de grupo, adicione ou exclua o usuário a um grupo</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>userId</td><td>inteiro</td><td>A ID do usuário</td></tr><tr><td>userLuid</td><td>cadeia de caracteres</td><td>A LUID do usuário</td></tr></tbody></table>

## content\_owner\_change

O evento `content_owner_change` é registrado quando o proprietário do conteúdo é alterado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que o proprietário alterou</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>LUID do conteúdo que o proprietário alterou</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>Nome do conteúdo que o proprietário alterou</td></tr><tr><td>contentType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo, como fonte de dados de dados, pasta de trabalho ou exibição</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>newOwnerId</td><td>inteiro</td><td>A ID do novo proprietário do conteúdo</td></tr><tr><td>newOwnerLuid</td><td>cadeia de caracteres</td><td>A LUID do novo proprietário do conteúdo</td></tr><tr><td>oldOwnerId</td><td>inteiro</td><td>A ID do antigo proprietário do conteúdo</td></tr><tr><td>oldOwnerLuid</td><td>cadeia de caracteres</td><td>A LUID do antigo proprietário do conteúdo</td></tr></tbody></table>

## create\_delete\_group

O evento `create_delete_group` é registrado quando um grupo é criado ou excluído.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>groupDomain</td><td>cadeia de caracteres</td><td>O domínio do grupo, como local</td></tr><tr><td>groupId</td><td>inteiro</td><td>A ID do grupo</td></tr><tr><td>groupLuid</td><td>cadeia de caracteres</td><td>A LUID da cadeia de caracteres do grupo</td></tr><tr><td>groupName</td><td>cadeia de caracteres</td><td>O nome do grupo que teve as permissões alteradas</td></tr><tr><td>groupOperation</td><td>cadeia de caracteres</td><td>Operação de grupo, crie ou exclua</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr></tbody></table>

## create\_permissions

O evento `create_permissions` é registrado quando uma nova regra de permissão explícita é criada.

**Observação:** obsoleto em outubro de 2024.Use o evento [definir\_permissões](#set-permissions) em vez disso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</td></tr><tr><td>capabilityId</td><td>inteiro</td><td>A ID do recurso.Um recurso é a capacidade de executar ações no conteúdo, como visualizar, filtrar, baixar ou excluir</td></tr><tr><td>capabilityValue</td><td>cadeia de caracteres</td><td>Descrição do recurso</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do item de conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>A LUID do beneficiário</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>granteeValue</td><td>cadeia de caracteres</td><td>O valor de permissões atualizado, como 'permissão de usuário' ou 'permissão de grupo'</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr></tbody></table>

## delete\_all\_permissions

O evento `delete_all_permissions` é registrado quando todas as regras de permissão explícitas para conteúdo são excluídas, geralmente quando o conteúdo é excluído.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr></tbody></table>

## delete\_permissions

O evento `delete_permissions` é registrado quando uma regra de permissão explícita é removida de um item de conteúdo por meio da API REST.Para obter mais informações, consulte [Métodos de permissões](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_permissions.htm) na Ajuda da API REST do Tableau.

Outras maneiras de remover permissões são registradas como eventos diferentes:

- A remoção de um recurso na caixa de diálogo Permissões é registrada como um evento `set_permissions` com um `permissionType` de `unspecified`, porque todo o conjunto de permissões do beneficiário é substituído.
- A exclusão de conteúdo é registrada como `delete_all_permissions`.
- A exclusão de um usuário ou grupo é registrada como `delete_permissions_grantee`.

Para capturar todas as remoções de permissão, monitore `set_permissions`, `delete_all_permissions` e `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</td></tr><tr><td>capabilityId</td><td>inteiro</td><td>A ID do recurso.Um recurso é a capacidade de executar ações no conteúdo, como visualizar, filtrar, baixar ou excluir</td></tr><tr><td>capabilityValue</td><td>cadeia de caracteres</td><td>Descrição do recurso</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>O LUID do beneficiário.Este valor pode ser nulo se o beneficiário foi excluído recentemente ou se o serviço de pesquisa LUID está indisponível.O atributo <code>granteeId</code> está sempre presente.</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>granteeValue</td><td>cadeia de caracteres</td><td>O valor de permissões atualizado, como 'permissão de usuário' ou 'permissão de grupo'</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr></tbody></table>

## delete\_permissions\_grantee

O evento `delete_permissions_grantee` é registrado quando todas as regras de permissão explícitas para um usuário ou grupo são excluídas, geralmente quando o usuário ou grupo é excluído.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>O LUID do beneficiário.Este valor pode ser nulo se o beneficiário foi excluído recentemente ou se o serviço de pesquisa LUID está indisponível.O atributo <code>granteeId</code> está sempre presente.</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr></tbody></table>

## display\_sheet\_tabs

O evento `display_sheet_tabs` é registrado quando o valor "Exibições em guias" é atualizado em uma pasta de trabalho.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>displayTabs</td><td>booliano</td><td>Indica se as planilhas da pasta de trabalho são exibidas como guias ou não</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>workbookId</td><td>inteiro</td><td>A ID da pasta de trabalho</td></tr></tbody></table>

## move\_content

O evento `move_content` é registrado quando o conteúdo é movido, por exemplo, mover uma pasta de trabalho entre projetos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que o proprietário alterou</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>LUID do conteúdo que o proprietário alterou</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>Nome do conteúdo que o proprietário alterou</td></tr><tr><td>contentType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo, como fonte de dados de dados, pasta de trabalho ou exibição</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>newContainerLuid</td><td>cadeia de caracteres</td><td>LUID do novo contêiner</td></tr><tr><td>newContainerType</td><td>cadeia de caracteres</td><td>O novo tipo de contêiner, como um projeto</td></tr><tr><td>oldContainerLuid</td><td>cadeia de caracteres</td><td>LUID do contêiner anterior</td></tr><tr><td>oldContainerType</td><td>cadeia de caracteres</td><td>O tipo de contêiner anterior, como um projeto</td></tr></tbody></table>

## project\_lock\_unlock

O evento `project_lock_unlock` é registrado quando as permissões do projeto são bloqueadas ou desbloqueadas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>controllingProjectLuid</td><td>cadeia de caracteres</td><td>LUID do projeto que controla as permissões projeto</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>projectLuid</td><td>cadeia de caracteres</td><td>LUID do projeto</td></tr><tr><td>projectOperation</td><td>cadeia de caracteres</td><td>Operação do projeto, bloquear ou desbloquear</td></tr></tbody></table>

## set\_permissions

O evento `set_permissions` é registrado quando uma regra de permissão é criada ou atualizada para um item de conteúdo, normalmente quando você salva alterações na caixa de diálogo Permissões.A remoção de uma regra de permissão também é registrada como este evento, com um `permissionType` de `unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td><p>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</p></td></tr><tr><td>capabilityId</td><td>inteiro</td><td>A ID do recurso.Um recurso é a capacidade de realizar determinada ação em uma parte específica do conteúdo, como exibir, filtrar, baixar ou excluir.</td></tr><tr><td>capabilityValue</td><td>cadeia de caracteres</td><td>Descrição do recurso</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões definidas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do item de conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>O nome do conteúdo que teve as permissões definidas</td></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>O LUID do beneficiário.Este valor pode ser nulo se o beneficiário foi excluído recentemente ou se o serviço de pesquisa LUID está indisponível.O atributo <code>granteeId</code> está sempre presente.</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>granteeValue</td><td>cadeia de caracteres</td><td>O valor das permissões definidas, como ‘permissão de usuário’ ou ‘permissão de grupo’</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>permissionType</td><td>cadeia de caracteres</td><td>O tipo de permissão.Um valor de <code>explicit</code> significa que uma regra Permitir ou Negar foi definida.Um valor de <code>unspecified</code> significa que uma regra foi removida ou definida como herdada.</td></tr></tbody></table>

## update\_permissions

O evento `update_permissions` é registrado quando uma regra de permissão explícita é atualizada para um item de conteúdo.

**Observação:** obsoleto em outubro de 2024.Use o evento [definir\_permissões](#set-permissions) em vez disso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</td></tr><tr><td>capabilityId</td><td>inteiro</td><td>A ID do recurso.Um recurso é a capacidade de executar ações no conteúdo, como visualizar, filtrar, baixar ou excluir</td></tr><tr><td>capabilityValue</td><td>cadeia de caracteres</td><td>Descrição do recurso</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>A LUID do beneficiário</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>granteeValue</td><td>cadeia de caracteres</td><td>O valor de permissões atualizado, como 'permissão de usuário' ou 'permissão de grupo'</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>permissionType</td><td>cadeia de caracteres</td><td>O tipo de permissão, explícita ou não especificada</td></tr></tbody></table>

## update\_permissions\_template

O evento `update_permissions_template` é registrado quando um modelo de permissão para um projeto é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>authorizableType</td><td>cadeia de caracteres</td><td>O tipo de conteúdo que teve suas permissões alteradas, como projeto ou pasta de trabalho</td></tr><tr><td>capabilityId</td><td>inteiro</td><td>A ID do recurso.Um recurso é a capacidade de executar ações no conteúdo, como visualizar, filtrar, baixar ou excluir</td></tr><tr><td>capabilityValue</td><td>cadeia de caracteres</td><td>Descrição do recurso</td></tr><tr><td>contentId</td><td>inteiro</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>contentLuid</td><td>cadeia de caracteres</td><td>A LUID do conteúdo</td></tr><tr><td>contentName</td><td>cadeia de caracteres</td><td>A ID do conteúdo que teve as permissões atualizadas</td></tr><tr><td>granteeId</td><td>inteiro</td><td>A ID do beneficiário</td></tr><tr><td>granteeLuid</td><td>cadeia de caracteres</td><td>O LUID do beneficiário.Este valor pode ser nulo se o beneficiário foi excluído recentemente ou se o serviço de pesquisa LUID está indisponível.O atributo <code>granteeId</code> está sempre presente.</td></tr><tr><td>granteeType</td><td>cadeia de caracteres</td><td>O tipo de beneficiário, usuário ou grupo</td></tr><tr><td>granteeValue</td><td>cadeia de caracteres</td><td>O valor de permissões atualizado, como 'permissão de usuário' ou 'permissão de grupo'</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>permissionType</td><td>cadeia de caracteres</td><td>O tipo de permissão.Um valor de <code>explicit</code> significa que uma regra Permitir ou Negar foi definida.Um valor de <code>unspecified</code> significa que uma regra foi removida ou definida como herdada.</td></tr><tr><td>templateType</td><td>cadeia de caracteres</td><td>O tipo de modelo de permissão usado para alterar permissões, como pasta de trabalho ou fontes de dados</td></tr></tbody></table>

## user\_create\_delete

O evento `user_create_delete` é registrado quando um usuário é criado ou excluído.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>forUserName</td><td>cadeia de caracteres</td><td>O nome do usuário cuja conta foi criada, atualizada ou excluída</td></tr><tr><td>isError</td><td>booliano</td><td>Indica se o cenário de auditoria foi concluído com sucesso ou falhou com um erro</td></tr><tr><td>siteRole</td><td>cadeia de caracteres</td><td>Função do site do usuário.Determina o nível máximo de acesso que um usuário pode ter no site</td></tr><tr><td>targetUserId</td><td>inteiro</td><td>A ID do usuário cuja conta foi criada, atualizada ou excluída</td></tr><tr><td>targetUserLuid</td><td>cadeia de caracteres</td><td>A LUID do usuário cuja conta foi criada, atualizada ou excluída</td></tr><tr><td>userOperation</td><td>cadeia de caracteres</td><td>A ação executada em um usuário, seja ela criar, excluir ou alterar a função do site</td></tr></tbody></table>