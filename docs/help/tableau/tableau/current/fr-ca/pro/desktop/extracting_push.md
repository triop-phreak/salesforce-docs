---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4c5556758938c08c28fa2c74124c866ffd7eb5bb902e5de5b2e3adcc17100ec
title: Mise à jour d’extraits dans Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 009d857078328d4f9504a70eede1af19dc680a54ddca4e2a338b93618f57f66c
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Mettre à jour des sources de données serveur qui utilisent des extraits

Vous disposez des options suivantes pour mettre à jour les sources de données qui utilisent des extraits publiés sur Tableau Server ou Tableau Cloud :

- **Option 1 :** Vous pouvez ajouter la source de données ou un classeur qui s’y connecte à une programmation de mise à jour dans Tableau Server ou Tableau Cloud (sources de données basées dans le nuage uniquement).
- **Option 2 :** Vous pouvez mettre à jour la source de données dans Tableau Desktop et la republier.
- **Option 3 :** Vous pouvez ajouter ou actualiser la source de données sur Tableau Server ou Tableau Cloud à partir de Tableau Desktop sans ajouter ni actualiser préalablement l’extrait dans Tableau Desktop.

Le reste de cette rubrique présente l’Option 3.

## Mettre à jour les extraits Tableau Server ou Tableau Cloud à partir de Tableau Desktop

Avant de tenter de mettre à jour une source de données de l’extrait sur Tableau Server ou Tableau Cloud, vérifiez d’abord que Tableau Desktop est connecté à une source de données publiée. Vous pouvez vérifier que Tableau Desktop est connecté à une source de données publiée en vous reportant à l’icône Tableau Server à côté du nom de la source de données dans le volet Données :

![Exemple de source de données Superstore sur Server.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/DataSourceOnServer.png)

Pour mettre à jour la source de données publiée, procédez comme suit :

1. Dans Tableau Desktop, faites un clic droit (Ctrl+clic sur un Mac) sur la source de données dans le volet Données
2. Sélectionnez Serveur de données Tableau, et choisissez l’une des options suivantes :

- Modifier le chemin d’accès au serveur et au site
    
    Si vous avez modifié l’emplacement de la source de données dans Tableau Server ou Tableau Cloud, choisissez cette option pour que Tableau Desktop pointe vers le nouvel emplacement correct.
- Actualiser depuis la source de données
    
    Actualise l’extrait (complet ou incrémentiel) en utilisant les données d’origine.
    
    Cette commande est uniquement disponible pour des extraits qui comprennent une connexion vers les données d’origine. Si vous vous êtes connecté directement à un fichier d’extrait (.hyper) puis que vous l’avez publié, la connexion aux données d’origine n’est pas incluse et cette option n’est donc pas disponible.
- Ajouter à partir d’une source de données
    
    Met l’extrait à jour à partir d’une autre source de données ouverte (et compatible). Si vous vous êtes connecté directement à un fichier d’extrait (.hyper) puis que vous l’avez publié, la connexion aux données d’origine n’est pas incluse et cette option n’est donc pas disponible.

**Remarque :** si vous voyez l’option Serveur de données Tableau, mais que les commandes du sous-menu ne sont pas disponibles, la source de données se trouve sur le serveur, mais il ne s’agit pas d’un extrait.

Vous pouvez également mettre à jour un extrait sur Tableau Server en utilisant un utilitaire de ligne de commande. Pour plus d’informations, consultez [Utilitaire de ligne de commande Tableau Data Extract](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_TDE.htm).