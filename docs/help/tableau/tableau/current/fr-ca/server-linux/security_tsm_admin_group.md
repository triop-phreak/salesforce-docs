---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0101ab3e099bc1d9c76c73d106def1a08a9b943a02c5cc66e5ca6dc0aa11e281
title: Configurer un groupe d’administration TSM personnalisé
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14f27297de7d6c1d42ec32a2614f8b0dcc47679ba9aacfb769beb7d547ecc596
description: Configure a custom TSM administration group on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer un groupe d’administration TSM personnalisé

Cette rubrique décrit comment configurer un groupe d’administration TSM personnalisé.

Par défaut, le processus d’installation de Tableau Server crée un groupe appelé `tsmadmin`. Les utilisateurs de ce groupe sont autorisés en tant qu’administrateurs de TSM. Vous pouvez modifier ce groupe par défaut pendant l’installation. Consultez [Résultat de l’aide pour le script initialize-tsm](https://help.tableau.com/current/server-linux/fr-ca/initialize_tsm-h.htm).

Si vous avez déjà installé Tableau Server et souhaitez modifier le groupe utilisé pour l’administration TSM, suivez la procédure décrite dans ce sujet.

Vous pouvez configurer Tableau Server pour utiliser un groupe arbitraire en tant que groupe d’administration TSM personnalisé. Une fois configuré, tout utilisateur membre du groupe personnalisé sera en mesure d’administrer TSM.

## Étape 1 : Créer le nouveau groupe

Créez un nouveau groupe sur votre ordinateur. Ne modifiez pas les autorisations du groupe par défaut créées par Linux.

## Étape 2 : Configurer Tableau Server

Le nom de groupe d’administration TSM personnalisé est stocké dans la clé de configuration `tsm.authorized.groups`. Si vous souhaitez spécifier un nom de groupe (autre que `tsmadmin`), vous devrez mettre à jour la clé de configuration `tsm.authorized.groups`, puis redémarrer Tableau Server.

Utilisez la commande tsm configuration set pour définir la valeur du nom du groupe. Par exemple, pour modifier le nom du groupe administratif TSM sur `myadmingroup`, exécutez les commandes suivantes :

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Remarques**

- La configuration de la clé de configuration `tsm.authorized.groups` permet de remplacer toute valeur existante stockée sur cette clé.
- Si vous avez des utilisateurs dans le groupe `tsmadmin` existant, et que vous remplacez la clé de configuration `tsm.authorized.groups` par une nouvelle valeur, les utilisateurs du groupe `tsmadmin` existant n’auront plus d’autorisations pour TSM.
- Vous pouvez spécifier plusieurs groupes en entrant une liste de valeurs de noms de groupe séparées par des virgules.

## Étape 3 : Ajouter des utilisateurs au nouveau groupe

Une fois que vous avez fini de configurer `tsm.authorized.groups`, tout utilisateur dans le nouveau groupe que vous avez spécifié disposera de droits administratifs TSM complets sur Tableau Server.