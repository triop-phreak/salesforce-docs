---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38492c586343302eb2496c169e6b81cc29d1e11e22f44d1e2f8073f33b917c46
title: Box
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f65883bfc56e36c6a8b3a57823d8b9570d63039a9cf4ebaea636b396ec4880e0
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Box

Cet article décrit comment connecter Tableau aux données Box et configurer la source de données.

## Avant de commencer

Avant de démarrer, obtenez l’adresse e-mail et le mot de passe pour votre compte Box.

## Établir la connexion et configurer la source des données

1. Dans la page de démarrage, sous Connexion, cliquez sur Box. Pour une liste complète des connexions, sélectionnez Plus sous Vers un serveur. Dans l’onglet que Tableau ouvre dans votre navigateur par défaut, procédez comme suit :
    
    1. Entrez votre e-mail et votre mot de passe, puis cliquez sur Autoriser.
    2. Cliquez sur Accorder l’accès à Box.
    3. Fermez la fenêtre du navigateur lorsque vous y êtes invité.
    4. Recherchez ou sélectionnez le fichier auquel vous connecter, puis cliquez sur Connexion.
        
        **Remarque :** ce connecteur peut ne pas prendre en charge tous les types de fichiers. Les types de fichiers non pris en charge sont grisés.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Cliquez sur l’onglet Feuille pour démarrer votre analyse.

## Utiliser l’Interpréteur de données pour nettoyer vos données

S’il détecte qu’il peut contribuer à optimiser votre source de données pour l’analyse, Tableau vous invite à utiliser l’Interpréteur de données. L’Interpréteur de données peut détecter des sous-tables que vous pouvez utiliser, et supprimer une mise en forme unique susceptible de provoquer des problèmes ultérieurs lors de votre analyse. Pour plus d’informations, consultez [Nettoyer les données de fichiers Excel, CSV, PDF et Google Sheets à l’aide de l’Interpréteur de données](https://help.tableau.com/current/pro/desktop/fr-fr/data_interpreter.htm).

## Ajout de Tableau à votre compte Box

Vous pouvez activer officiellement Tableau en tant qu’application approuvée pour votre compte Box. Pour savoir comment activer cette fonctionnalité, consultez [Introducing Box App Center](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "Lien externe") sur le site Web de Box.

## Limitations et problèmes connus

Le connecteur Box limite la connexion à un seul fichier Excel, JSON ou texte.

### Problèmes connus

- Cliquer sur Accorder l’accès à Box plusieurs fois pendant la phase d’authentification génère une erreur.
- Les noms de fichiers longs entraînent le désalignement de la colonne.
- La fenêtre du fichier n’est pas redimensionnée.
- Lorsque vous utilisez la création Web ou la publication sur le Web, vous ne pouvez pas utiliser plusieurs comptes Box dans le même classeur. Vous pouvez avoir plusieurs connexions de compte Box dans Desktop.
- Dans Internet Explorer 11 et Edge, vous ne pouvez pas accéder à un serveur en utilisant une connexion non sécurisée (http). Utilisez une connexion sécurisée (https) ou passez à un autre navigateur.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.