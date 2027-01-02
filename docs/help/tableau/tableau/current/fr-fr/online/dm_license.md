---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b037e74f9e99555fc0ada33921c1f22708501f7cf959c0d7c0cd81f205d1fb5b
title: Gestion des licences Data Management
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/fr-fr/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34ffc730d5f09d495957ec987e8c8156bd2d105cc685b09d2a3ca37a6cc99041
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Gestion des licences Data Management

**Important :** depuis le 16 septembre 2024, Data Management n’est plus disponible en tant qu’option de module complémentaire indépendant. Les fonctionnalités Data Management ne sont disponibles que si vous aviez acheté précédemment le module ou si vous achetez des éditions de licence spécifiques : Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponible pour Tableau Cloud), ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Le module Data Management inclut Tableau Catalog, Tableau Prep Conductor, les connexions virtuelles et les stratégies de données. Il est inclus dans les éditions suivantes.

- **Tableau Server :** Enterprise, Server+
- **Tableau Cloud :** Enterprise, Cloud+, Tableau+ Bundle

Contactez votre responsable de compte (ou rendez-vous sur la [page de tarification](https://www.tableau.com/fr-fr/pricing/teams-orgs) de Tableau) pour plus d’informations.

## Tableau Prep Conductor

Lorsque vous achetez des licences Enterprise, Cloud+ ou Tableau+ Bundle, Prep Conductor est automatiquement activé sur votre site Tableau Cloud. Pour plus d’informations, consultez [Activer Tableau Prep Conductor sur votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_conductor_configure_online.htm).

- Au moins un bloc de ressources est nécessaire pour utiliser Tableau Prep Conductor dans Tableau Cloud. Pour en savoir plus sur les blocs de ressources, voir [Blocs de ressources](https://help.tableau.com/current/online/fr-fr/to_resource_blocks.htm).
- Lorsque Data Management est actif et activé, vous pouvez planifier des flux dans Tableau Server ou Tableau Cloud et les surveiller.
- Lorsque le module Data Management est supprimé ou désactivé, ou si la licence du module Data Management expire, la possibilité de planifier des flux est désactivée.
- Si votre licence Tableau Server ou Tableau Cloud est toujours active et valide, vous pouvez télécharger les flux à l’aide de l’API REST de Tableau Server. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Lorsque vous achetez des licences Enterprise, Cloud+ ou Tableau+ Bundle, Catalog est automatiquement activé. Si votre site a été mis à niveau depuis Standard, un administrateur de site doit activer Catalog une fois. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/online/fr-fr/dm_catalog_enable.htm).

Lorsque Data Management est actif et activé, vous pouvez utiliser Tableau Catalog pour découvrir les données, gérer les ressources de données, effectuer une analyse d’impact et tracer le lignage des données utilisées dans le contenu de Tableau.

Lorsque Data Management est supprimé ou désactivé, ou que sa licence a expiré, les informations spécifiques à Catalog sont supprimées et l’accès à l’API Metadata est retiré.

## Connexions virtuelles et politiques des données

Lorsque vous achetez des licences Enterprise, Cloud+ ou Tableau+ Bundle, les connexions virtuelles et les stratégies de données sont automatiquement activées sur votre site Tableau Cloud.

- Quand le module Data Management est actif et activé, vous pouvez utiliser des connexions virtuelles pour créer des ressources partageables qui fournissent un point d’accès central aux données. Vous pouvez également créer des politiques des données qui vous permettent de filtrer les données des utilisateurs à l’aide d’une sécurité centralisée au niveau des lignes.
- Lorsque Data Management est supprimé ou désactivé, ou que sa lience a expiré, les informations restent sur le serveur, mais ne sont pas accessibles.
- Quand le module Data Management est réactivé, les informations sont restaurées sur le serveur et deviennent accessibles.

## Autres articles de cette section