---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0128c85f60d4c982bec5ba0bc9b6054ed8d36221965b0e9c88d0c8549f327d5c
title: Autorisations d’audit à l’aide du journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7c6d996cf7cbf36263826616d5d2fc065f141e65e2091d1f8f1f7e5bf2d2e49
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Autorisations d’audit à l’aide du journal d’activité

L’audit des autorisations permet aux administrateurs système de surveiller quels utilisateurs ont modifié les contrôles d’accès au contenu Tableau.Il existe deux manières de modifier le contrôle d’accès : modifications _explicites_ (en modifiant les capacités d’autorisation sur un projet ou un élément de contenu) et modifications _effectives_ (en modifiant les rôles des utilisateurs sur le site, l’appartenance à un groupe, le déplacement de contenu, etc.).Toutes ces modifications sont enregistrées afin que les administrateurs puissent garantir le maintien de la sécurité et des contrôles d’accès.

Pour plus d’informations sur la manière dont les autorisation sont évaluées, consultez [Autorisations effectives](https://help.tableau.com/current/online/fr-fr/permission_effective.htm).

## Format du journal

Chaque action qui modifie l’accès d’un utilisateur ou d’un groupe au contenu recevra une entrée de journal.Chaque entrée de journal est structurée au format JSON, avec des clés spécifiques représentant différents éléments d’information.Une entrée de journal contient deux parties :

- Métadonnées : incluent des informations sur le moment et l’endroit où l’action s’est produite, ainsi que sur l’utilisateur qui a effectué l’action.
- Actions : contiennent des informations sur l’élément de contenu dont les autorisations ont été modifiées, les fonctionnalités qui ont été modifiées et sur quelles valeurs les fonctionnalités ont été modifiées.

**Remarque :** le journal d’activité enregistre les modifications apportées via l’interface utilisateur et l’API REST de la boîte de dialogue Autorisations.Pour plus d’informations sur les méthodes d’API, consultez [Méthodes d’autorisation](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_permissions.htm).

Les entrées du journal d’activité ne sont pas formatées et les clés ne sont pas triées dans un ordre particulier dans les journaux.Lors de l’audit des autorisations, vous pouvez combiner les données du journal d’activité avec d’autres sources de données, par exemple la [Console Administrateur](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm), pour lier les ID aux noms et faciliter l’interprétation des événements.

### Exemple

Voici un exemple d’entrée de journal indiquant qu’un groupe a été autorisé à se connecter à une source de données.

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

L’entrée de journal capture les informations essentielles concernant l’événement, notamment :

- `eventType` affiche un événement de définition d’autorisations qui a eu lieu
- `permissionType` affiche une modification explicite des autorisations
- `contentId` affiche l’ID du contenu qui a été modifié
- `authorizableType` affiche le type de contenu, dans ce cas, une source de données
- `capabilityValue` affiche la capacité qui a été modifiée
- `granteeId` affiche le bénéficiaire qui a été affecté
- `actorUserId` affiche l’ID de l’utilisateur qui a effectué la modification
- `eventTime` affiche la date et l’heure de la modification

## Événements

Les entrées du journal contiennent divers types d’événements pour les modifications d’autorisations, tels que `content_owner_change` en cas de changement de propriétaire du contenu ou `set_permissions` lorsqu’une règle d’autorisation est créée ou mise à jour.Différentes actions produisent différents événements.Pour plus d’informations sur les types d’événements, leurs attributs et le moment où ils sont enregistrés, voir [Référence des types d’événements de site dans le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm).