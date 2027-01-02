---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8355880b8be3b519cdce9b0122a136543bad7a5902d7beaebadbf39582934cd9
title: Dropbox
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64bb20ccccf496bdfa9a9ab2c034842c45c36b7b86b757e46b99f2025d395200
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Dropbox

Cet article décrit comment connecter Tableau à des données Dropbox et configurer la source de données.

**Remarque :** les dossiers « Team » ne sont actuellement pas disponibles via le connecteur Dropbox.

## Avant de commencer

Avant de commencer, obtenez l’adresse de courriel et le mot de passe pour votre compte Dropbox.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Dropbox. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Dans l’onglet que Tableau ouvre dans votre navigateur par défaut, procédez comme suit :
    
    1. Entrez votre courriel et mot de passe, puis cliquez sur Se connecter.
    2. Sélectionnez Autoriser pour que Tableau Desktop ait accès à vos fichiers et dossiers Dropbox.
    3. Fermez la fenêtre du navigateur lorsque vous y êtes invité.
    4. Recherchez ou sélectionnez le fichier auquel vous connecter, puis sélectionnez Connexion.
        
        **Remarque :** ce connecteur peut ne pas prendre en charge tous les types de fichiers. Les types de fichiers non pris en charge sont grisés.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

Remarque : Tableau ne prend pas en charge les tableaux croisés dans Dropbox.

## Utiliser l’Interpréteur de données pour nettoyer vos données

S’il détecte qu’il peut contribuer à optimiser votre source de données pour l’analyse, Tableau vous invite à utiliser l’Interpréteur de données. L’Interpréteur de données peut détecter des sous-tables que vous pouvez utiliser, et supprimer une mise en forme unique susceptible de provoquer des problèmes ultérieurs lors de votre analyse. Pour plus d’informations, consultez [Nettoyer les données de fichiers Excel, CSV, PDF et Google Sheets à l’aide de l’Interpréteur de données](https://help.tableau.com/current/pro/desktop/fr-ca/data_interpreter.htm).

## Résoudre les problèmes Dropbox

### Connexions à plusieurs comptes

Lorsque vous utilisez la création Web ou la publication sur le Web, vous ne pouvez pas utiliser plusieurs comptes Dropbox dans le même classeur. Vous pouvez avoir plusieurs connexions de compte Dropbox dans Desktop.

### Création Web avec Internet Explorer 11 et Edge

Dans Internet Explorer 11 et Edge, vous ne pouvez pas accéder à un serveur en utilisant une connexion non sécurisée (http). Utilisez une connexion sécurisée (https) ou passez à un autre navigateur.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.