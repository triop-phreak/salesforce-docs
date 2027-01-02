---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7059b673262c58867894a380e131424b7b16ee5b9c0aa58678820e84084dbf5c
title: Obtenir une licence Gestion des données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fcef7f503f8f31f175e1a4c7c4a72b7eb234790186bc318f3ebe0fdc6555740
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Obtenir une licence Gestion des données

**Important :** À compter du 16 septembre 2024, la fonctionnalité de gestion des données ne sera plus vendu en tant qu’option complémentaire indépendante. Les fonctionnalités de Gestion des données sont disponibles uniquement si vous avez déjà acheté Gestion des données ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Gestion des données comprend Tableau Catalog, Tableau Prep Conductor, les connexions virtuelles et les stratégies de données. Il est inclus dans les versions suivantes :

- **Tableau Server :** Enterprise, Server+
- **Tableau Cloud :** Enterprise, Cloud+, Tableau+ Bundle

Communiquez avec votre gestionnaire de compte (ou rendez-vous sur la page de [tarification](https://www.tableau.com/fr-ca/pricing/teams-orgs) de Tableau) pour plus d’informations.

Vous ne pouvez activer Gestion des données que sur un déploiement sous licence de Tableau Server. Un déploiement comprend une installation Tableau Server de production sous licence et des installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’information sur le déploiement, consultez la [Documentation du CLUF](http://www.tableau.com/legal/Documentation).

## Tableau Prep Conductor

Lorsque vous achetez des licences Enterprise ou Server+, vous devez activer Prep Conductor sur Tableau Server. Pour plus d’information, consultez [Activer et configurer Tableau Prep Conductor sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_config_server_overview.htm).

- Lorsque Gestion des données est actif et activé, vous pouvez planifier des flux dans Tableau Server ou Tableau Cloud et les surveiller.
- Lorsque le module Gestion des données est supprimé ou désactivé, ou si la licence du module Gestion des données expire, la possibilité de planifier des flux est désactivée.
- Si votre licence Tableau Server ou Tableau Cloud est toujours active et valide, vous pouvez télécharger les flux à l’aide de l’API REST de Tableau Server. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Après avoir acheté des licences Enterprise ou Server+, vous devez activer Catalog sur Tableau Server. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_enable.htm).

Lorsque Gestion des données est actif et activé, vous pouvez utiliser Tableau Catalog pour découvrir les données, gérer les ressources de données, effectuer une analyse d’impact et tracer le lignage des données utilisées dans le contenu de Tableau.

Lorsque Gestion des données est supprimé, désactivé ou que sa licence a expiré, l’information reste sur le serveur. Les informations spécifiques à Tableau Catalog ne sont alors accessibles qu’à l’aide de l’API de métadonnées Tableau. Elles n’apparaissent plus dans le produit. Les interfaces de programmation d’application (API) d’écriture pour toutes les nouvelles informations de Tableau Catalog (par exemple, les descriptions des tables, les avertissements sur la qualité des données, les descriptions des colonnes) sont désactivées. Vous pouvez toujours lire les informations à l’aide de l’API de métadonnées, mais les autorisations sur les tables et les bases de données ne peuvent pas être gérées explicitement dans le produit. Pour plus d’information, consultez [API de métadonnées](https://help.tableau.com/current/api/metadata_api/fr-ca/index.html).

## Connexions virtuelles et stratégies de données

Lorsque vous achetez des licences Enterprise ou Server+, les connexions virtuelles et les stratégies de données sont activées automatiquement sur Tableau Server.

- Quand Gestion des données est actif et activé, vous pouvez utiliser des connexions virtuelles pour créer des ressources partageables qui fournissent un point d’accès central aux données. Vous pouvez également créer des stratégies de données qui vous permettent de filtrer les données des utilisateurs à l’aide d’une sécurité centralisée au niveau des lignes.
- Lorsque Gestion des données est supprimé, désactivé ou que sa licence a expiré, l’information reste sur le serveur mais n’est pas accessible.
- Lorsque Gestion des données est réactivé, l’information est restaurée sur le serveur et devient accessible.

## Fonctionnement des licences Gestion des données

Un déploiement de Tableau Server peut être basé sur les utilisateurs ou sur les cœurs, selon la licence que vous achetez.

### Licences basées sur les utilisateurs

Une métrique de licence basée sur les utilisateurs vous permet de déployer Tableau Server sur un ordinateur unique ou sur plusieurs ordinateurs d’un groupement. Chaque utilisateur qui accède à Tableau Server doit disposer d’une licence. Les administrateurs ajoutent des utilisateurs et gèrent leurs licences. La première clé produit Creator ou Explorer que vous ajoutez à Tableau Server active Tableau Server et sera utilisée par un administrateur de serveur.

La clé produit du Gestion des données permet d’activer les fonctionnalités incluses au niveau du déploiement et ces fonctionnalités sont sous licence pour tous les utilisateurs qui sont déjà sous licence pour Tableau Server.

### Licences basées sur les cœurs

Une métrique de licence basée sur les cœurs n’impose aucune contrainte quant au nombre de comptes utilisateur dans Tableau Server. Au lieu de cela, la licence spécifie le nombre maximum de cœurs d’ordinateur sur lesquels vous pouvez exécuter Tableau Server.

**Remarque :** Lorsque vous achetez et utilisez des licences basées sur les cœurs, vous devez appliquer à la fois la clé produit Gestion des données et la clé produit Resource Core à votre déploiement Tableau. La première clé permet d’exécuter les flux sur Tableau Server par le biais de Tableau Prep Conductor et la seconde clé ajoute les cœurs supplémentaires pour les nœuds Tableau Prep Conductor. Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).

En général, le nombre total de cœurs dans tous les ordinateurs ne doit pas dépasser le nombre total autorisé par la licence Tableau Server. Lorsque vous activez la clé produit Gestion des données sur votre déploiement Tableau Server, elle inclut un nombre spécifique de cœurs Tableau Prep Conductor. Dans ce scénario, le nombre total de cœurs sur tous les ordinateurs ne doit pas dépasser le nombre total que la licence Tableau Server et la licence Gestion des données autorisent ensemble.

Dans cette rubrique, nous désignons les cœurs sous licence Tableau Server sous le nom de cœurs Tableau Server et les cœurs sous licence Gestion des données sous le nom de cœurs Tableau Prep Conductor.

Voici quelques concepts qui s’appliquent à la façon dont les licences sont appliquées dans une métrique basée sur les cœurs :

- Un nœud ne peut avoir une licence que d’un seul type : cœurs Tableau Server ou cœurs Tableau Prep Conductor.
- Les cœurs Tableau Prep Conductor sont appliqués à n’importe quel nœud dédié à l’exécution de Tableau Prep Conductor et lorsque le gestionnaire de processus en arrière-plan de ce nœud est configuré pour n’exécuter que des tâches en arrière-plan de flux. Dans ce cas, le nombre total de cœurs sur ce nœud ne peut pas dépasser le nombre de cœurs autorisé par la licence Gestion des données. Si un processus sous licence autre que Tableau Prep Conductor, le gestionnaire de processus en arrière-plan et le moteur de données est activé sur ce nœud, ce dernier exigera et utilisera une licence Tableau Server basée sur les cœurs.
- Comme mentionné ci-dessus, le rôle de nœud de gestionnaire de processus en arrière-plan affecte également la licence utilisée par un nœud. Par exemple, si le rôle de nœud du gestionnaire de processus en arrière-plan est défini pour exécuter des tâches de tous types (rôle par défaut), alors ce nœud sera sous licence par les cœurs de Tableau Server. Pour plus d’informations sur les rôles des nœuds, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).
    
    Consultez le tableau suivant et le flux de décision pour comprendre le mode de licence d’un nœud :
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Si un nœud a...</b></td><td><b>le cœur sur le nœud est compté pour...</b></td><td><b>le nœud est sous licence avec...</b></td></tr><tr><td><p>L’une des processus suivants est activé&nbsp;:</p><ul><li>Serveur d’applications</li><li>Gestionnaire de processus en arrière-plan (le rôle de nœud est défini pour exécuter tous les travaux)</li><li>stockage de fichiers</li><li>Serveur de données</li><li>VizQL&nbsp;Server</li></ul></td><td>Nombre total de cœurs Tableau Server.</td><td>Cœurs Tableau Server.</td></tr><tr><td><p>seuls les processus suivants sont activés&nbsp;:</p><ul><li>Tableau Prep Conductor</li><li>Gestionnaire de processus en arrière-plan (le rôle de nœud est défini pour exécuter les flux uniquement)</li><li>Moteur de données</li></ul></td><td><p>Nombre total de cœurs Tableau Prep achetés par le biais de <span class="mc-variable Variables.DM_sku variable">Gestion des données</span>.</p><p class="note"><b>Remarque&nbsp;:</b> s’il n’y a pas de cœurs Tableau Prep Conductor disponibles, mais que des cœurs Tableau sont disponibles, alors les cœurs Tableau Server sont utilisés.</p></td><td><p>Cœurs Tableau Prep inclus dans <span class="mc-variable Variables.DM_sku variable">Gestion des données</span>.</p><p class="note"><b>Remarque&nbsp;:</b> s’il n’y a pas de cœurs Tableau Prep Conductor disponibles, mais que des cœurs Tableau sont disponibles, alors les cœurs Tableau Server sont utilisés.</p></td></tr></tbody></table>

![Flux de décision d’octroi de licence](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_licensing_flow_chart.png)

Pour plus d’informations sur les processus sous licence, consultez [Processus Tableau Server](https://help.tableau.com/current/server/fr-ca/processes.htm).

Pour en savoir plus sur les licences Tableau Server, consultez [Vue d’ensemble des licences Tableau Server](https://help.tableau.com/current/server/fr-ca/license_server_overview.htm).