---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e370affb46c807abcb8fdd6da2a88730f0b7c0a1509347bbd172a203893c88d5
title: Actualiser les extraits publiés à partir de Tableau Desktop
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 203b5ba983f44af1bab5ce0d3bde6074abd5e6174485ba770768f48fc5a49d3b
description: Refresh published extracts from Tableau Desktop.
---
[Passer au contenu principal](#main-content)

# Actualiser les extraits publiés à partir de Tableau Desktop

Vous pouvez envoyer des mises à jour à des extraits publiés à partir de Tableau Desktop. Cette option est préférable pour actualiser les extraits de données que vous conservez sur votre réseau local.

1. Dans Tableau Desktop, connectez-vous à la source de données publiée sur Tableau Cloud ou bien ouvrez un classeur qui s’y connecte.
    
    Pour vous connecter au serveur, utilisez l’adresse **https://online.tableau.com**.
    
    Dans le volet Données, les sources de données publiées sur Tableau Server portent une icône Tableau à côté de leur nom.
    
    ![Exemple de source de données Superstore sur Server.](/tableau/next/fr-ca/online/fr-ca/Img/DataSourceOnServer.png)
2. Sélectionnez Données > Serveur de données Tableau, puis choisissez une des options suivantes :
    
    - Actualiser depuis la source de données
        
        Actualise l’extrait (complet ou incrémentiel) en utilisant les données de la source de données d’origine.
        
        Cette commande est uniquement disponible pour des extraits qui comprennent une connexion vers la source de données d’origine. Si vous vous êtes connecté directement à un fichier d’extrait et que vous l’avez publié, la connexion à la source de données d’origine n’est pas incluse.
    - Ajouter des données à partir d’une source de données
        
        Met l’extrait à jour à partir d’une autre source de données dans le classeur.
    - Ajouter des données à partir du fichier
        
        Met l’extrait à jour à partir du contenu d’un fichier si le type de source de données d’origine de l’extrait correspond à la même source de données basée sur un fichier ou un fichier d’extrait.

**Remarque :** Si vous ne visualisez pas l’option Serveur de donénes Tableau, il est possible que votre source de données ne soit pas publiée sur Tableau Cloud (auquel cas, elle n’affichera pas l’icône ci-dessus). Si vous voyez l’option Serveur de données Tableau, mais que les commandes d’actualisation ne sont pas disponibles, la source de données se trouve sur le serveur, mais il ne s’agit pas d’un extrait. Par exemple, il s’agit d’une connexion en direct à des données hébergées sur Internet.

## Voir également

Rubriques de la section [Extraction de données](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#extracting_data.htm) dans l’aide de Tableau.