---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a3dc0984dfe186d2a0540ce94f04dedd91d50716a813887a95ea97b8cf2773
title: Configurer un groupe d’administration TSM personnalisé
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server/fr-fr/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf310a705261b483faec1b06f5edcc1e8f197f82f9d70e1c6e848b2d7e444adf
description: Configure a custom TSM administration group on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer un groupe d’administration TSM personnalisé

Cette rubrique décrit comment configurer un groupe d’administration TSM personnalisé.

Par défaut, le compte utilisateur utilisé pour l’administration TSM doit être membre du groupe Administrateurs sur l’ordinateur exécutant Tableau Server. Dans certaines entreprises, la politique de sécurité exige une séparation entre les rôles administratifs. Dans ces scénarios, la configuration d’administration TSM par défaut n’est pas autorisée.

Vous pouvez configurer Tableau Server pour utiliser un groupe arbitraire en tant que groupe d’administration TSM personnalisé. Une fois configuré, tout utilisateur membre du groupe personnalisé sera en mesure d’administrer TSM.

Les utilisateurs du groupe par défaut des administrateurs Windows auront toujours un accès complet à TSM.

## Étape 1 : Créer le nouveau groupe

Vous pouvez créer un groupe Windows local ou un groupe dans Active Directory. Nous vous recommandons de créer un groupe avec des paramètres par défaut. N’appliquez pas ou ne supprimez pas les autorisations du groupe par défaut créé par Windows.

**Remarque** : le nom du groupe TSM par défaut est `tsmadmin`. Si vous créez le groupe Windows avec le nom `tsmadmin`, aucune autre configuration n’est requise sur Tableau Server.

## Étape 2 : Configurer Tableau Server

Le nom de groupe d’administration TSM personnalisé est stocké dans la clé de configuration `tsm.authorized.groups`. Si vous souhaitez spécifier un nom de groupe (autre que `tsmadmin`), vous devrez mettre à jour la clé de configuration `tsm.authorized.groups`, puis redémarrer Tableau Server.

Utilisez la commande tsm configuration set pour définir la valeur du nom du groupe. Par exemple, pour modifier le nom du groupe administratif TSM sur `myadmingroup`, exécutez les commandes suivantes :

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Remarques**

- La configuration de la clé de configuration `tsm.authorized.groups` permet de remplacer toute valeur existante stockée sur cette clé.
- Vous pouvez spécifier plusieurs groupes en entrant une liste de noms de groupe séparés par des virgules.

## Étape 3 : Ajouter des utilisateurs au nouveau groupe

Une fois que vous avez fini de configurer `tsm.authorized.groups`, tout utilisateur dans le nouveau groupe que vous avez spécifié disposera de droits administratifs TSM complets sur Tableau Server.