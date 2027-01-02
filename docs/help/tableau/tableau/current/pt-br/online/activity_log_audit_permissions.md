---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2417471ccb71fe8ffaabe530bf291553a6b9ae94d77faa7b72e3532556df1e0c
title: Permissões de auditoria usando os registros de atividades
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/pt-br/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c30fc6798b9de0f8a9bd35afb1885d44921aea68e852c8c4c459936df6129e03
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Permissões de auditoria usando os registros de atividades

A auditoria de permissão permite que os administradores do sistema monitorem quais usuários modificaram os controles de acesso ao conteúdo do Tableau.Há duas maneiras de modificar o controle de acesso: alterações _explícito_ (alterando os recursos de permissão em um projeto ou item de conteúdo) e _eficazes_ (alterando as funções do site do usuário, associação ao grupo, movendo o conteúdo e assim por diante).Todas essas alterações são registradas, para que os administradores possam certificar que os controles de segurança e acesso sejam mantidos.

Para obter mais informações sobre como as regras de permissões são avaliadas, consulte [Permissões efetivas](https://help.tableau.com/current/online/pt-br/permission_effective.htm).

## Formato de registro

Cada ação que modifica o acesso do usuário ou grupo ao conteúdo receberá uma entrada de registro.Cada entrada de registro é estruturada em um formato JSON, com chaves específicas representando diferentes informações.Uma entrada de registro contém duas partes:

- Metadados: contém informações sobre quando e onde ocorreu uma ação e qual usuário executou a ação.
- Ação: contém informações sobre qual parte do conteúdo teve suas permissões alteradas, quais recursos foram alterados e para quais valores os recursos foram alterados.

**Observação:** o registro de atividades registra as alterações feitas por meio da interface do usuário da caixa de diálogo de permissões e da API REST.Para obter mais informações sobre os métodos de API, consulte [Métodos de permissões](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_permissions.htm).

As entradas do registro de atividades não são formatadas, e as chaves não são classificadas em nenhuma ordem específica nos registros.Ao auditar permissões, você pode combinar dados do Log de atividades com outras fontes de dados, como [Informações administrativas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm), para vincular IDs a nomes e facilitar a interpretação dos eventos.

### Exemplo

Veja a seguir um exemplo de entrada de registro mostrando que um grupo tinha permissão para se conectar a uma fonte de dados.

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

A entrada de registro captura informações essenciais sobre o evento, incluindo:

- `eventType` mostra que ocorreu um evento de permissões definidas
- `permissionType` mostra uma alteração explícita nas permissões
- `contentId` mostra a ID do conteúdo que foi modificado
- `authorizableType` mostra o tipo de conteúdo, neste caso, uma fonte de dados
- `capabilityValue` mostra a capacidade que foi alterada
- `granteeId` mostra o beneficiado que foi afetado
- `actorUserId` mostra a ID do usuário que fez a alteração
- `eventTime` mostra a data e a hora da alteração

## Eventos

As entradas de registro contêm vários tipos de eventos para alterações de permissões, como `content_owner_change` quando o proprietário do conteúdo muda ou `set_permissions` quando uma permissão é criada ou atualizada.Diferentes ações produzem diferentes eventos.Para obter mais informações sobre tipos de evento, atributos e quando são registrados, consulte [Referência do tipo de evento de site do registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_schema.htm).