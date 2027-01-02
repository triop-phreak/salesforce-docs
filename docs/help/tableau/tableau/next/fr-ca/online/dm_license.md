---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d4f10ace5765cb3c45a5f597ec97e349cb27fc2ae8ba028456c98896bd82330
title: Obtenir une licence Gestion des données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/dm_license.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec76e7a4367cb7ae7ee16e63af6d59655f4208d2cc1107b37df0056ec8fa2281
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

## Tableau Prep Conductor

Lorsque vous achetez des licences Enterprise, Cloud+ ou Tableau+ Bundle, Prep Conductor est activé automatiquement sur votre site Tableau Cloud. Pour plus d’informations, consultez [Activer Tableau Prep Conductor sur votre site Tableau Cloud](https://help.tableau.com/v0.0/online/fr-ca/prep_conductor_configure_online.htm).

- Au moins un bloc de ressources est nécessaire pour utiliser Tableau Prep Conductor dans Tableau Cloud. Pour en savoir plus sur les blocs de ressources, consultez [Blocs de ressources](https://help.tableau.com/v0.0/online/fr-ca/to_resource_blocks.htm).
- Lorsque Gestion des données est actif et activé, vous pouvez planifier des flux dans Tableau Server ou Tableau Cloud et les surveiller.
- Lorsque le module Gestion des données est supprimé ou désactivé, ou si la licence du module Gestion des données expire, la possibilité de planifier des flux est désactivée.
- Si votre licence Tableau Server ou Tableau Cloud est toujours active et valide, vous pouvez télécharger les flux à l’aide de l’API REST de Tableau Server. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Après avoir acheté des licences Enterprise, Cloud+ ou Tableau+ Bundle, Catalog est automatiquement activé. Si votre site a été mis à niveau à partir de la version Standard, un administrateur de site doit activer Catalog une fois. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/v0.0/online/fr-ca/dm_catalog_enable.htm).

Lorsque Gestion des données est actif et activé, vous pouvez utiliser Tableau Catalog pour découvrir les données, gérer les ressources de données, effectuer une analyse d’impact et tracer le lignage des données utilisées dans le contenu de Tableau.

Lorsque Gestion des données est supprimé, désactivé ou que sa licence a expiré, les informations propres à Catalog sont supprimées et l’accès à l’API de métadonnées est supprimé.

## Connexions virtuelles et stratégies de données

Lorsque vous achetez des licences Enterprise, Cloud+ ou Tableau+ Bundle, les connexions virtuelles et les stratégies de données sont activées automatiquement sur votre site Tableau Cloud.

- Quand Gestion des données est actif et activé, vous pouvez utiliser des connexions virtuelles pour créer des ressources partageables qui fournissent un point d’accès central aux données. Vous pouvez également créer des stratégies de données qui vous permettent de filtrer les données des utilisateurs à l’aide d’une sécurité centralisée au niveau des lignes.
- Lorsque Gestion des données est supprimé, désactivé ou que sa licence a expiré, l’information reste sur le serveur mais n’est pas accessible.
- Lorsque Gestion des données est réactivé, l’information est restaurée sur le serveur et devient accessible.

## Autres articles de cette section