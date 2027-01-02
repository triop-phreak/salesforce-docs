---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 616931f3d8370803903df8748add1c90146efd2154d6dedb739210bea1ccabdc
title: Mise à jour d’extraits dans Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f3ebbf81c109c0a9dabf06d56000baa9f8db7e7dc2971baa79309346bca37a2
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Mettre à jour des sources de données serveur qui utilisent des extraits

Vous disposez des options suivantes pour mettre à jour les sources de données qui utilisent des extraits publiés sur Tableau Server ou Tableau Cloud :

- **Option 1:** Vous pouvez ajouter la source de données ou un classeur qui s’y connecte à une programmation de mise à jour dans Tableau Server ou Tableau Cloud (sources de données basées sur le cloud uniquement).
- **Option 2 :** Vous pouvez mettre à jour la source de données dans Tableau Desktop et la republier.
- **Option 3 :** Vous pouvez ajouter ou actualiser la source de données sur Tableau Server ou Tableau Cloud partir de Tableau Desktop sans ajouter ni actualiser préalablement l’extrait dans Tableau Desktop.

Le reste de cette rubrique présente l’Option 3.

## Mettre à jour les extraits Tableau Server ou Tableau Cloud à partir de Tableau Desktop

Avant de tenter de mettre à jour une source de données d’extrait sur Tableau Server ou Tableau Cloud, vérifiez d’abord que Tableau Desktop est connecté à une source de données publiée. Vous pouvez vérifier que Tableau Desktop est connecté à une source de données publiée en vous reportant à l’icône Tableau Server à côté du nom de la source de données dans le volet Données :

![Exemple de source de données Superstore sur le serveur.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/DataSourceOnServer.png)

Pour mettre à jour la source de données publiée, procédez comme suit :

1. Dans Tableau Desktop, faites un clic droit (Ctrl+clic sur un Mac) sur la source de données dans le volet Données
2. Sélectionnez Serveur de données Tableau, et choisissez l’une des options suivantes :

- Modifier le chemin d’accès au serveur et au site
    
    Si vous avez modifié l’emplacement de la source de données dans Tableau Server ou Tableau Cloud, choisissez cette option pour pointer Tableau Desktop vers le nouvel emplacement correct.
- Actualiser depuis la source de données
    
    Actualise l’extrait (complet ou incrémentiel) en utilisant les données d’origine.
    
    Cette commande est uniquement disponible pour des extraits qui comprennent une connexion vers les données d’origine. Si vous vous êtes connecté directement à un fichier d’extrait (.hyper) puis que vous l’avez publié, la connexion aux données d’origine n’est pas incluse et cette option n’est donc pas disponible.
- Ajouter à partir d’une source de données
    
    Met l’extrait à jour à partir d’une autre source de données ouverte (et compatible). Si vous vous êtes connecté directement à un fichier d’extrait (.hyper) puis que vous l’avez publié, la connexion aux données d’origine n’est pas incluse et cette option n’est donc pas disponible.

**Remarque :** Si vous voyez l’option Serveur de données Tableau, mais que les commandes du sous-menu ne sont pas disponibles, la source de données se trouve sur le serveur, mais il ne s’agit pas d’un extrait.

Vous pouvez également mettre à jour un extrait sur Tableau Server en utilisant un utilitaire de ligne de commande. Pour plus d’informations, consultez [Utilitaire de ligne de commande Tableau Data Extract](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_TDE.htm).