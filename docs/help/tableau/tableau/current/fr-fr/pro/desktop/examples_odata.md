---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70b446f496113acf5ab4e08a023ea274a95181a01e7d5c8858b658a4f125c8c5
title: OData
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed07c0d61a390ade41bae4fb81fbc3667b6fa98a6dacc39600ba1df1fb0ed4a6
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# OData

Cet article décrit comment connecter Tableau à une source de données OData. Tableau se connecte à OData V1, V2 et V4.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- URL du serveur pour les données auxquelles vous souhaitez vous connecter
- Informations de connexion (nom d’utilisateur et mot de passe), si nécessaire

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez OData. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    1. Dans **Serveur**, entrez l’un des éléments suivants :
        - Une URL de service permettant d’accéder à tous les flux à l’intérieur du service.
        - Une URL de flux pour accéder à un flux de données spécifique.
    2. Dans la liste déroulante **Authentification**, sélectionnez le mode d’authentification pour cette connexion.
        
        - Si vous sélectionnez Nom d’utilisateur et mot de passe, saisissez également un nom d’utilisateur et un mot de passe.
        
        - Sinon, sélectionnez **Aucune authentification**.
    3. Sélectionnez Connexion.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
        
        Remarque : si vous publiez la source de données sur Tableau Server ou Tableau Cloud, le nom de la source de données est limité à 255 caractères. Les noms plus longs peuvent provoquer une erreur `RepositoryException` .
    2. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Après que vous avez sélectionné l’onglet de la feuille, Tableau importe les données en créant un extrait. Pour plus d’informations sur les extraits, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm).
        
        **Remarque :** Tableau Desktop prend uniquement en charge les extraits pour OData.

## Prise en charge des connecteurs OData

- Le connecteur OData ne prend en charge que les extraits, ce qui signifie que certaines fonctionnalités OData V4 ne sont pas prises en charge. Par exemple, des arguments de requête interactifs tels que`$expand` ou `$select`.
- Tableau prend en charge ces versions et formats OData :
    - OData V1 et V2 - Nous prenons en charge le format OData XML/Atom pour les réponses de flux.
    - OData V4 et V4.01 - Nous prenons en charge le format OData-JSON pour les réponses de flux.
- Tableau suppose que les documents de métadonnées pour tous les services OData pris en charge sont en format XML.
- Les propriétés à valeur de collection ne sont pas prises en charge. Tableau les interprète comme des valeurs null.

**Remarque :** Tableau ne peut pas garantir que l’utilisation d’un flux ou d’un service OData tiers (par exemple Intelex) aboutira à une connexion et à une extraction réussies des données. Le support client de Tableau fournit un niveau de dépannage de base pour les connexions OData tierces. Le support client de Tableau n’a pas accès à la bibliothèque Apache Olingo. Contactez votre administrateur système pour un dépannage OData approfondi.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.