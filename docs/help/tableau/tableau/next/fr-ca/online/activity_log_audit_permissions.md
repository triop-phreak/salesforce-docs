---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 720522f8738adc44c17640eb84761cf61d3ddf6493788c62601691268fe5626a
title: Autorisations d’audit à l’aide des fichiers journaux d’activité
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df2de3c8f387f96d700f46c96c64679616dbf7b751e7b57ebd5e1c342f137b08
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Autorisations d’audit à l’aide des fichiers journaux d’activité

La vérification des autorisations permet aux administrateurs système de surveiller quels utilisateurs ont modifié les contrôles d’accès au contenu Tableau. Il existe deux manières de modifier le contrôle d’accès : modifications _explicites_ (en modifiant les capacités d’autorisation sur un projet ou un élément de contenu) et modifications _efficaces_ (en modifiant les rôles des utilisateurs sur le site, l’appartenance à un groupe, le déplacement de contenu, etc.). Toutes ces modifications sont enregistrées, afin que les administrateurs puissent certifier que la sécurité et les contrôles d’accès sont maintenus.

Pour plus d’informations sur la manière d’évaluer les règles d’autorisation, consultez la section [Autorisations effectives](https://help.tableau.com/v0.0/online/fr-ca/permission_effective.htm).

## Mise en forme du fichier journal

Chaque action qui modifie l’accès d’un utilisateur ou d’un groupe au contenu recevra une entrée de journal. Chaque entrée du fichier journal est structurée au format JSON, avec des clés spécifiques représentant plusieurs informations. Une entrée de journal contient deux parties :

- Métadonnées : contiennent des informations sur le moment et l’endroit où une action s’est produite et sur l’utilisateur qui a effectué l’action.
- Action : contient des informations sur l’élément de contenu dont les autorisations ont été modifiées, les capacités qui ont été modifiées et sur les valeurs auxquelles les capacités ont été modifiées.

**Remarque :** le journal d’activité enregistre les modifications apportées via l’interface utilisateur de la boîte de dialogue des autorisations et l’API REST. Pour plus d’informations sur les méthodes API, consultez la section [Méthodes d’autorisations](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_permissions.htm).

Les entrées du journal d’activité ne sont pas formatées et les clés ne sont pas triées dans un ordre particulier dans les journaux. Lors de la vérification des autorisations, vous pouvez combiner les données du journal d’activité avec d’autres sources de données, tel que [Admin Insights](https://help.tableau.com/v0.0/online/fr-ca/adminview_insights.htm), pour lier les identifiants aux noms et faciliter l’interprétation des événements.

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

- `eventType` montre qu’un événement de définition des autorisations s’est produit
- `permissionType` montre une modification explicite des autorisations
- `contentId` affiche l’ID du contenu qui a été modifié
- `authorizableType` affiche le type de contenu, dans ce cas, une source de données
- `capabilityValue` affiche la capacité qui a été modifiée
- `granteeId` montre le bénéficiaire qui a été affecté
- `actorUserId` montre l’identifiant de l’utilisateur qui a effectué la modification
- `eventTime` affiche la date et l’heure du changement

## Événements

Les entrées de journal contiennent divers types d’événements pour les modifications d’autorisations, comme `content_owner_change` lorsque le propriétaire de contenu change ou `set_permissions` lorsqu’une règle d’autorisation est créée ou mise à jour. Différentes actions produisent différents événements. Pour plus d’informations sur les types d’événements, les attributs et quand ils sont enregistrés, consultez [Référence du type d’événement de site du journal d’activité](https://help.tableau.com/v0.0/online/fr-ca/activity_log_schema.htm).